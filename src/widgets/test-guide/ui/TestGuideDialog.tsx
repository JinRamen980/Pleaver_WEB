'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/shared/ui/button';
import { Logo } from '@/shared/ui/Logo';
import { FeedbackMailLink } from './FeedbackMailLink';
import { GuideContent } from './GuideContent';
import { confirmGuide, useGuideConfirmed } from '../model/guideSeen';

// 처음 들어오면 어느 화면에서든 안내문을 띄운다. 끝까지 읽어야 닫을 수 있다
export function TestGuideDialog() {
  const t = useTranslations('guide');
  const confirmed = useGuideConfirmed();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const [readToEnd, setReadToEnd] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!confirmed && !dialog.open) dialog.showModal();
    if (confirmed && dialog.open) dialog.close();
  }, [confirmed]);

  useEffect(() => {
    const end = endRef.current;
    if (confirmed || !end) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setReadToEnd(true);
    });
    observer.observe(end);
    return () => observer.disconnect();
  }, [confirmed]);

  if (confirmed) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="test-guide-title"
      // Esc로 닫지 못하게 한다
      onCancel={(event) => event.preventDefault()}
      className="m-auto flex max-h-[88dvh] w-[min(680px,calc(100vw-32px))] flex-col overflow-hidden rounded-[32px] bg-background p-0 shadow-raised backdrop:bg-[rgb(43_32_29/0.55)] backdrop:backdrop-blur-[2px]"
    >
      <header className="flex flex-col gap-3 border-b border-border px-9 pt-8 pb-5">
        <Logo />
        <h2 id="test-guide-title" className="typo-h2 text-strong">
          {t('title')}
        </h2>
      </header>

      <div className="flex-1 overflow-y-auto px-9 py-7">
        <GuideContent />
        <FeedbackMailLink className="mt-8" />
        <div ref={endRef} className="h-px" />
      </div>

      <footer className="flex flex-col gap-2 border-t border-border px-9 py-5">
        <Button
          variant="cta"
          size="pill-lg"
          disabled={!readToEnd}
          onClick={confirmGuide}
          className="w-full"
        >
          {readToEnd ? t('confirm') : t('confirmLocked')}
        </Button>
        <p className="text-center typo-caption text-sub">{t('reopenHint')}</p>
      </footer>
    </dialog>
  );
}
