import type { PointerEvent } from 'react'
import { Aperture, Code2, Layers3, MousePointer2, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router'
import { projects, services, steps, type Locale } from './content'
import { siteCopy } from './siteCopy'

const homeServices = [
  { slug: 'web-development', icon: Code2 },
  { slug: 'ecommerce', icon: ShoppingBag },
  { slug: 'brand-identity', icon: Layers3 },
  { slug: 'digital-marketing', icon: Aperture },
]

function moveArtwork(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const frame = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - frame.left) / frame.width - 0.5
  const y = (event.clientY - frame.top) / frame.height - 0.5
  event.currentTarget.style.setProperty('--art-x', `${x * 10}px`)
  event.currentTarget.style.setProperty('--art-y', `${y * 10}px`)
}

function resetArtwork(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty('--art-x')
  event.currentTarget.style.removeProperty('--art-y')
}

export function Home({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale]
  const prefix = `/${locale}`

  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero__eyebrow eyebrow"><span className="signal" aria-hidden="true" />{copy.studio}</div>
        <div className="hero__layout">
          <h1 id="hero-title" className="hero__title">
            <span>{copy.title[0]}</span>
            <span>{copy.title[1]}</span>
          </h1>
          <div className="hero__side">
            <p>{copy.intro}</p>
            <div className="hero__actions">
              <Link className="button button--primary" to={`${prefix}/work`}>{copy.seeWork}</Link>
              <Link className="button button--outline" to={`${prefix}/quote`}>{copy.start}</Link>
            </div>
          </div>
        </div>
        <div className="hero__art" onPointerMove={moveArtwork} onPointerLeave={resetArtwork}>
          <img
            src="/assets/hero.webp"
            srcSet="/assets/hero-small.webp 840w, /assets/hero.webp 1680w"
            sizes="(max-width: 700px) 100vw, (max-width: 1500px) 94vw, 1400px"
            alt=""
            width="1680"
            height="736"
            fetchPriority="high"
          />
          <span className="hero__corner hero__corner--top" aria-hidden="true" />
          <span className="hero__corner hero__corner--bottom" aria-hidden="true" />
        </div>
      </section>

      <section className="wrap home-about section-space" aria-labelledby="home-about-title">
        <p className="eyebrow home-kicker">{copy.about}</p>
        <div>
          <h2 id="home-about-title" className="display-heading">{copy.aboutTitle}</h2>
          <p className="home-about__text">{copy.aboutText}</p>
          <Link className="text-link" to={`${prefix}/about`}>{copy.aboutLink}</Link>
        </div>
      </section>

      <section className="home-services section-space" aria-labelledby="home-services-title">
        <div className="wrap">
          <div className="home-section-heading">
            <div>
              <p className="eyebrow home-kicker">{copy.services}</p>
              <h2 id="home-services-title" className="display-heading">{copy.servicesTitle}</h2>
            </div>
            <Link className="button button--outline" to={`${prefix}/services`}>{copy.servicesLink}</Link>
          </div>
          <div className="home-services__grid">
            {homeServices.map(({ slug, icon: Icon }) => {
              const service = services.find((item) => item.slug === slug)
              if (!service) return null
              return (
                <Link key={slug} className="home-service" to={`${prefix}/services/${slug}`}>
                  <Icon aria-hidden="true" size={30} strokeWidth={1.65} />
                  <div>
                    <h3>{service.title[locale]}</h3>
                    <p>{service.summary[locale]}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="home-work section-space" aria-labelledby="home-work-title">
          <div className="wrap">
            <div className="home-section-heading">
              <div>
                <p className="eyebrow home-kicker">{copy.work}</p>
                <h2 id="home-work-title" className="display-heading">{copy.workTitle}</h2>
              </div>
              <Link className="button button--outline" to={`${prefix}/work`}>{copy.workLink}</Link>
            </div>
            <div className="home-work__grid">
              {projects.slice(0, 3).map((project) => (
                <Link className="home-project" to={`${prefix}/work/${project.slug}`} key={project.slug}>
                  {project.image && <img className="home-project__image" src={project.image} alt={project.imageAlt?.[locale] ?? ''} width="900" height="640" loading="lazy" />}
                  <div className="home-project__caption">
                    <p className="eyebrow">{project.category[locale]}</p>
                    <h3>{project.title[locale]}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="wrap home-process section-space" aria-labelledby="home-process-title">
        <div>
          <p className="eyebrow home-kicker">{copy.method}</p>
          <h2 id="home-process-title" className="display-heading">{copy.processTitle}</h2>
          <Link className="text-link" to={`${prefix}/process`}>{copy.processLink}</Link>
        </div>
        <ol className="home-process__steps">
          {steps.map((step, index) => (
            <li key={step.title.en}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {step.title[locale]}
            </li>
          ))}
        </ol>
      </section>
      <section className="home-call" aria-labelledby="home-call-title">
        <div className="wrap home-call__inner">
          <div>
            <h2 id="home-call-title" className="display-heading">{copy.callTitle}</h2>
            <p>{copy.callText}</p>
          </div>
          <Link className="button button--dark" to={`${prefix}/quote`}>{copy.start}</Link>
          <MousePointer2 className="home-call__mark" aria-hidden="true" strokeWidth={0.7} />
        </div>
      </section>
    </>
  )
}
