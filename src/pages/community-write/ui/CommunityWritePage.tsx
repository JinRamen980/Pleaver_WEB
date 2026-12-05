import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/shared/ui/button';

const WRITE_CATEGORY_KEYS = ['adoptionReview', 'fosterInfo', 'free'] as const;
const MAX_IMAGE_COUNT = 10;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('community');

  return { title: t('write'), robots: { index: false } };
}

// 퍼블리싱 단계라 등록·임시 저장·사진 업로드 동작은 API 연동 때 붙인다
export function CommunityWritePage() {
  const t = useTranslations('community');

  return (
    <form className="mx-auto flex w-full max-w-190 flex-col gap-6 pt-8 pb-20">
      <div className="flex items-center justify-between">
        <h1 className="typo-h2 text-strong">{t('write')}</h1>
        <div className="flex items-center gap-2">
          <Button type="button" variant="quiet" size="pill">
            {t('saveDraft')}
          </Button>
          <Button type="button" variant="cta" size="pill">
            {t('submit')}
          </Button>
        </div>
      </div>

      <fieldset className="flex items-center gap-2">
        <legend className="float-left mr-2 typo-label-m text-sub">{t('board')}</legend>
        {WRITE_CATEGORY_KEYS.map((key, index) => (
          <label key={key} className="cursor-pointer">
            <input
              type="radio"
              name="category"
              value={key}
              defaultChecked={index === 0}
              className="peer sr-only"
            />
            <span className="block rounded-full bg-muted px-3.5 py-2 typo-label-s text-body peer-checked:bg-tint peer-checked:text-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
              {t(`categories.${key}`)}
            </span>
          </label>
        ))}
      </fieldset>

      <label>
        <span className="sr-only">{t('titleLabel')}</span>
        <input
          name="title"
          placeholder={t('titlePlaceholder')}
          className="w-full bg-transparent typo-h1 text-strong outline-none placeholder:text-disabled"
        />
      </label>

      <hr className="border-border" />

      <label>
        <span className="sr-only">{t('contentLabel')}</span>
        <textarea
          name="content"
          rows={6}
          placeholder={t('contentPlaceholder')}
          className="min-h-46 w-full resize-none bg-transparent typo-body-l text-body outline-none placeholder:text-disabled"
        />
      </label>

      <label className="flex size-30 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[18px] bg-muted">
        <Image src="/icons/image-26.svg" alt="" width={26} height={26} />
        <span className="typo-caption text-sub">0 / {MAX_IMAGE_COUNT}</span>
        <span className="sr-only">{t('attachImages')}</span>
        <input type="file" name="images" accept="image/*" multiple className="sr-only" />
      </label>

      <label>
        <span className="sr-only">{t('tagsLabel')}</span>
        <input
          name="tags"
          placeholder={t('tagsPlaceholder')}
          className="w-full bg-transparent typo-body-m text-strong outline-none placeholder:text-disabled"
        />
      </label>

      <p className="flex items-center gap-1.5 typo-caption text-sub">
        <Image src="/icons/siren.svg" alt="" width={14} height={14} />
        {t('photoNotice')}
      </p>
    </form>
  );
}
