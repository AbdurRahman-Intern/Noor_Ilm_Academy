import { useEffect, useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, MessageCircle, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import type { TFunction } from 'i18next';
import { Button, LinkButton } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { useAsync } from '@/hooks/useAsync';
import { LANGUAGES, getLanguageName, isLang } from '@/i18n/languages';
import { getCourses } from '@/services/courseService';
import { buildMailtoUrl, buildWhatsAppUrl } from '@/utils/whatsapp';
import { CheckCircle2 } from 'lucide-react';

/** Validation messages come from the locale files, so errors appear in the selected language. */
const createSchema = (t: TFunction) =>
  z.object({
    name: z.string().trim().min(2, t('form.errors.name')).max(80, t('form.errors.name')),
    course: z.string().min(1, t('form.errors.course')),
    language: z.string().min(1, t('form.errors.language')),
    message: z.string().trim().max(600, t('form.errors.messageLong')),
  });

type FormValues = z.infer<ReturnType<typeof createSchema>>;

interface SentState {
  whatsappUrl: string;
  mailtoUrl: string;
  popupBlocked: boolean;
}

/**
 * Enrollment inquiry form. There is no backend yet, so submitting opens WhatsApp
 * with a pre-filled message. Nothing is stored or sent until the person presses
 * "send" inside WhatsApp, and the UI says so; it never claims delivery.
 */
export function ContactForm({ initialCourse }: { initialCourse?: string }) {
  const { t, i18n } = useTranslation();
  const { data: courses } = useAsync(getCourses, []);
  const [sent, setSent] = useState<SentState | null>(null);
  const [openFailed, setOpenFailed] = useState(false);

  const schema = useMemo(() => createSchema(t), [t]);
  const {
    register,
    handleSubmit,
    trigger,
    reset,
    setValue,
    formState: { errors, isSubmitted },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      course: initialCourse ?? '',
      language: isLang(i18n.language) ? i18n.language : 'en',
      message: '',
    },
  });

  // Course <option>s load asynchronously, so a preselected course (?course=nahw) can only be
  // applied once the options exist; setting it earlier would silently fall back to the placeholder.
  useEffect(() => {
    if (initialCourse && courses?.some((c) => c.id === initialCourse)) {
      setValue('course', initialCourse);
    }
  }, [courses, initialCourse, setValue]);

  // Re-validate when the interface language changes so visible errors switch language too
  useEffect(() => {
    if (isSubmitted) void trigger();
  }, [i18n.language, isSubmitted, trigger]);

  const onSubmit = (values: FormValues) => {
    const courseLabel =
      values.course === 'undecided' ? t('form.courseUndecided') : t(`courses.items.${values.course}.title`);

    const text = [
      t('whatsapp.form', { name: values.name, course: courseLabel, language: getLanguageName(values.language) }),
      values.message,
    ]
      .filter(Boolean)
      .join('\n\n');

    const whatsappUrl = buildWhatsAppUrl(text);
    const mailtoUrl = buildMailtoUrl(t('form.emailSubject'), text);

    let popupBlocked = false;
    try {
      popupBlocked = window.open(whatsappUrl, '_blank', 'noopener,noreferrer') === null;
    } catch {
      popupBlocked = true;
    }
    setOpenFailed(popupBlocked);
    setSent({ whatsappUrl, mailtoUrl, popupBlocked });
  };

  if (sent) {
    return (
      <div role="status" className="rounded-3xl border border-sage bg-mint p-6 text-center sm:p-8">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-10 text-primary" />
        <h3 className="mt-3 text-xl">{t('form.success.title')}</h3>
        <p className="mt-2 text-ink">{t('form.success.text')}</p>
        {openFailed && <p className="mt-3 text-sm text-red-700">{t('form.openFailed')}</p>}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <LinkButton href={sent.whatsappUrl} external variant="whatsapp" size="lg">
            <MessageCircle aria-hidden="true" className="size-5" />
            {t('form.success.open')}
          </LinkButton>
          <LinkButton href={sent.mailtoUrl} variant="secondary" size="lg">
            <Mail aria-hidden="true" className="size-5" />
            {t('form.success.email')}
          </LinkButton>
        </div>
        <Button
          variant="ghost"
          className="mt-4"
          onClick={() => {
            setSent(null);
            reset({ name: '', course: '', language: isLang(i18n.language) ? i18n.language : 'en', message: '' });
          }}
        >
          {t('form.success.edit')}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <Field id="cf-name" label={t('form.name')} error={errors.name?.message}>
        <Input
          id="cf-name"
          autoComplete="name"
          placeholder={t('form.namePlaceholder')}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'cf-name-error' : undefined}
          {...register('name')}
        />
      </Field>

      <Field id="cf-course" label={t('form.course')} error={errors.course?.message}>
        <Select
          id="cf-course"
          aria-invalid={errors.course ? true : undefined}
          aria-describedby={errors.course ? 'cf-course-error' : undefined}
          {...register('course')}
        >
          <option value="">{t('form.coursePlaceholder')}</option>
          <option value="undecided">{t('form.courseUndecided')}</option>
          {courses?.map((c) => (
            <option key={c.id} value={c.id}>
              {t(`courses.items.${c.id}.title`)}
            </option>
          ))}
        </Select>
      </Field>

      <Field id="cf-language" label={t('form.language')} error={errors.language?.message}>
        <Select id="cf-language" {...register('language')}>
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.nativeName}
            </option>
          ))}
        </Select>
      </Field>

      <Field id="cf-message" label={t('form.message')} error={errors.message?.message}>
        <Textarea
          id="cf-message"
          placeholder={t('form.messagePlaceholder')}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'cf-message-error' : undefined}
          {...register('message')}
        />
      </Field>

      <Button type="submit" variant="whatsapp" size="lg" className="w-full">
        <Send aria-hidden="true" className="size-5 rtl:-scale-x-100" />
        {t('form.submit')}
      </Button>
      <p className="text-center text-xs text-muted">{t('contact.privacy')}</p>
    </form>
  );
}
