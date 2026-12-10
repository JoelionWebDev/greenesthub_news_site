'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabaseAuthBrowser } from '@/lib/supabase/client';
import type { Profile } from '@/lib/supabase/server';
import ProfileForm from './ProfileForm';

type MyTopic = {
  slug: string;
  title: string;
  category: string;
  location: string;
  date: string;
};

type SignedInData = {
  email: string;
  profile: Profile;
  stats: { topics: number; replies: number };
  myTopics: MyTopic[];
};

type LoaderState =
  | { status: 'loading' }
  | { status: 'signed-out' }
  | { status: 'signed-in'; data: SignedInData }
  | { status: 'error' };

function SignedOutView() {
  return (
    <article className="article">
      <h1>👤 My profile</h1>
      <div className="article-body">
        <p>You need to sign in to see your profile.</p>
        <p>
          <Link href="/auth/login" className="btn btn-primary">
            Sign in →
          </Link>{' '}
          <Link href="/auth/signup" className="btn btn-secondary">
            Create an account →
          </Link>
        </p>
      </div>
    </article>
  );
}

/**
 * The profile page, decided in the browser. The static page ships the
 * signed-out view; after hydration the Supabase session is checked
 * and a signed-in farmer sees their profile, forum activity and the
 * edit form instead. While the check is pending — and whenever login
 * is not switched on — the signed-out view stays up.
 *
 * The browser queries mirror the old server ones (getCurrentProfile,
 * getAuthorStats, getTopicsByAuthor): profile row with a fallback
 * built from the signup metadata when no row exists yet, plus forum
 * counts and the author's topics.
 */
export default function ProfileLoader() {
  const [state, setState] = useState<LoaderState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const sb = supabaseAuthBrowser();
      if (!sb) {
        if (!cancelled) setState({ status: 'signed-out' });
        return;
      }
      const { data } = await sb.auth.getUser();
      const user = data.user;
      if (!user) {
        if (!cancelled) setState({ status: 'signed-out' });
        return;
      }
      const { data: row } = await sb
        .from('profiles')
        .select('id, display_name, bio, location, is_admin, created_at, updated_at')
        .eq('id', user.id)
        .maybeSingle();
      const meta = (user.user_metadata ?? {}) as Record<string, string>;
      const profile: Profile = row
        ? (row as Profile)
        : {
            id: user.id,
            display_name: meta.display_name || user.email?.split('@')[0] || 'Farmer',
            bio: '',
            location: meta.location || '',
            is_admin: false,
            created_at: user.created_at,
            updated_at: user.created_at,
          };
      const [{ count: topics }, { count: replies }, { data: topicRows }] = await Promise.all([
        sb.from('forum_topics').select('*', { count: 'exact', head: true }).eq('author_id', user.id),
        sb.from('forum_replies').select('*', { count: 'exact', head: true }).eq('author_id', user.id),
        sb
          .from('forum_topics')
          .select('slug, title, category, author_location, created_at')
          .eq('author_id', user.id)
          .order('created_at', { ascending: false }),
      ]);
      const myTopics: MyTopic[] = (topicRows ?? []).map((t) => ({
        slug: t.slug as string,
        title: t.title as string,
        category: t.category as string,
        location: (t.author_location as string) || 'Nigeria',
        date: String(t.created_at).slice(0, 10),
      }));
      if (!cancelled) {
        setState({
          status: 'signed-in',
          data: {
            email: user.email ?? '',
            profile,
            stats: { topics: topics ?? 0, replies: replies ?? 0 },
            myTopics,
          },
        });
      }
    }
    load().catch(() => {
      if (!cancelled) setState({ status: 'error' });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (state.status === 'loading' || state.status === 'signed-out') {
    return <SignedOutView />;
  }

  if (state.status === 'error') {
    return (
      <article className="article">
        <h1>👤 My profile</h1>
        <div className="article-body">
          <p>We could not load your profile. Please try signing in again.</p>
        </div>
      </article>
    );
  }

  const { email, profile, stats, myTopics } = state.data;

  return (
    <>
      <header className="page-head">
        <h1>👤 {profile.display_name}</h1>
        <p>
          📍 {profile.location || 'Location not set'} · ✉️ {email}
          {profile.is_admin ? ' · ⭐ Admin' : ''}
        </p>
        {profile.bio ? <p>{profile.bio}</p> : null}
      </header>

      <section className="section" aria-label="Your forum activity">
        <h2>Your forum activity</h2>
        <p className="market-count">
          💬 {stats.topics} {stats.topics === 1 ? 'topic' : 'topics'} started ·{' '}
          {stats.replies} {stats.replies === 1 ? 'reply' : 'replies'} given
        </p>
        {myTopics.length === 0 ? (
          <p className="empty-state">
            You have not started a topic yet.{' '}
            <Link href="/forum/new" className="category-card-link">
              Start your first topic →
            </Link>
          </p>
        ) : (
          <div className="forum-list">
            {myTopics.map((t) => (
              <article key={t.slug} className="forum-card">
                <div className="forum-card-main">
                  <p className="forum-card-category">{t.category}</p>
                  <h2 className="forum-card-title">
                    <Link href={`/forum/${t.slug}`}>{t.title}</Link>
                  </h2>
                  <p className="post-card-meta">📍 {t.location} · {t.date}</p>
                </div>
                <div className="forum-card-side">
                  <Link href={`/forum/${t.slug}`} className="btn btn-secondary">
                    View →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="section" aria-label="Edit profile">
        <ProfileForm profile={profile} />
        <p className="section-more">
          <Link href="/forum" className="category-card-link">
            Back to the forum →
          </Link>{' '}
          <Link href="/auth/logout" className="category-card-link">
            Log out
          </Link>
        </p>
      </section>
    </>
  );
}
