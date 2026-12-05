'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { createPost } from '@/entities/post';
import { useRouter } from '@/shared/i18n';
import { Button } from '@/shared/ui/button';

const MAX_TITLE_LENGTH = 60;

export function CreatePostForm() {
  const t = useTranslations('community');
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const canSubmit = title.trim().length > 0 && content.trim().length > 0;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;

    const post = createPost({ title, content });
    router.push(`/community/${post.id}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="typo-h2 text-strong">{t('write')}</h1>
        <Button type="submit" variant="cta" size="pill" disabled={!canSubmit}>
          {t('submit')}
        </Button>
      </div>

      <label>
        <span className="sr-only">{t('titleLabel')}</span>
        <input
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={MAX_TITLE_LENGTH}
          placeholder={t('titlePlaceholder')}
          className="w-full bg-transparent typo-h1 text-strong outline-none placeholder:text-disabled"
        />
      </label>

      <hr className="border-border" />

      <label>
        <span className="sr-only">{t('contentLabel')}</span>
        <textarea
          name="content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={12}
          placeholder={t('contentPlaceholder')}
          className="w-full resize-none bg-transparent typo-body-l text-body outline-none placeholder:text-disabled"
        />
      </label>
    </form>
  );
}
