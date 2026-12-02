import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  Aperture, CircleDot, Code2, Fingerprint, Globe2, LayoutTemplate, Mail, MapPin, Megaphone,
  MessageCircle, Phone, Plus, Search, Server, ShoppingBag, Workflow, type LucideIcon,
} from 'lucide-react';
import { Link, useParams } from 'react-router';
import { company, projects, services, steps, type Locale } from './content';
import { interiorCopy } from './interiorCopy';
import './pages.css';

type PageProps = { locale: Locale };
type Project = (typeof projects)[number];
type PageTheme = 'about' | 'services' | 'work' | 'process' | 'contact' | 'missing';

const serviceIcons: Partial<Record<string, LucideIcon>> = {
  'web-development': Code2,
  ecommerce: ShoppingBag,
  'digital-marketing': Aperture,
  advertising: Megaphone,
  'social-media': MessageCircle,
  'brand-identity': Fingerprint,
  'ui-ux': LayoutTemplate,
  'creative-production': Aperture,
  seo: Search,
  'hosting-support': Server,
  'custom-software': Workflow,
};

function PageIntro({
  theme,
  label,
  title,
  summary,
  children,
}: {
  theme: PageTheme;
  label: string;
  title: string;
  summary: string;
  children?: ReactNode;
}) {
  return (
    <section className={`interior-intro interior-intro--${theme}`}>
      <div className="wrap">
        <div className="interior-intro__rule" aria-hidden="true" />
        <span className="interior-kicker"><CircleDot size={14} aria-hidden="true" />{label}</span>
        <div className="interior-intro__grid">
          <h1>{title}</h1>
          <div className="interior-intro__aside">
            <p>{summary}</p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

function InteriorCta({ locale, service }: PageProps & { service?: string }) {
  const { cta } = interiorCopy;
  const quote = `/${locale}/quote${service ? `?service=${encodeURIComponent(service)}` : ''}`;

  return (
    <section className="wrap interior-section">
      <div className="interior-cta">
        <div>
          <h2>{cta.heading[locale]}</h2>
          <p>{cta.body[locale]}</p>
        </div>
        <Link className="interior-cta__link" to={quote}>
          {cta.action[locale]}
        </Link>
      </div>
    </section>
  );
}

export function AboutPage({ locale }: PageProps) {
  const { about } = interiorCopy;

  return (
    <>
      <PageIntro
        theme="about"
        label={about.label[locale]}
        title={about.heading[locale]}
        summary={about.summary[locale]}
      />
      <section className="wrap interior-section about-story">
        <div className="about-art" aria-hidden="true">
          <div className="about-art__orbit" />
          <div className="about-art__shape" />
          <div className="about-art__shape about-art__shape--alt" />
        </div>
        <div className="about-principles">
          <h2>{about.principleHeading[locale]}</h2>
          {about.principles.map(({ title, body }) => (
            <article key={title.en}>
              <h3>{title[locale]}</h3>
              <p>{body[locale]}</p>
            </article>
          ))}
        </div>
      </section>
      <InteriorCta locale={locale} />
    </>
  );
}

export function ServicesPage({ locale }: PageProps) {
  const { services: copy } = interiorCopy;

  return (
    <>
      <PageIntro
        theme="services"
        label={copy.label[locale]}
        title={copy.heading[locale]}
        summary={copy.summary[locale]}
      />
      <section className="wrap interior-section" aria-label={copy.label[locale]}>
        <ul className="service-list">
          {services.map((service) => {
            const Icon = serviceIcons[service.slug] ?? Globe2;

            return (
              <li key={service.slug}>
                <Link className="service-card" to={`/${locale}/services/${service.slug}`}>
                  <Icon className="service-card__icon" size={26} strokeWidth={1.5} aria-hidden="true" />
                  <h2>{service.title[locale]}</h2>
                  <p>{service.summary[locale]}</p>
                  <span className="service-card__action">{copy.browse[locale]}<Plus size={16} aria-hidden="true" /></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <InteriorCta locale={locale} />
    </>
  );
}

export function ServicePage({ locale }: PageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { services: copy } = interiorCopy;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return <NotFoundPage locale={locale} />;
  }

  return (
    <>
      <PageIntro
        theme="services"
        label={copy.label[locale]}
        title={service.title[locale]}
        summary={service.summary[locale]}
      >
        <Link className="interior-text-link" to={`/${locale}/services`}>{copy.back[locale]}</Link>
      </PageIntro>
      <section className="wrap interior-section service-detail">
        <p className="service-detail__intro">{service.description[locale]}</p>
        <div className="service-detail__scope">
          <h2>{copy.deliverables[locale]}</h2>
          <ul>
            {service.deliverables.map((item) => (
              <li key={item.en}><Plus size={17} aria-hidden="true" />{item[locale]}</li>
            ))}
          </ul>
        </div>
      </section>
      <InteriorCta locale={locale} service={service.slug} />
    </>
  );
}

function ProjectVisual({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <div className="project-card__visual" aria-hidden={!project.image || !project.imageAlt?.[locale] || undefined}>
      {project.image ? (
        <img src={project.image} alt={project.imageAlt?.[locale] ?? ''} width="900" height="640" loading="lazy" decoding="async" />
      ) : (
        <>
          <span className="project-card__grid" />
          <span className="project-card__mark" />
        </>
      )}
    </div>
  );
}

export function WorkPage({ locale }: PageProps) {
  const { work } = interiorCopy;
  const [category, setCategory] = useState('');
  const categories = Array.from(new Map(projects.map((project) => [project.category.en, project.category])).values());
  const visible = category ? projects.filter((project) => project.category.en === category) : projects;

  return (
    <>
      <PageIntro theme="work" label={work.label[locale]} title={work.heading[locale]} summary={work.summary[locale]} />
      <section className="wrap interior-section work-catalog" aria-label={work.label[locale]}>
        {categories.length > 1 && (
          <div className="work-filters" role="group" aria-label={work.filter[locale]}>
            <button type="button" aria-pressed={!category} onClick={() => setCategory('')}>{work.all[locale]}</button>
            {categories.map((filter) => (
              <button
                key={filter.en}
                type="button"
                aria-pressed={category === filter.en}
                onClick={() => setCategory(filter.en)}
              >
                {filter[locale]}
              </button>
            ))}
          </div>
        )}
        {visible.length ? (
          <ul className="work-list">
            {visible.map((project) => (
              <li key={project.slug}>
                <Link className="project-card" to={`/${locale}/work/${project.slug}`}>
                  <ProjectVisual project={project} locale={locale} />
                  <div className="project-card__details">
                    <div>
                      <div className="project-card__category">{project.category[locale]}</div>
                      <h2>{project.title[locale]}</h2>
                      <p>{project.summary[locale]}</p>
                    </div>
                    <span className="project-card__action">
                      <Plus size={18} aria-hidden="true" />
                      <span className="interior-sr-only">{work.open[locale]}</span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : <p className="work-catalog__empty">{work.empty[locale]}</p>}
      </section>
      <InteriorCta locale={locale} />
    </>
  );
}

export function ProjectPage({ locale }: PageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { work } = interiorCopy;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <NotFoundPage locale={locale} />;
  }

  return (
    <>
      <PageIntro
        theme="work"
        label={project.category[locale]}
        title={project.title[locale]}
        summary={project.summary[locale]}
      >
        <Link className="interior-text-link" to={`/${locale}/work`}>{work.back[locale]}</Link>
      </PageIntro>
      <section className="wrap interior-section project-detail">
        <ProjectVisual project={project} locale={locale} />
        <div className="project-detail__body">
          <h2>{work.detail[locale]}</h2>
          <p>{project.description[locale]}</p>
          {project.website && <a className="interior-text-link" href={project.website}>{work.visit[locale]}</a>}
        </div>
      </section>
      <InteriorCta locale={locale} />
    </>
  );
}

export function ProcessPage({ locale }: PageProps) {
  const { process } = interiorCopy;
  const [active, setActive] = useState(0);
  const stage = steps[active];

  return (
    <>
      <PageIntro
        theme="process"
        label={process.label[locale]}
        title={process.heading[locale]}
        summary={process.summary[locale]}
      />
      <section className="wrap interior-section process-layout" aria-label={process.label[locale]}>
        <ol className="process-list" role="list">
          {steps.map((step, index) => (
            <li key={step.title.en}>
              <button
                type="button"
                aria-pressed={active === index}
                aria-controls={`active-process-stage mobile-process-stage-${index}`}
                onClick={() => setActive(index)}
              >
                <span className="process-list__number">{index + 1}</span>
                <span>{step.title[locale]}</span>
                <Plus size={17} aria-hidden="true" />
              </button>
              <div className="process-list__details" id={`mobile-process-stage-${index}`} hidden={active !== index}>
                <p>{step.description[locale]}</p>
              </div>
            </li>
          ))}
        </ol>
        <article className="process-stage" id="active-process-stage" aria-live="polite" aria-atomic="true">
          <span>{process.stage[locale]} <bdi>{active + 1} / {steps.length}</bdi></span>
          <h2>{stage.title[locale]}</h2>
          <p>{stage.description[locale]}</p>
        </article>
      </section>
      <InteriorCta locale={locale} />
    </>
  );
}

export function ContactPage({ locale }: PageProps) {
  const { contact } = interiorCopy;

  return (
    <>
      <PageIntro
        theme="contact"
        label={contact.label[locale]}
        title={contact.heading[locale]}
        summary={contact.summary[locale]}
      >
        <Link className="button button--primary" to={`/${locale}/quote`}>{contact.quote[locale]}</Link>
      </PageIntro>
      <section className="wrap interior-section" aria-label={contact.channels[locale]}>
        <div className="contact-grid">
          {company.email && (
            <a className="contact-card" href={`mailto:${company.email}`}>
              <Mail size={23} aria-hidden="true" />
              <h2>{contact.email[locale]}</h2>
              <span dir="ltr">{company.email}</span>
            </a>
          )}
          {company.phone && (
            <a className="contact-card" href={`tel:${company.phone.replace(/\s/g, '')}`}>
              <Phone size={23} aria-hidden="true" />
              <h2>{contact.phone[locale]}</h2>
              <span dir="ltr">{company.phone}</span>
            </a>
          )}
          {company.whatsapp && (
            <a className="contact-card" href={company.whatsapp}>
              <MessageCircle size={23} aria-hidden="true" />
              <h2>{contact.whatsapp[locale]}</h2>
              <span>{contact.chat[locale]}</span>
            </a>
          )}
          <div className="contact-card contact-card--location">
            <MapPin size={23} aria-hidden="true" />
            <h2>{contact.location[locale]}</h2>
            <span>{company.location[locale]}</span>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage({ locale }: PageProps) {
  const { missing, services: serviceCopy } = interiorCopy;

  return (
    <PageIntro
      theme="missing"
      label={missing.label[locale]}
      title={missing.heading[locale]}
      summary={missing.summary[locale]}
    >
      <div className="interior-missing-actions">
        <Link className="button button--primary" to={`/${locale}`}>{missing.home[locale]}</Link>
        <Link className="interior-text-link" to={`/${locale}/services`}>{serviceCopy.label[locale]}</Link>
      </div>
    </PageIntro>
  );
}
