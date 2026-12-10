'use client';

import { useEffect, useState } from 'react';
import { supabaseAuthBrowser } from '@/lib/supabase/client';
import type { ForumComment } from '@/lib/forum';
import CommentForm from './CommentForm';
import DeleteButton from '../DeleteButton';
import { deleteReplyAction, deleteTopicAction } from '../actions';

type AuthState =
  | { status: 'loading' }
  | { status: 'signed-out' }
  | { status: 'signed-in'; userId: string; isAdmin: boolean };

/**
 * The auth-dependent parts of a forum topic page: the topic/reply
 * delete buttons and the real comment form. The topic and its replies
 * are rendered statically (props from the server); only who may
 * delete, and whether the visitor may reply, is decided in the
 * browser from the Supabase session. While the session check is
 * pending — and whenever login is not switched on — the page shows
 * the signed-out view: no delete buttons, and the sign-in prompt
 * instead of the comment form.
 */
export default function TopicAuth({
  topicSlug,
  topicAuthorId,
  comments,
}: {
  topicSlug: string;
  topicAuthorId: string | null;
  comments: ForumComment[];
}) {
  const [auth, setAuth] = useState<AuthState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    async function check() {
      const sb = supabaseAuthBrowser();
      if (!sb) {
        if (!cancelled) setAuth({ status: 'signed-out' });
        return;
      }
      const { data } = await sb.auth.getUser();
      const user = data.user;
      if (!user) {
        if (!cancelled) setAuth({ status: 'signed-out' });
        return;
      }
      // Is the user an admin? Mirrors getCurrentProfile(): no profile
      // row yet means a plain farmer, not an admin.
      let isAdmin = false;
      const { data: row } = await sb
        .from('profiles')
        .select('is_admin')
        .eq('id', user.id)
        .maybeSingle();
      if (row) isAdmin = Boolean((row as { is_admin: boolean }).is_admin);
      if (!cancelled) setAuth({ status: 'signed-in', userId: user.id, isAdmin });
    }
    check();
    return () => {
      cancelled = true;
    };
  }, []);

  const userId = auth.status === 'signed-in' ? auth.userId : null;
  const isAdmin = auth.status === 'signed-in' ? auth.isAdmin : false;
  const canDeleteTopic = isAdmin || (userId !== null && topicAuthorId === userId);

  return (
    <>
      {canDeleteTopic && (
        <p>
          <DeleteButton
            label="🗑️ Delete this topic"
            onDelete={deleteTopicAction.bind(null, topicSlug)}
          />
        </p>
      )}

      <section className="section" aria-labelledby="replies-heading">
        <h2 id="replies-heading">
          💬 {comments.length} {comments.length === 1 ? 'reply' : 'replies'} from farmers
        </h2>

        {comments.length === 0 ? (
          <p className="empty-state">
            No replies yet — be the first to share your opinion below.
          </p>
        ) : (
          <ol className="forum-comments">
            {comments.map((c) => {
              const canDeleteReply = isAdmin || (userId !== null && c.authorId === userId);
              return (
                <li key={c.id} className="forum-comment">
                  <p className="forum-comment-meta">
                    <strong>👤 {c.author}</strong> · 📍 {c.location} · {c.date}
                    {canDeleteReply && (
                      <>
                        {' · '}
                        <DeleteButton
                          label="Delete"
                          onDelete={deleteReplyAction.bind(null, c.id, topicSlug)}
                        />
                      </>
                    )}
                  </p>
                  <div
                    className="forum-comment-body"
                    dangerouslySetInnerHTML={{ __html: c.contentHtml }}
                  />
                </li>
              );
            })}
          </ol>
        )}

        <CommentForm topicSlug={topicSlug} isSignedIn={userId !== null} />
      </section>
    </>
  );
}
