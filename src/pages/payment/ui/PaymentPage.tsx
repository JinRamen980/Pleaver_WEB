import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { MembershipForm } from './MembershipForm';
import { MOCK_SHELTER } from '../model/mock';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('payment');

  return { title: t('metaTitle'), robots: { index: false } };
}

export function PaymentPage() {
  const t = useTranslations('payment');
  const shelter = MOCK_SHELTER;

  return (
    <div className="mx-auto flex w-full max-w-300 gap-30 pt-10 pb-12">
      <section className="relative h-230 w-140 shrink-0 overflow-hidden rounded-[36px]">
        <Image src={shelter.imageUrl} alt="" fill priority sizes="560px" className="object-cover" />
        <div className="absolute inset-0 bg-[rgb(43_32_29/0.32)]" />
        <div className="absolute bottom-[66px] left-10 flex flex-col gap-2">
          <p className="flex items-center gap-2 typo-h1 text-white">
            {shelter.name}
            <Image src="/icons/verified-white-22.svg" alt={t('verified')} width={22} height={22} />
          </p>
          <p className="typo-body-m text-white/85">
            {t('shelterMeta', {
              region: shelter.region,
              members: shelter.memberCount,
              animals: shelter.animalCount,
            })}
          </p>
        </div>
      </section>

      <MembershipForm shelterName={shelter.shortName} />
    </div>
  );
}
