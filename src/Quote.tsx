import { Check, ChevronDown, Clipboard, Mail } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { company, services, type Locale } from './content'
import './quote.css'

const copy = {
  en: {
    eyebrow: 'Project enquiry',
    title: 'Tell us what\nyou have in mind.',
    intro: 'Share a little about your project so we can discuss the right approach.',
    steps: ['Project', 'Your details', 'Review'],
    headings: ['What are you working on?', 'How can we reach you?', 'Review your enquiry.'],
    descriptions: [
      'Give us a starting point for the work and its scope.',
      'We’ll use these details to follow up on your enquiry.',
      'Check your details, then open a draft in your email app to send it.',
    ],
    service: 'Service',
    budget: 'Estimated budget',
    details: 'Project details',
    name: 'Full name',
    organization: 'Company',
    email: 'Email address',
    phone: 'Phone number',
    optional: 'Optional',
    chooseService: 'Choose a service',
    chooseBudget: 'Choose a range',
    detailsPlaceholder: 'Tell us about your goals, what you need, and any dates you’re working toward.',
    nameError: 'Enter your full name.',
    serviceError: 'Choose the service you’re interested in.',
    budgetError: 'Choose a budget range or select “I’m not sure yet.”',
    detailsError: 'Add at least 20 characters about your project.',
    emailError: 'Enter a valid email address.',
    phoneError: 'Enter a phone number with its area or country code.',
    next: 'Continue',
    back: 'Back',
    edit: 'Edit',
    editProject: 'Edit project details',
    editContact: 'Edit contact details',
    requiredHint: 'Fields are required unless marked optional.',
    emailDraft: 'Open email draft',
    copyDraft: 'Copy enquiry',
    copied: 'Enquiry copied to your clipboard.',
    manualCopy: 'Select and copy the enquiry below.',
    emailUnavailable: 'Copy your enquiry and use the contact page to choose a way to reach us.',
    contact: 'Contact AWD',
    subject: 'Project enquiry',
  },
  ar: {
    eyebrow: 'طلب عرض سعر',
    title: 'أخبرنا عن\nمشروعك القادم.',
    intro: 'شاركنا فكرة مشروعك لنناقش معك ما يناسب أهدافه.',
    steps: ['المشروع', 'بياناتك', 'المراجعة'],
    headings: ['ما المشروع الذي تخطّط له؟', 'كيف نتواصل معك؟', 'راجع تفاصيل طلبك.'],
    descriptions: [
      'حدّد نوع الخدمة وأطلعنا على نطاق العمل.',
      'سنستخدم هذه البيانات للتواصل معك بشأن طلبك.',
      'تأكّد من بياناتك، ثم افتح مسودة في تطبيق البريد لإرسالها.',
    ],
    service: 'الخدمة',
    budget: 'الميزانية التقريبية',
    details: 'تفاصيل المشروع',
    name: 'الاسم الكامل',
    organization: 'اسم الشركة',
    email: 'البريد الإلكتروني',
    phone: 'رقم الهاتف',
    optional: 'اختياري',
    chooseService: 'اختر الخدمة',
    chooseBudget: 'اختر نطاق الميزانية',
    detailsPlaceholder: 'صف أهداف المشروع وما تحتاجه وأي مواعيد ترغب في الالتزام بها.',
    nameError: 'أدخل اسمك الكامل.',
    serviceError: 'اختر الخدمة التي تهمك.',
    budgetError: 'اختر نطاق الميزانية أو حدّد «لم أحدّد الميزانية بعد».',
    detailsError: 'اكتب 20 حرفًا على الأقل عن مشروعك.',
    emailError: 'أدخل عنوان بريد إلكتروني صالحًا.',
    phoneError: 'أدخل رقم هاتف يتضمّن رمز المنطقة أو الدولة.',
    next: 'متابعة',
    back: 'رجوع',
    edit: 'تعديل',
    editProject: 'تعديل تفاصيل المشروع',
    editContact: 'تعديل بيانات التواصل',
    requiredHint: 'جميع الحقول مطلوبة ما لم يُذكر أنها اختيارية.',
    emailDraft: 'فتح مسودة البريد',
    copyDraft: 'نسخ الطلب',
    copied: 'نُسخ الطلب إلى الحافظة.',
    manualCopy: 'حدّد نص الطلب أدناه وانسخه.',
    emailUnavailable: 'انسخ طلبك ثم اختر وسيلة التواصل المناسبة من صفحة الاتصال.',
    contact: 'تواصل مع عدن ويب ديزاين',
    subject: 'طلب عرض سعر لمشروع',
  },
}

const budgets = [
  { value: 'unsure', en: 'I’m not sure yet', ar: 'لم أحدّد الميزانية بعد' },
  { value: 'under-500', en: 'Under US$500', ar: 'أقل من 500 دولار أمريكي' },
  { value: '500-1499', en: 'US$500–1,499', ar: 'من 500 إلى 1,499 دولار أمريكي' },
  { value: '1500-4999', en: 'US$1,500–4,999', ar: 'من 1,500 إلى 4,999 دولار أمريكي' },
  { value: '5000-plus', en: 'US$5,000 and above', ar: '5,000 دولار أمريكي فأكثر' },
]

