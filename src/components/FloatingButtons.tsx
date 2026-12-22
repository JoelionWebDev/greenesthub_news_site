'use client';

import { useEffect, useRef, useState } from 'react';

/** Floating "Contact us" pill, shown on every page.
 *  Tap it to open the contact page (email/community).
 *  Drag it anywhere on the screen — the spot is remembered. */
const CONTACT_URL = '/contact';
const STORAGE_KEY = 'greennest-contact-pos';

type Pos = { x: number; y: number };

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  const [pos, setPos] = useState<Pos | null>(null);
  const [dragging, setDragging] = useState(false);
  const pillRef = useRef<HTMLAnchorElement | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
    moved: boolean;
  } | null>(null);
  const lastPos = useRef<Pos | null>(null);
  const justDragged = useRef(false);

  // Restore the visitor's last position (kept inside the screen).
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Pos;
        if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
          setPos({
            x: Math.min(Math.max(0, parsed.x), window.innerWidth - 130),
            y: Math.min(Math.max(0, parsed.y), window.innerHeight - 30),
          });
        }
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = pillRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      baseX: rect.left,
      baseY: rect.top,
      moved: false,
    };
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
    if (!drag.moved) return;
    setDragging(true);
    const el = pillRef.current;
    const w = el ? el.offsetWidth : 130;
    const h = el ? el.offsetHeight : 24;
    const next = {
      x: Math.min(Math.max(0, drag.baseX + dx), window.innerWidth - w),
      y: Math.min(Math.max(0, drag.baseY + dy), window.innerHeight - h),
    };
    lastPos.current = next;
    setPos(next);
  };

  const endDrag = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    if (drag.moved) {
      justDragged.current = true;
      window.setTimeout(() => {
        justDragged.current = false;
      }, 50);
      if (lastPos.current) {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lastPos.current));
        } catch {
          /* ignore */
        }
      }
    }
  };

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // A drag is not a tap — don't open the contact page when the pill was moved.
    if (justDragged.current) {
      e.preventDefault();
      justDragged.current = false;
    }
  };

  return (
    <>
      <a
        ref={pillRef}
        href={CONTACT_URL}
        className={`float-contact${dragging ? ' dragging' : ''}`}
        style={pos ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' } : undefined}
        aria-label="Contact Greennest Hub"
        title="Contact Greennest Hub — drag me anywhere"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClick={onClick}
      >
        <span className="float-contact-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path fill="currentColor" d="M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5zm2.3.3L12 11l7.7-5.7H4.3zM20 7.4l-8 5.9-8-5.9V19h16V7.4z"/>
          </svg>
        </span>
        <span className="float-contact-text">
          <strong>Contact us</strong>
        </span>
      </a>

      {showTop && (
        <button
          type="button"
          className="float-top"
          aria-label="Scroll back to top"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M12 4 4 12h5v8h6v-8h5z" />
          </svg>
        </button>
      )}
    </>
  );
}
