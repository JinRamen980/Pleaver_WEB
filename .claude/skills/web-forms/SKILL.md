---
name: web-forms
description: Form patterns for the Bogeulbogeul web with React Hook Form + Zod + shadcn/ui — schema placement in FSD, i18n validation messages, mapping server error codes to fields, submit/loading/disabled states, file uploads (photos, certification documents), multi-step forms, accessibility. ALWAYS use this skill when building or changing any form: adoption application (입양 신청서), shelter onboarding (입점 신청서), signup/login, profile edit, community post, report; or when asked about "validation", "검증", "폼", "zod schema", "에러 메시지". Not for auth flow design (web-auth).
---

# Forms (React Hook Form + Zod)

## Why

The two big forms — adoption application and shelter onboarding — carry personal data and legal conditions (age limits, consents). Validation rules must match the server exactly, errors must be understandable in the user's language, and a failed submit must never lose what the user typed.

## 1. Where things go

```txt
features/apply-adoption/
  model/schema.ts          # zod schema + inferred type
  api/submitAdoption.ts    # mutation (apiFetch)
  ui/AdoptionForm.tsx      # 'use client' form
  index.ts
```

- Schema in the feature's `model/`. Request types: `z.infer<typeof schema>`, and they must match the API spec request fields (camelCase). If the server publishes shared Zod schemas later (`api-types` package), switch to those.
- The page is a server component rendering the client form (static shell, see `nextjs-rendering`).

## 2. Schema rules

- Messages are **i18n keys**, translated at render time — so one schema serves ko/en:

```ts
export const adoptionApplicationSchema = z.object({
  applicantName: z.string().trim().min(1, 'validation.required'),
  birthDate: z.iso.date('validation.invalidDate').refine(isAdult19, 'adoption.validation.under19'),
  phone: z.string().regex(KOREAN_PHONE, 'validation.invalidPhone'),
  housingType: z.enum(['APARTMENT', 'HOUSE', 'VILLA', 'OTHER'], 'validation.required'),
  familyAgreed: z.literal(true, 'adoption.validation.familyAgreement'),
  neuterAgreed: z.literal(true, 'adoption.validation.neuterAgreement'),
});
export type AdoptionApplicationInput = z.infer<typeof adoptionApplicationSchema>;
```

- Check zod v4 API in `node_modules/zod` docs/types when unsure — v4 renamed several APIs (`z.iso.date`, error param shape).
- Spec-driven rules (from the feature spec): adoption applicant **19+**, signup **14+**, nickname **2–12 chars**, reply length limits. Put the numbers in named constants shared with the UI hint text.
- Validate on the server too — client validation is UX only.

## 3. Component pattern

```tsx
'use client';

export function AdoptionForm({ animalId }: AdoptionFormProps) {
  const t = useTranslations();
  const form = useForm<AdoptionApplicationInput>({
    resolver: zodResolver(adoptionApplicationSchema),
    defaultValues: { applicantName: '', familyAgreed: false /* every field */ },
    mode: 'onBlur',
  });
  const { mutate, isPending } = useSubmitAdoption(animalId);

  function handleSubmit(values: AdoptionApplicationInput) {
    mutate(values, {
      onError: (error) => applyServerErrors(error, form.setError), // code → field
    });
  }

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} noValidate>
      …
    </form>
  );
}
```

- Use shadcn form primitives (`npm run ui:add -- field input label …`), each input with a visible `<label>`, `aria-invalid`, and the error message linked by `aria-describedby`.
- Render errors with `t(error.message)`.
- Give every field a `defaultValues` entry (uncontrolled → controlled warnings otherwise).
- Disable submit while `isPending`; keep values on error. On success, navigate or show a completion state — don't just reset silently.
- Server errors: map `ApiError.code` to a field (`setError('phone', { message: 'validation.phoneTaken' })`) or a form-level message. Never show the server `message`.

## 4. Long / multi-step forms

- Adoption application and shelter onboarding are long: split into steps with one `useForm` and per-step `trigger([...fields])` before moving on.
- Persist drafts in `sessionStorage` (not `localStorage` — personal data shouldn't outlive the tab) and clear on submit.
- Warn before leaving with unsaved changes (`beforeunload`).

## 5. File uploads

- Shelter certification documents and photos: validate type and size in the schema (`z.instanceof(File)` + refine), upload through the API (presigned URL flow if the server provides one), show progress, allow removal.
- Never put uploaded personal documents in public/CDN paths from the web side.

## 6. Verify

- Typecheck + lint, then try the form in `npm run dev`: empty submit, each invalid rule, server error mapping (mock or real API), keyboard-only navigation.
- Add both ko/en messages for every new key.