const initialValues = {
  service: '',
  budget: '',
  details: '',
  name: '',
  organization: '',
  email: '',
  phone: '',
}

type Values = typeof initialValues
type FieldName = keyof Values
type ErrorKey = Extract<keyof typeof copy.en, `${string}Error`>
type Errors = Partial<Record<FieldName, ErrorKey>>
type CopyStatus = 'idle' | 'copied' | 'manual'

function validateStep(step: number, values: Values): Errors {
  if (step === 0) {
    const errors: Errors = {}
    if (!services.some((service) => service.slug === values.service)) errors.service = 'serviceError'
    if (!budgets.some((budget) => budget.value === values.budget)) errors.budget = 'budgetError'
    if (values.details.trim().length < 20) errors.details = 'detailsError'
    return errors
  }

  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'nameError'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'emailError'
  const phone = values.phone.trim()
  if (phone && (!/^\+?[\p{Nd} ()-]+$/u.test(phone) || (phone.match(/\p{Nd}/gu)?.length ?? 0) < 6)) {
    errors.phone = 'phoneError'
  }
  return errors
}

function QuoteField({
  field,
  label,
  optional,
  error,
  children,
  wide = false,
}: {
  field: FieldName
  label: string
  optional?: string
  error?: string
  children: ReactNode
  wide?: boolean
}) {
  return (
    <div className={wide ? 'quote-field quote-field--wide' : 'quote-field'}>
      <label htmlFor={`quote-${field}`}>
        {label}
        {optional && <span className="quote-field__optional">{optional}</span>}
      </label>
      {children}
      {error && <p role="alert" id={`quote-${field}-error`} className="quote-field__error">{error}</p>}
    </div>
  )
}

