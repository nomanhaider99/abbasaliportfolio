'use client';
import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { contactSchema, stepSchemas, SERVICES, BUDGETS, TIMELINES, type ContactValues } from '@/lib/validations';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Success from './Success';

const FIELDS: (keyof ContactValues)[][] = [
  ['name', 'email'],
  ['services'],
  ['budget', 'timeline'],
  ['details', 'link'],
];
const TITLES = ['Who are you?', 'What do you need?', 'Budget & timeline', 'Tell me more', 'Review'];

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'rounded-full border-2 border-blueberry px-5 py-2.5 font-display text-base font-bold uppercase transition-colors md:text-lg',
        active ? 'bg-blueberry text-cream' : 'hover:bg-blueberry/10',
      )}
    >
      {children}
    </button>
  );
}

const inputCls =
  'w-full border-0 border-b-2 border-blueberry bg-transparent py-3 font-display text-2xl font-bold placeholder:text-blueberry/40 focus:outline-none focus:border-b-4 md:text-3xl';

export default function MultiStepForm() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState('');
  const [sending, setSending] = useState(false);

  const {
    register,
    control,
    getValues,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', services: [], details: '', link: '', website: '' },
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const last = TITLES.length - 1;

  // Per-step validation with the step's own Zod schema; errors are held in local state so they all stay visible.
  const [stepErr, setStepErr] = useState<Record<string, string>>({});
  useEffect(() => {
    const sub = watch((_, { name }) => {
      if (name) setStepErr((e) => (e[name] ? Object.fromEntries(Object.entries(e).filter(([k]) => k !== name)) : e));
    });
    return () => sub.unsubscribe();
  }, [watch]);

  const next = () => {
    if (step <= 3) {
      const res = stepSchemas[step].safeParse(getValues());
      if (!res.success) {
        const e: Record<string, string> = {};
        res.error.issues.forEach((i) => {
          const k = String(i.path[0]);
          if (!e[k]) e[k] = i.message;
        });
        setStepErr(e);
        document.getElementById(Object.keys(e)[0])?.focus();
        return;
      }
      setStepErr({});
    }
    setDir(1);
    setStep((s) => Math.min(last, s + 1));
  };
  const back = () => {
    setDir(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const onSubmit = handleSubmit(async (values) => {
    setSending(true);
    setServerError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) throw new Error(j.error ?? 'Something went wrong.');
      setSent(true);
    } catch (e) {
      setServerError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setSending(false);
    }
  });

  if (sent) return <Success name={getValues('name')} />;

  const err = (k: keyof ContactValues) =>
    stepErr[k] || errors[k] ? (
      <p role="alert" className="label mt-2 text-blueberry">
        ↑ {stepErr[k] ?? (errors[k]?.message as string)}
      </p>
    ) : null;

  const v = getValues();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (step === last) onSubmit();
        else next(); // Enter advances
      }}
      noValidate
      aria-label="Project enquiry"
      className="flex min-h-[28rem] flex-col"
    >
      {/* honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
        </label>
      </div>

      <div className="mb-8" aria-live="polite">
        <div className="flex items-center justify-between font-mono text-xs uppercase md:text-sm">
          <span>
            Step {step + 1} / {TITLES.length}
          </span>
          <span>{TITLES[step]}</span>
        </div>
        <div className="mt-2 h-1.5 w-full rounded-full bg-blueberry/15">
          <motion.div
            className="h-full rounded-full bg-blueberry"
            animate={{ width: `${((step + 1) / TITLES.length) * 100}%` }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ x: dir * 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: dir * -60, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 pb-2"
          >
            {step === 0 && (
              <>
                <div>
                  <label htmlFor="name" className="label">(01) Your name</label>
                  <input id="name" autoComplete="name" autoFocus placeholder="Jane Doe" className={inputCls} {...register('name')} />
                  {err('name')}
                </div>
                <div>
                  <label htmlFor="email" className="label">(02) Your email</label>
                  <input id="email" type="email" autoComplete="email" placeholder="jane@company.com" className={inputCls} {...register('email')} />
                  {err('email')}
                </div>
              </>
            )}

            {step === 1 && (
              <fieldset>
                <legend className="label mb-4">Select all that apply</legend>
                <Controller
                  control={control}
                  name="services"
                  render={({ field }) => (
                    <div className="flex flex-wrap gap-3">
                      {SERVICES.map((s) => (
                        <Chip
                          key={s}
                          active={field.value.includes(s)}
                          onClick={() =>
                            field.onChange(field.value.includes(s) ? field.value.filter((x) => x !== s) : [...field.value, s])
                          }
                        >
                          {s}
                        </Chip>
                      ))}
                    </div>
                  )}
                />
                {err('services')}
              </fieldset>
            )}

            {step === 2 && (
              <>
                <fieldset>
                  <legend className="label mb-4">Budget range</legend>
                  <Controller
                    control={control}
                    name="budget"
                    render={({ field }) => (
                      <div className="flex flex-wrap gap-3">
                        {BUDGETS.map((b) => (
                          <Chip key={b} active={field.value === b} onClick={() => field.onChange(b)}>
                            {b}
                          </Chip>
                        ))}
                      </div>
                    )}
                  />
                  {err('budget')}
                </fieldset>
                <fieldset>
                  <legend className="label mb-4">Timeline</legend>
                  <Controller
                    control={control}
                    name="timeline"
                    render={({ field }) => (
                      <div className="flex flex-wrap gap-3">
                        {TIMELINES.map((t) => (
                          <Chip key={t} active={field.value === t} onClick={() => field.onChange(t)}>
                            {t}
                          </Chip>
                        ))}
                      </div>
                    )}
                  />
                  {err('timeline')}
                </fieldset>
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <label htmlFor="details" className="label">Project details</label>
                  <textarea
                    id="details"
                    rows={5}
                    placeholder="What are we making? Goals, audience, references…"
                    className={cn(inputCls, 'resize-none text-xl md:text-2xl')}
                    onKeyDown={(e) => e.key === 'Enter' && e.stopPropagation()}
                    {...register('details')}
                  />
                  {err('details')}
                </div>
                <div>
                  <label htmlFor="link" className="label">Link to files or references (optional)</label>
                  <input id="link" type="url" placeholder="https://" className={inputCls} {...register('link')} />
                  {err('link')}
                </div>
              </>
            )}

            {step === 4 && (
              <dl className="divide-y-2 divide-blueberry/20 border-y-2 border-blueberry/20">
                {[
                  ['Name', v.name],
                  ['Email', v.email],
                  ['Needs', v.services?.join(', ')],
                  ['Budget', v.budget],
                  ['Timeline', v.timeline],
                  ['Details', v.details],
                  ['Link', v.link || '—'],
                ].map(([k, val]) => (
                  <div key={k} className="grid gap-1 py-3 md:grid-cols-[8rem_1fr]">
                    <dt className="label opacity-60">{k}</dt>
                    <dd className="whitespace-pre-wrap break-words font-bold">{val}</dd>
                  </div>
                ))}
              </dl>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {serverError && (
        <p role="alert" className="label mt-4 rounded-xl border-2 border-blueberry p-3">
          {serverError}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-4">
        <Button onClick={back} disabled={step === 0 || sending} className={step === 0 ? 'invisible' : ''}>
          ← Back
        </Button>
        {step < last ? (
          <Button type="submit" variant="solid">
            Next →
          </Button>
        ) : (
          <Button type="submit" variant="solid" disabled={sending}>
            {sending ? 'Sending…' : 'Send it ✦'}
          </Button>
        )}
      </div>
    </form>
  );
}
