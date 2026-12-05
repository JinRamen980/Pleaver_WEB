'use client';

import Image from 'next/image';
import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { useTranslations } from 'next-intl';
import { createPost, POST_CATEGORIES, type PostCategory } from '@/entities/post';
import { useRouter } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui/button';

const MAX_TITLE_LENGTH = 60;
const MAX_IMAGES = 10;
const MAX_TAGS = 5;

// 이미지 업로드 API 전이라 사진 추가는 샘플 사진을 순서대로 붙이는 흉내만 낸다
const SAMPLE_IMAGES = [
  '/images/dubu.jpg',
  '/images/dog-grass.jpg',
  '/images/halmi.jpg',
  '/images/nabi.jpg',
  '/images/somi.jpg',
  '/images/kongi.jpg',
];

export function CreatePostForm() {
  const t = useTranslations('community');
  const router = useRouter();
  const [category, setCategory] = useState<PostCategory>('adoption');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [tagDraft, setTagDraft] = useState('');
  const [draftSaveCount, setDraftSaveCount] = useState(0);
  const canSubmit = title.trim().length > 0 && content.trim().length > 0;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;

    const post = createPost({ category, title, content, imageUrls, tags });
    router.push(`/community/${post.id}`);
  }

  function addImage() {
    if (imageUrls.length >= MAX_IMAGES) return;
    setImageUrls((prev) => [...prev, SAMPLE_IMAGES[prev.length % SAMPLE_IMAGES.length]]);
  }

  function removeImage(index: number) {
    setImageUrls((prev) => prev.filter((_, i) => i !== index));
  }

  function handleTagKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
    event.preventDefault();

    const tag = tagDraft.trim().replace(/^#/, '');
    if (tag && !tags.includes(tag) && tags.length < MAX_TAGS) {
      setTags((prev) => [...prev, tag]);
    }
    setTagDraft('');
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="typo-h2 text-strong">{t('write')}</h1>
        <div className="flex items-center gap-2">
          {/* 임시 저장은 형식만 있다 */}
          <Button
            type="button"
            variant="quiet"
            size="pill"
            onClick={() => setDraftSaveCount((count) => count + 1)}
          >
            {draftSaveCount > 0 ? t('draftSaved', { count: draftSaveCount }) : t('draft')}
          </Button>
          <Button type="submit" variant="cta" size="pill" disabled={!canSubmit}>
            {t('submit')}
          </Button>
        </div>
      </div>

      <fieldset className="flex items-center gap-2">
        <legend className="float-left mr-2 typo-label-m text-sub">{t('boardLabel')}</legend>
        {POST_CATEGORIES.map((item) => {
          const isSelected = item === category;

          return (
            <label
              key={item}
              className={cn(
                'cursor-pointer rounded-full px-3.5 py-2 typo-label-s transition-colors',
                isSelected ? 'bg-tint text-primary' : 'bg-muted text-body hover:bg-border',
              )}
            >
              <input
                type="radio"
                name="category"
                value={item}
                checked={isSelected}
                onChange={() => setCategory(item)}
                className="sr-only"
              />
              {t(`boards.${item}`)}
            </label>
          );
        })}
      </fieldset>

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
          rows={7}
          placeholder={t('contentPlaceholder')}
          className="w-full resize-none bg-transparent typo-body-l text-body outline-none placeholder:text-disabled"
        />
      </label>

      <div className="flex flex-wrap gap-3">
        {imageUrls.map((src, index) => (
          <span key={`${src}-${index}`} className="relative size-30 overflow-hidden rounded-[18px]">
            <Image src={src} alt="" fill sizes="120px" className="object-cover" />
            <button
              type="button"
              aria-label={t('removeImage')}
              onClick={() => removeImage(index)}
              className="absolute top-1.5 right-1.5"
            >
              <Image src="/icons/photo-remove.svg" alt="" width={22} height={22} />
            </button>
          </span>
        ))}
        {imageUrls.length < MAX_IMAGES && (
          <button
            type="button"
            onClick={addImage}
            aria-label={t('addImage')}
            className="flex size-30 flex-col items-center justify-center gap-1.5 rounded-[18px] bg-muted transition-colors hover:bg-border"
          >
            <Image src="/icons/image-26.svg" alt="" width={26} height={26} />
            <span className="typo-caption text-sub">
              {imageUrls.length} / {MAX_IMAGES}
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-label={t('removeTag', { tag })}
            onClick={() => setTags((prev) => prev.filter((item) => item !== tag))}
            className="typo-label-m text-primary"
          >
            #{tag}
          </button>
        ))}
        {tags.length < MAX_TAGS && (
          <label>
            <span className="sr-only">{t('tagLabel')}</span>
            <input
              value={tagDraft}
              onChange={(event) => setTagDraft(event.target.value)}
              onKeyDown={handleTagKeyDown}
              placeholder={t('tagPlaceholder')}
              className="w-40 bg-transparent typo-body-m text-strong outline-none placeholder:text-disabled"
            />
          </label>
        )}
      </div>

      <p className="flex items-center gap-1.5 typo-caption text-sub">
        <Image src="/icons/siren.svg" alt="" width={14} height={14} />
        {t('photoNotice')}
      </p>
    </form>
  );
}