export function QuotePage({ locale }: { locale: Locale }) {
  const words = copy[locale]
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState(0)
  const [values, setValues] = useState(initialValues)
  const requestedService = services.find((service) => service.slug === searchParams.get('service'))?.slug
  const [errors, setErrors] = useState<Errors>({})
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const form = useRef<HTMLFormElement>(null)
  const stageHeading = useRef<HTMLHeadingElement>(null)
  const manualDraft = useRef<HTMLTextAreaElement>(null)
  const previousStep = useRef(step)

  useEffect(() => {
    if (requestedService) setValues((current) => ({ ...current, service: requestedService }))
  }, [requestedService])

  useEffect(() => {
    if (step !== previousStep.current) {
      stageHeading.current?.focus()
      previousStep.current = step
    }
  }, [step])

  useEffect(() => {
    if (copyStatus === 'manual') {
      manualDraft.current?.focus()
      manualDraft.current?.select()
    }
  }, [copyStatus])

  function goToStep(nextStep: number) {
    setErrors({})
    setCopyStatus('idle')
    setStep(nextStep)
  }

  function fieldError(field: FieldName) {
    const key = errors[field]
    return key && words[key]
  }

  function fieldProps(field: FieldName) {
    return {
      id: `quote-${field}`,
      name: field,
      value: values[field],
      'aria-invalid': errors[field] ? true : undefined,
      'aria-describedby': errors[field] ? `quote-${field}-error` : undefined,
      onChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const value = event.currentTarget.value
        setValues((current) => ({ ...current, [field]: value }))
        if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
      },
    }
  }

  function handleContinue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step >= 2) return
    const stepErrors = validateStep(step, values)
    const emailInput = form.current?.elements.namedItem('email')
    if (emailInput instanceof HTMLInputElement && emailInput.validity.typeMismatch) stepErrors.email = 'emailError'
    const invalid = Object.keys(stepErrors)[0]
    if (invalid) {
      setErrors(stepErrors)
      const input = form.current?.elements.namedItem(invalid)
      if (input instanceof HTMLElement) requestAnimationFrame(() => input.focus())
      return
    }
    goToStep(step + 1)
  }

  const service = services.find((item) => item.slug === values.service)?.title[locale] ?? ''
  const budget = budgets.find((item) => item.value === values.budget)?.[locale] ?? ''
  const projectEntries = [
    [words.service, service],
    [words.budget, budget],
    [words.details, values.details.trim()],
  ]
  const contactEntries = [
    [words.name, values.name.trim()],
    [words.organization, values.organization.trim()],
    [words.email, values.email.trim()],
    [words.phone, values.phone.trim()],
  ].filter(([, value]) => value)
  const emailBody = [
    ...projectEntries,
    ...contactEntries,
  ].map(([label, value]) => `${label}: ${value}`).join('\n\n').replace(/\r?\n/g, '\r\n')
  const emailParameters = new URLSearchParams({ subject: words.subject, body: emailBody })
  const emailLink = company.email
    ? `mailto:${company.email}?${emailParameters.toString().replace(/\+/g, '%20')}`
    : undefined

  async function copyEnquiry() {
    try {
      await navigator.clipboard.writeText(emailBody)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('manual')
    }
  }

  return (
    <div className="quote-page">
      <div className="wrap quote-page__layout">
        <div className="quote-intro">
          <div className="eyebrow quote-intro__eyebrow">{words.eyebrow}</div>
          <h1>{words.title}</h1>
          <p>{words.intro}</p>
          <ol className="quote-steps" aria-label={words.eyebrow} role="list">
            {words.steps.map((label, index) => (
              <li key={label} aria-current={index === step ? 'step' : undefined}>
                <span className="quote-steps__marker" aria-hidden="true">
                  {index < step ? <Check size={14} /> : new Intl.NumberFormat(locale).format(index + 1)}
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ol>
        </div>

        <section className="quote-stage" aria-labelledby="quote-stage-heading">
          <div className="quote-stage__header">
            <h2 tabIndex={-1} ref={stageHeading} id="quote-stage-heading">{words.headings[step]}</h2>
            <p>{words.descriptions[step]}</p>
          </div>

          {step < 2 ? (
            <form ref={form} onSubmit={handleContinue} noValidate>
              <p className="quote-stage__hint">{words.requiredHint}</p>
              <div className="quote-form-grid">
                {step === 0 ? (
                  <>
                    <QuoteField field="service" label={words.service} error={fieldError('service')}>
                      <div className="quote-select">
                        <select {...fieldProps('service')} required>
                          <option value="" disabled>{words.chooseService}</option>
                          {services.map((item) => <option key={item.slug} value={item.slug}>{item.title[locale]}</option>)}
                        </select>
                        <ChevronDown size={17} aria-hidden="true" />
                      </div>
                    </QuoteField>
                    <QuoteField field="budget" label={words.budget} error={fieldError('budget')}>
                      <div className="quote-select">
                        <select {...fieldProps('budget')} required>
                          <option value="" disabled>{words.chooseBudget}</option>
                          {budgets.map((item) => <option key={item.value} value={item.value}>{item[locale]}</option>)}
                        </select>
                        <ChevronDown size={17} aria-hidden="true" />
                      </div>
                    </QuoteField>
                    <QuoteField field="details" label={words.details} error={fieldError('details')} wide>
                      <textarea {...fieldProps('details')} required minLength={20} maxLength={1200} rows={5} placeholder={words.detailsPlaceholder} />
                    </QuoteField>
                  </>
                ) : (
                  <>
                    <QuoteField field="name" label={words.name} error={fieldError('name')}>
                      <input {...fieldProps('name')} autoComplete="name" minLength={2} maxLength={100} required />
                    </QuoteField>
                    <QuoteField field="organization" label={words.organization} optional={words.optional}>
                      <input {...fieldProps('organization')} autoComplete="organization" maxLength={120} />
                    </QuoteField>
                    <QuoteField field="email" label={words.email} error={fieldError('email')}>
                      <input {...fieldProps('email')} type="email" dir="ltr" autoComplete="email" maxLength={254} required />
                    </QuoteField>
                    <QuoteField field="phone" label={words.phone} optional={words.optional} error={fieldError('phone')}>
                      <input {...fieldProps('phone')} type="tel" dir="ltr" autoComplete="tel" maxLength={32} />
                    </QuoteField>
                  </>
                )}
              </div>
              <div className="quote-stage__actions">
                {step > 0 && <button type="button" className="button button--outline" onClick={() => goToStep(step - 1)}>{words.back}</button>}
                <button type="submit" className="button button--primary">{words.next}</button>
              </div>
            </form>
          ) : (
            <>
              <div className="quote-review">
                {[projectEntries, contactEntries].map((entries, index) => (
                  <div className="quote-review__group" key={words.steps[index]}>
                    <div className="quote-review__header">
                      <h3>{words.steps[index]}</h3>
                      <button type="button" className="quote-review__edit" aria-label={index === 0 ? words.editProject : words.editContact} onClick={() => goToStep(index)}>
                        {words.edit}
                      </button>
                    </div>
                    <dl>
                      {entries.map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd><bdi>{value}</bdi></dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
              {!emailLink && <p className="quote-stage__notice">{words.emailUnavailable}</p>}
              <div className="quote-stage__actions quote-stage__actions--review">
                <button type="button" className="button button--outline" onClick={copyEnquiry}>
                  <Clipboard size={17} aria-hidden="true" />
                  {words.copyDraft}
                </button>
                {emailLink ? (
                  <a className="button button--primary" href={emailLink}>
                    <Mail size={18} aria-hidden="true" />
                    {words.emailDraft}
                  </a>
                ) : (
                  <Link className="button button--primary" to={`/${locale}/contact`}>{words.contact}</Link>
                )}
              </div>
              <div className="quote-stage__status" role="status">
                {copyStatus === 'copied' && words.copied}
                {copyStatus === 'manual' && words.manualCopy}
              </div>
              {copyStatus === 'manual' && (
                <textarea className="quote-manual-draft" ref={manualDraft} aria-label={words.subject} readOnly value={emailBody} rows={6} />
              )}
            </>
          )}
        </section>
      </div>
    </div>
  )
}
