import { useRef, useState, type FormEvent } from 'react';
import { useApp } from '../../hooks/useApp';
import type { Category, Language } from '../../types';
import { Button, Card } from '../ui';

export interface ProfileFormProps {
  onSaved?: () => void;
  onCancel?: () => void;
}

const INTERESTS: Category[] = ['technology', 'language', 'leadership'];

export function ProfileForm({ onSaved, onCancel }: ProfileFormProps) {
  const { state, setProfile, setLanguage, t, L } = useApp();
  const [name, setName] = useState(state.profile?.name ?? '');
  const [school, setSchool] = useState(state.profile?.school ?? '');
  const [language, setLanguageValue] = useState<Language>(state.language);
  const [interests, setInterests] = useState<Category[]>(
    state.profile?.interests ?? [],
  );
  const [errors, setErrors] = useState<{
    name?: string;
    school?: string;
    interests?: string;
  }>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const schoolRef = useRef<HTMLInputElement>(null);
  const interestsRef = useRef<HTMLFieldSetElement>(null);

  const toggleInterest = (interest: Category) => {
    setInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest],
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = {
      name: name.trim() ? undefined : t('form.nameRequired'),
      school: school.trim() ? undefined : t('form.schoolRequired'),
      interests:
        interests.length > 0
          ? undefined
          : L({
              id: 'Pilih minimal satu minat.',
              en: 'Choose at least one interest.',
            }),
    };
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.school) {
      schoolRef.current?.focus();
      return;
    }
    if (nextErrors.interests) {
      interestsRef.current?.focus();
      return;
    }

    setProfile({ name, school, interests });
    setLanguage(language);
    onSaved?.();
  };

  return (
    <Card as="section" accent="navy" padding="lg" aria-labelledby="profile-form-heading">
      <h2 id="profile-form-heading" className="font-heading text-xl font-bold text-ink">
        {L({
          id: 'Lengkapi profil penjelajah',
          en: 'Complete your explorer profile',
        })}
      </h2>
      <form className="mt-5 space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="profile-name" className="block text-sm font-semibold text-ink">
            {t('form.name')}
          </label>
          <input
            ref={nameRef}
            id="profile-name"
            name="name"
            value={name}
            maxLength={40}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'profile-name-error' : undefined}
            className="mt-2 min-h-11 w-full rounded-control border border-line bg-surface px-3.5 py-2 text-ink outline-none focus:border-sky focus:ring-2 focus:ring-sky/20"
            placeholder={t('form.namePlaceholder')}
          />
          {errors.name ? (
            <p id="profile-name-error" className="mt-2 text-sm text-red-700" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="profile-school" className="block text-sm font-semibold text-ink">
            {t('form.school')}
          </label>
          <input
            ref={schoolRef}
            id="profile-school"
            name="school"
            value={school}
            maxLength={60}
            onChange={(event) => setSchool(event.target.value)}
            aria-invalid={Boolean(errors.school)}
            aria-describedby={errors.school ? 'profile-school-error' : undefined}
            className="mt-2 min-h-11 w-full rounded-control border border-line bg-surface px-3.5 py-2 text-ink outline-none focus:border-sky focus:ring-2 focus:ring-sky/20"
            placeholder={t('form.schoolPlaceholder')}
          />
          {errors.school ? (
            <p id="profile-school-error" className="mt-2 text-sm text-red-700" role="alert">
              {errors.school}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="profile-language" className="block text-sm font-semibold text-ink">
            {t('form.language')}
          </label>
          <select
            id="profile-language"
            name="language"
            value={language}
            onChange={(event) =>
              setLanguageValue(event.target.value === 'en' ? 'en' : 'id')
            }
            className="mt-2 min-h-11 w-full rounded-control border border-line bg-surface px-3.5 py-2 text-ink outline-none focus:border-sky focus:ring-2 focus:ring-sky/20"
          >
            <option value="id">{t('language.indonesian')}</option>
            <option value="en">{t('language.english')}</option>
          </select>
        </div>

        <fieldset
          ref={interestsRef}
          tabIndex={-1}
          aria-describedby={errors.interests ? 'profile-interests-error' : undefined}
        >
          <legend className="text-sm font-semibold text-ink">{t('form.interests')}</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {INTERESTS.map((interest) => (
              <label
                key={interest}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-control border border-line px-3 py-2 text-sm font-semibold text-ink hover:bg-surface-muted"
              >
                <input
                  type="checkbox"
                  checked={interests.includes(interest)}
                  onChange={() => toggleInterest(interest)}
                  className="h-4 w-4 rounded border-line text-sky focus:ring-sky"
                />
                {interest === 'technology'
                  ? t('category.technology')
                  : interest === 'language'
                    ? t('category.language')
                    : t('category.leadership')}
              </label>
            ))}
          </div>
          {errors.interests ? (
            <p id="profile-interests-error" className="mt-2 text-sm text-red-700" role="alert">
              {errors.interests}
            </p>
          ) : null}
        </fieldset>

        <div className="flex flex-wrap justify-end gap-2.5">
          {onCancel ? (
            <Button type="button" variant="ghost" onClick={onCancel}>
              {t('common.cancel')}
            </Button>
          ) : null}
          <Button type="submit">{t('form.submit')}</Button>
        </div>
      </form>
    </Card>
  );
}
