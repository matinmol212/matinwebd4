'use client'

import Image from 'next/image'
import { useActionState, useEffect, useState } from 'react'
import { submitProjectInquiry, type InquiryState } from './actions'

const initialInquiryState: InquiryState = {
  status: 'idle',
  message: '',
}

const services = [
  [
    '01',
    'Custom Website Design',
    'Original website experiences shaped around your business, audience, positioning, and goals—not an off-the-shelf template.',
  ],
  [
    '02',
    'Website Development',
    'Reliable, responsive development that turns approved ideas into polished, functional, and maintainable digital experiences.',
  ],
  [
    '03',
    'E-commerce Development',
    'Considered online stores that make products easier to discover, understand, and purchase across every device.',
  ],
  [
    '04',
    'Business & Corporate Websites',
    'Credible digital platforms that explain your capabilities clearly and help customers take the next step with confidence.',
  ],
  [
    '05',
    'Landing Page Design',
    'Focused, persuasive pages built around a specific campaign, audience, offer, and conversion goal.',
  ],
  [
    '06',
    'Logo Design',
    'Distinctive, practical logo systems created to give growing businesses a recognizable visual foundation.',
  ],
  [
    '07',
    'Brand Identity Design',
    'Connected color, typography, visual direction, and brand elements designed to create a consistent business presence.',
  ],
  [
    '08',
    'Website Redesign & Optimization',
    'Strategic improvements for websites with dated visuals, unclear structure, weak mobile usability, or performance problems.',
  ],
  [
    '09',
    'Responsive Mobile-First Design',
    'Interfaces planned for real mobile behavior first, then refined to remain clear and effective across larger screens.',
  ],
  [
    '10',
    'Maintenance & Technical Support',
    'Ongoing technical care and agreed support to help websites remain dependable, current, and useful after launch.',
  ],
]

const process = [
  [
    '01',
    'Understanding Your Business',
    'We learn what you do, who you serve, what makes the business different, and what the website must accomplish.',
  ],
  [
    '02',
    'Planning & Strategy',
    'We define the scope, content hierarchy, customer journey, required functionality, and practical direction for the project.',
  ],
  [
    '03',
    'Design & Creative Direction',
    'We create the visual language, page compositions, and responsive experience around your brand and audience.',
  ],
  [
    '04',
    'Development & Implementation',
    'The approved design becomes a functional website with careful responsive behavior and dependable interactions.',
  ],
  [
    '05',
    'Testing & Quality Assurance',
    'We review content, usability, responsiveness, functionality, and key details before the website is released.',
  ],
  [
    '06',
    'Launch & Support',
    'We prepare the final website for launch and remain available for the agreed support and warranty period.',
  ],
]

const strengths = [
  'Professional, modern design',
  'High-quality development',
  'Transparent, competitive pricing',
  'Mobile-first responsive experiences',
  'Solutions customized to every business',
  'Clear communication and reliable delivery',
  'One-year warranty on eligible projects',
  'Dedicated support and attention to detail',
]

const pricingOptions = [
  {
    number: '01',
    title: 'Landing Page',
    price: '₹8,000',
    description:
      'A focused digital experience for a campaign, launch, service, or clear conversion goal.',
    features: [
      'Focused page structure',
      'Responsive interface',
      'Contact or enquiry pathway',
      'Content-led sections',
    ],
  },
  {
    number: '02',
    title: 'Business Website',
    price: '₹15,000',
    description:
      'A credible, multi-page presence that clearly presents your business, services, and next steps.',
    features: [
      'Multi-page information structure',
      'Services and company content',
      'Responsive design system',
      'Clear customer journeys',
    ],
  },
  {
    number: '03',
    title: 'E-commerce Website',
    price: '₹25,000',
    description:
      'A considered online store shaped around your catalogue, customers, and operational requirements.',
    features: [
      'Product catalogue experience',
      'Cart and checkout flow',
      'Payment and shipping requirements',
      'Responsive shopping journey',
    ],
  },
  {
    number: '04',
    title: 'Custom Website',
    price: 'Custom quotation',
    description:
      'A tailored digital platform for distinctive experiences, workflows, integrations, or complex functionality.',
    features: [
      'Bespoke interface direction',
      'Custom functionality',
      'CMS or data workflows as required',
      'Third-party integrations as required',
    ],
  },
]

const pricingFaqs = [
  {
    question: 'Are these fixed package prices?',
    answer:
      'No. These are starting prices that provide an initial reference point. Every quotation is shaped around the required pages, design depth, functionality, integrations, content, and project complexity.',
  },
  {
    question: 'What does “starting from” mean?',
    answer:
      'It means the listed figure is the entry point for that type of project. After the requirements are understood, MatinWebD prepares a tailored quotation with the agreed scope and final price.',
  },
  {
    question: 'Can you prepare a quotation for a unique requirement?',
    answer:
      'Yes. Custom websites, unusual workflows, integrations, CMS requirements, and other specialized functionality are reviewed individually before a quotation is prepared.',
  },
  {
    question: 'Are domain and hosting costs included?',
    answer:
      'Domain, hosting, renewals, and third-party services depend on the selected setup. Any applicable costs and responsibilities are confirmed clearly in the project quotation.',
  },
  {
    question: 'How long will my website take?',
    answer:
      'Timing depends on scope, functionality, content readiness, and the feedback process. A realistic delivery plan is provided once the requirements have been reviewed.',
  },
  {
    question: 'What should I share to get an accurate quote?',
    answer:
      'Share what your business does, the website type and pages you need, your goals, required features, available content, useful references, and any preferred launch timing.',
  },
]

const portfolioProjects = [
  {
    number: '01',
    name: 'Elevoris',
    role: 'Corporate Website Design & Development',
    url: 'https://focus-round-84386590.figma.site',
    domain: 'focus-round-84386590.figma.site',
    desktop: '/elevoris-desktop.svg',
    mobile: '/elevoris-mobile.svg',
  },
  {
    number: '02',
    name: 'Waxing by Leah',
    role: 'Beauty Salon Website Design & Development',
    url: 'https://cause-goat-99768532.figma.site',
    domain: 'cause-goat-99768532.figma.site',
    desktop: '/waxing-by-leah-desktop.svg',
    mobile: '/waxing-by-leah-mobile.svg',
  },
  {
    number: '03',
    name: 'Apple Beauty Salon',
    role: 'Beauty Salon Website Design & Development',
    url: 'https://www.applebeautysalon.in/',
    domain: 'applebeautysalon.in',
    desktop: '/apple-beauty-desktop.svg',
    mobile: '/apple-beauty-mobile.svg',
  },
]

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="arrow-icon">
    <path d={diagonal ? 'M5 19 19 5M9 5h10v10' : 'M5 12h14M14 7l5 5-5 5'} />
  </svg>
)

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a className="logo" href="#top" aria-label="MatinWebD home">
      <Image src="/matinwebd-mark.svg" alt="" width={150} height={150} />
      {!compact && (
        <span className="logo-lockup">
          <strong>MatinWebD</strong>
          <small>Creative technology studio</small>
        </span>
      )}
    </a>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeService, setActiveService] = useState<number | null>(0)
  const [activePricingFaq, setActivePricingFaq] = useState<number | null>(0)
  const [inquiryState, inquiryAction, inquiryPending] = useActionState(
    submitProjectInquiry,
    initialInquiryState,
  )
  useEffect(() => {
    const root = document.documentElement
    const progress = document.querySelector<HTMLElement>('.scroll-progress')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const revealTargets = document.querySelectorAll<HTMLElement>(
      '.work-heading, .project-entry, .service-intro, .service-row, .manifesto-copy, .strength-grid > div, .pricing-hero-copy, .pricing-visual, .pricing-section-head, .price-card, .pricing-factor, .pricing-inclusion, .pricing-step, .pricing-faqs, .pricing-final > *, .warranty > *, .process-head, .timeline article, .about-art, .about-copy, .contact-top, .contact-direct, .contact form, .footer-top, .footer-word, .footer-bottom',
    )

    const updateProgress = () => {
      if (!progress) return
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      progress.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`
    }

    root.classList.add('motion-ready')
    revealTargets.forEach((element, index) => {
      element.classList.add('motion-reveal')
      element.style.setProperty('--reveal-order', String(index % 6))
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )

    if (reduceMotion) revealTargets.forEach((element) => element.classList.add('is-visible'))
    else revealTargets.forEach((element) => observer.observe(element))

    const projectEntries = document.querySelectorAll<HTMLElement>('.project-entry')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const handlePointerMove = (event: Event) => {
      const pointer = event as PointerEvent
      const card = pointer.currentTarget as HTMLElement
      const bounds = card.getBoundingClientRect()
      const x = (pointer.clientX - bounds.left) / bounds.width
      const y = (pointer.clientY - bounds.top) / bounds.height
      card.style.setProperty('--spot-x', `${x * 100}%`)
      card.style.setProperty('--spot-y', `${y * 100}%`)
      card.style.setProperty('--tilt-x', `${(x - 0.5) * 1.2}deg`)
      card.style.setProperty('--tilt-y', `${(0.5 - y) * 0.7}deg`)
    }
    const resetPointer = (event: Event) => {
      const card = event.currentTarget as HTMLElement
      card.style.setProperty('--tilt-x', '0deg')
      card.style.setProperty('--tilt-y', '0deg')
    }

    if (finePointer && !reduceMotion) {
      projectEntries.forEach((card) => {
        card.addEventListener('pointermove', handlePointerMove)
        card.addEventListener('pointerleave', resetPointer)
      })
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      observer.disconnect()
      root.classList.remove('motion-ready')
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
      projectEntries.forEach((card) => {
        card.removeEventListener('pointermove', handlePointerMove)
        card.removeEventListener('pointerleave', resetPointer)
      })
    }
  }, [])

  useEffect(() => {
    const close = () => setMenuOpen(false)
    const desktopQuery = window.matchMedia('(min-width: 721px)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) close()
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    desktopQuery.addEventListener('change', closeOnDesktop)
    window.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      desktopQuery.removeEventListener('change', closeOnDesktop)
      window.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main navigation">
          <Logo compact />
          <div
            className={`nav-links ${menuOpen ? 'is-open' : ''}`}
            onClick={(event) => {
              if ((event.target as HTMLElement).closest('a')) setMenuOpen(false)
            }}
          >
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a className="nav-cta" href="#contact">
              Start a project <Arrow diagonal />
            </a>
          </div>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <b>{menuOpen ? 'Close' : 'Menu'}</b>
            <span />
            <span />
          </button>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero section-pad" aria-labelledby="hero-title">
          <div className="hero-kicker reveal">
            <span>Independent creative technology studio</span>
            <span>
              <i /> Available worldwide
            </span>
          </div>
          <div className="hero-grid">
            <div>
              <h1 id="hero-title">
                <span>We don’t just</span>
                <span className="outline-row">
                  build web<span className="accent-dot">.</span>
                </span>
                <span>
                  We build <em>impact.</em>
                </span>
              </h1>
              <div className="hero-bottom">
                <p>
                  MatinWebD designs and develops distinct digital experiences for businesses ready
                  to be remembered.
                </p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#contact">
                    Start your project <Arrow diagonal />
                  </a>
                  <a className="text-link" href="#services">
                    Explore our services <Arrow />
                  </a>
                </div>
              </div>
            </div>

            <div className="signal" aria-hidden="true">
              <div className="signal-orbit orbit-one" />
              <div className="signal-orbit orbit-two" />
              <div className="signal-mark">
                <Image src="/matinwebd-mark.svg" alt="" width={150} height={150} />
              </div>
              <span className="signal-label label-one">DESIGN</span>
              <span className="signal-label label-two">DEVELOP</span>
              <span className="signal-label label-three">DELIVER</span>
            </div>
          </div>
          <div className="scroll-note">
            <span /> Scroll to explore
          </div>
        </section>

        <div className="capability-strip" aria-label="Core capabilities">
          <span>Strategy</span>
          <i />
          <span>Art direction</span>
          <i />
          <span>UI/UX design</span>
          <i />
          <span>Creative development</span>
          <i />
          <span>Launch support</span>
        </div>

        <section id="work" className="work section-pad">
          <div className="work-heading">
            <p className="eyebrow">Selected work</p>
            <h2>
              Proof in the <i>work.</i>
            </h2>
            <p>A selection of digital experiences designed and developed by MatinWebD.</p>
          </div>
          {portfolioProjects.map((project) => (
            <article className="elevoris-feature project-entry" key={project.number}>
              <div className="elevoris-glow" aria-hidden="true" />
              <div className="elevoris-grid" aria-hidden="true" />
              <div className="elevoris-copy">
                <p className="elevoris-kicker">
                  <span /> Portfolio project {project.number}
                </p>
                <h3>{project.name}</h3>
                <p className="elevoris-role">{project.role}</p>
                <p className="elevoris-description">
                  A digital experience designed and developed by MatinWebD.
                </p>
                <a className="elevoris-button" href={project.url} target="_blank" rel="noreferrer">
                  View live project <Arrow diagonal />
                </a>
              </div>

              <div className="device-stage">
                <div className="desktop-device">
                  <div className="browser-bar">
                    <div>
                      <i />
                      <i />
                      <i />
                    </div>
                    <span>{project.domain}</span>
                  </div>
                  <div className="desktop-screen">
                    <Image
                      src={project.desktop}
                      alt={`${project.name} website desktop homepage`}
                      width={1600}
                      height={1000}
                      loading="lazy"
                    />
                  </div>
                  <div className="monitor-neck" />
                  <div className="monitor-base" />
                </div>
                <div className="mobile-device">
                  <div className="mobile-speaker" />
                  <Image
                    src={project.mobile}
                    alt={`${project.name} website on mobile`}
                    width={430}
                    height={900}
                    loading="lazy"
                  />
                  <div className="mobile-home" />
                </div>
              </div>
            </article>
          ))}
        </section>

        <section id="services" className="services section-pad">
          <div className="service-intro">
            <p className="eyebrow">What we do</p>
            <h2>
              One studio.
              <br />
              <i>Every layer.</i>
            </h2>
            <p className="service-intro-description">
              From the first strategic thought to the final responsive detail, we bring design and
              technology into one focused process.
            </p>
            <div className="service-orbit" aria-hidden="true">
              <i />
              <i />
              <span>
                10 disciplines
                <br />
                one connected process
              </span>
            </div>
            <div className="service-intro-meta">
              <span>Design</span>
              <b />
              <span>Develop</span>
              <b />
              <span>Support</span>
            </div>
            <p className="service-hint">Tap a service to explore</p>
          </div>
          <div className="service-list">
            {services.map(([number, title, description], index) => (
              <button
                className={`service-row ${activeService === index ? 'is-expanded' : ''}`}
                key={number}
                type="button"
                aria-expanded={activeService === index}
                onClick={() => setActiveService((current) => (current === index ? null : index))}
              >
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="service-plus">+</div>
              </button>
            ))}
            <a className="service-cta text-link" href="#contact">
              Let’s build something great <Arrow />
            </a>
          </div>
        </section>

        <section className="manifesto section-pad">
          <p className="eyebrow">Why MatinWebD</p>
          <p className="manifesto-copy">
            We don’t just build <span>websites.</span> We build digital experiences that help
            businesses <i>grow.</i>
          </p>
          <div className="strength-grid">
            {strengths.map((item, index) => (
              <div key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="pricing" aria-labelledby="pricing-title">
          <div className="pricing-hero pricing-block">
            <div className="pricing-hero-copy">
              <p className="eyebrow">Transparent investment</p>
              <h2 id="pricing-title">
                Professional Websites.
                <br />
                <i>Transparent Pricing.</i>
              </h2>
              <p className="pricing-hero-intro">
                Thoughtfully designed digital experiences, tailored to your business and goals.
              </p>
              <div className="pricing-hero-price">
                <span>Starting from</span>
                <strong>
                  <sup>₹</sup>8,000
                </strong>
              </div>
              <div className="pricing-actions">
                <a className="button button-primary" href="#contact">
                  Start a Project <Arrow diagonal />
                </a>
                <a className="text-link" href="#services">
                  Explore Services <Arrow />
                </a>
              </div>
            </div>

            <div className="pricing-visual" aria-hidden="true">
              <div className="pricing-orbit orbit-large" />
              <div className="pricing-orbit orbit-small" />
              <div className="ui-preview preview-main">
                <div className="ui-preview-bar">
                  <i />
                  <i />
                  <i />
                  <span>matinwebd.com</span>
                </div>
                <div className="ui-preview-body">
                  <span className="ui-label">Interface / 01</span>
                  <strong>
                    Design that
                    <br />
                    <em>moves business.</em>
                  </strong>
                  <div className="ui-lines">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
              <div className="ui-preview preview-mobile">
                <span />
                <b>MWD</b>
                <i />
                <i />
                <i />
              </div>
              <div className="ui-preview preview-note">
                <small>Responsive</small>
                <strong>
                  Every screen.
                  <br />
                  Every detail.
                </strong>
                <span>↗</span>
              </div>
              <div className="pricing-visual-tag">Design / Develop / Deliver</div>
            </div>
          </div>

          <div className="pricing-packages pricing-block">
            <div className="pricing-section-head">
              <div>
                <p className="eyebrow">Starting points</p>
                <h3>
                  Choose a direction.
                  <br />
                  <i>We’ll shape the scope.</i>
                </h3>
              </div>
              <p>
                These starting prices are reference points, not fixed packages. Final pricing
                depends on project requirements, functionality, complexity, content, and
                customization.
              </p>
            </div>

            <div className="price-card-grid">
              {pricingOptions.map((option, index) => (
                <article
                  className={`price-card ${index === 1 ? 'is-accent' : ''}`}
                  key={option.title}
                >
                  <div className="price-card-top">
                    <span>{option.number}</span>
                    <small>{index === 3 ? 'Tailored scope' : 'Starting from'}</small>
                  </div>
                  <h4>{option.title}</h4>
                  <div className="price-card-value">{option.price}</div>
                  <p>{option.description}</p>
                  <div className="price-card-features">
                    <span>Typical scope can include</span>
                    <ul>
                      {option.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  <a className="price-card-cta" href="#contact">
                    Discuss Your Project <Arrow diagonal />
                  </a>
                </article>
              ))}
            </div>
          </div>

          <div className="pricing-factors pricing-block">
            <div className="pricing-section-head compact">
              <div>
                <p className="eyebrow">Scope, not guesswork</p>
                <h3>
                  What affects
                  <br />
                  <i>the price?</i>
                </h3>
              </div>
              <p>
                A useful quotation begins with the real shape of the project. These are the key
                variables considered before a final price is confirmed.
              </p>
            </div>
            <div className="pricing-factor-grid">
              {[
                [
                  '01',
                  'Size & structure',
                  'The number, type, and depth of pages or content areas required.',
                ],
                [
                  '02',
                  'Design depth',
                  'The level of art direction, custom interface work, and responsive detail.',
                ],
                [
                  '03',
                  'Functionality',
                  'Forms, bookings, payments, accounts, search, or other customer actions.',
                ],
                [
                  '04',
                  'Content systems',
                  'CMS needs, product catalogues, data structures, and editing workflows.',
                ],
                [
                  '05',
                  'Integrations',
                  'Connections with third-party services, platforms, or existing systems.',
                ],
                [
                  '06',
                  'Project readiness',
                  'Content availability, feedback cycles, timing, and delivery requirements.',
                ],
              ].map(([number, title, description]) => (
                <article className="pricing-factor" key={number}>
                  <div className="factor-icon">
                    <span>{number}</span>
                    <i />
                  </div>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="pricing-inclusions pricing-block">
            <div className="pricing-section-head">
              <div>
                <p className="eyebrow">A considered engagement</p>
                <h3>
                  What’s included in
                  <br />
                  <i>our process?</i>
                </h3>
              </div>
              <p>
                Every engagement is shaped around the agreed scope, with a clear path from early
                decisions to a tested, launch-ready experience.
              </p>
            </div>
            <div className="pricing-inclusion-grid">
              {[
                [
                  'Clarity before work',
                  'Requirements, priorities, and project direction are defined before design and development move forward.',
                ],
                [
                  'Responsive thinking',
                  'Layouts and interactions are considered across mobile, tablet, and desktop—not adapted as an afterthought.',
                ],
                [
                  'Connected craft',
                  'Design and development are treated as one system so visual and technical decisions support each other.',
                ],
                [
                  'Collaborative review',
                  'Feedback is gathered at agreed stages to keep decisions focused and the project aligned.',
                ],
                [
                  'Quality review',
                  'The agreed experience is reviewed for content, usability, responsiveness, and functionality before launch.',
                ],
                [
                  'Launch coordination',
                  'Final launch steps and applicable post-launch support are confirmed for the specific project.',
                ],
              ].map(([title, description], index) => (
                <article className="pricing-inclusion" key={title}>
                  <span>0{index + 1}</span>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="pricing-development pricing-block">
            <div className="pricing-section-head compact">
              <div>
                <p className="eyebrow">From brief to launch</p>
                <h3>
                  Our development
                  <br />
                  <i>process.</i>
                </h3>
              </div>
              <p>
                A structured sequence keeps the work understandable, collaborative, and connected to
                the business goal.
              </p>
            </div>
            <div className="pricing-steps">
              {[
                ['01', 'Understand', 'Business, audience, goals, and requirements.'],
                ['02', 'Plan', 'Scope, content hierarchy, customer journey, and functionality.'],
                ['03', 'Design', 'Creative direction, interface system, and responsive layouts.'],
                ['04', 'Develop', 'Functional implementation of the approved experience.'],
                ['05', 'Test', 'Quality review across content, devices, and interactions.'],
                ['06', 'Launch', 'Release preparation and agreed post-launch support.'],
              ].map(([number, title, description]) => (
                <article className="pricing-step" key={number}>
                  <div>
                    <span>{number}</span>
                    <i />
                  </div>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="pricing-faq pricing-block">
            <div className="pricing-section-head compact">
              <div>
                <p className="eyebrow">Before we begin</p>
                <h3>
                  Frequently asked
                  <br />
                  <i>questions.</i>
                </h3>
              </div>
              <p>
                Clear answers to the practical questions that often come before a website project.
              </p>
            </div>
            <div className="pricing-faqs">
              {pricingFaqs.map((faq, index) => {
                const isOpen = activePricingFaq === index
                return (
                  <div className={`pricing-faq-item ${isOpen ? 'is-open' : ''}`} key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`pricing-faq-${index}`}
                      onClick={() =>
                        setActivePricingFaq((current) => (current === index ? null : index))
                      }
                    >
                      <span>0{index + 1}</span>
                      <strong>{faq.question}</strong>
                      <i aria-hidden="true">+</i>
                    </button>
                    <div
                      id={`pricing-faq-${index}`}
                      className="pricing-faq-answer"
                      aria-hidden={!isOpen}
                    >
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="pricing-final pricing-block">
            <p className="eyebrow">A website shaped around your business</p>
            <h3>
              Ready to turn your idea
              <br />
              into something <i>remarkable?</i>
            </h3>
            <p>
              Share what you’re building and we’ll prepare a considered quotation around the
              requirements that matter.
            </p>
            <a className="button button-light" href="#contact">
              Start a Project <Arrow diagonal />
            </a>
          </div>
        </section>

        <section className="warranty section-pad">
          <div className="warranty-seal">
            <span>01</span>
            <small>YEAR</small>
          </div>
          <div>
            <p className="eyebrow">Built with care. Backed with care.</p>
            <h2>
              1-Year Website
              <br />
              <i>Warranty.</i>
            </h2>
          </div>
          <p>
            Eligible website projects include a one-year warranty, providing added confidence after
            launch. The applicable warranty terms are confirmed clearly as part of the project
            agreement.
          </p>
        </section>

        <section id="process" className="process section-pad">
          <div className="process-head">
            <p className="eyebrow">How we work</p>
            <h2>
              A clear path from
              <br />
              first thought to <i>launch.</i>
            </h2>
          </div>
          <div className="timeline">
            {process.map(([number, title, description]) => (
              <article key={number}>
                <div className="timeline-marker">
                  <span>{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about section-pad">
          <div className="about-art" aria-hidden="true">
            <span className="big-m">M</span>
            <div className="about-ring" />
            <Image src="/matinwebd-mark.svg" alt="" width={150} height={150} />
          </div>
          <div className="about-copy">
            <p className="eyebrow">The studio</p>
            <h2>
              Independent thinking.
              <br />
              Complete digital <i>craft.</i>
            </h2>
            <p>
              MatinWebD is an independent creative technology company specializing in website
              design, web development, and thoughtful digital solutions for businesses.
            </p>
            <p>
              We help companies build a stronger online presence through modern design, reliable
              development, and digital experiences that make their value easier to understand. Every
              project is approached around the business itself—its audience, challenges, goals, and
              future direction.
            </p>
            <p>
              Design and development are handled as one connected process. That means visual
              decisions support usability, technical decisions support performance, and every detail
              contributes to a clearer, more credible brand experience.
            </p>
            <div className="about-principles">
              <span>
                <small>01</small> Business-focused thinking
              </span>
              <span>
                <small>02</small> Design and technology together
              </span>
              <span>
                <small>03</small> Clear, collaborative delivery
              </span>
            </div>
            <a className="text-link" href="#contact">
              Let’s build something great <Arrow />
            </a>
          </div>
        </section>

        <section id="contact" className="contact section-pad">
          <div className="contact-top">
            <p className="eyebrow">Start a conversation</p>
            <h2>
              Have an idea?
              <br />
              Let’s build something <i>remarkable.</i>
            </h2>
          </div>
          <div className="contact-grid">
            <div className="contact-direct">
              <p>
                Tell us what you’re building, where you are now, and where you want to go. We’ll
                take it from there.
              </p>
              <a href="https://api.whatsapp.com/send?phone=917387004329&amp;text=Hello%20MatinWebD%2C%20I%27d%20like%20to%20discuss%20a%20website%20project.">
                <span>WhatsApp</span>
                <strong>+91 7387004329</strong>
                <Arrow diagonal />
              </a>
              <a href="tel:+917387004329">
                <span>Call</span>
                <strong>+91 7387004329</strong>
                <Arrow diagonal />
              </a>
              <a href="mailto:info@matinwebd.com?subject=Website%20Project%20Inquiry%20%E2%80%93%20MatinWebD">
                <span>Email</span>
                <strong>info@matinwebd.com</strong>
                <Arrow diagonal />
              </a>
              <div className="availability">
                <i /> Currently accepting project enquiries
              </div>
            </div>

            <form action={inquiryAction}>
              <div className="field-row">
                <label>
                  Name
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    maxLength={120}
                    required
                  />
                </label>
                <label>
                  Email
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    maxLength={254}
                    required
                  />
                </label>
              </div>
              <label>
                Phone / WhatsApp
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Country code + phone number"
                  maxLength={40}
                  required
                />
              </label>
              <label>
                Your Budget
                <input
                  name="budget"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="Enter your estimated budget (INR)"
                  maxLength={80}
                  required
                />
              </label>
              <label>
                What can we help with?
                <select name="project" defaultValue="" required>
                  <option value="" disabled>
                    Select a project type
                  </option>
                  <option>New website</option>
                  <option>Website redesign</option>
                  <option>E-commerce website</option>
                  <option>Landing page</option>
                  <option>UI/UX design</option>
                  <option>Other enquiry</option>
                </select>
              </label>
              <label>
                Tell us about the project
                <textarea
                  name="message"
                  placeholder="A little context, your goals, and any requirements..."
                  rows={4}
                  maxLength={5000}
                  required
                />
              </label>
              <div className="form-honeypot" aria-hidden="true">
                <label>
                  Website
                  <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <button className="button button-primary" type="submit" disabled={inquiryPending}>
                {inquiryPending ? 'Sending enquiry…' : 'Send enquiry'} <Arrow diagonal />
              </button>
              {inquiryState.message && (
                <p
                  className={`form-note ${inquiryState.status === 'error' ? 'is-error' : ''}`}
                  role={inquiryState.status === 'error' ? 'alert' : 'status'}
                >
                  {inquiryState.message}
                  {inquiryState.status === 'success' && inquiryState.whatsappUrl && (
                    <>
                      {' '}
                      <a href={inquiryState.whatsappUrl}>Continue in WhatsApp</a>.
                    </>
                  )}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <div>
            <Logo />
            <p>Distinct websites for businesses that care how they show up.</p>
          </div>
          <div>
            <span>Navigate</span>
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#about">About</a>
          </div>
          <div>
            <span>Services</span>
            <a href="#services">Web design</a>
            <a href="#services">Development</a>
            <a href="#services">UI/UX</a>
            <a href="#services">Redesign</a>
          </div>
          <div>
            <span>Contact</span>
            <a href="mailto:info@matinwebd.com?subject=Website%20Project%20Inquiry%20%E2%80%93%20MatinWebD">
              Email us
            </a>
            <a href="tel:+917387004329">Call us</a>
            <a href="https://api.whatsapp.com/send?phone=917387004329&amp;text=Hello%20MatinWebD%2C%20I%27d%20like%20to%20discuss%20a%20website%20project.">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="footer-word">MATINWEBD</div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MatinWebD. All rights reserved.</p>
          <span>Working worldwide</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <nav className="mobile-action-dock" aria-label="Quick contact actions">
        <a href="tel:+917387004329">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-4-2-2 2c-3.7-1.6-6.4-4.3-8-8l2-2-2-4Z" />
          </svg>
          <span>Call</span>
        </a>
        <a href="https://api.whatsapp.com/send?phone=917387004329&amp;text=Hello%20MatinWebD%2C%20I%27d%20like%20to%20discuss%20a%20website%20project.">
          <svg className="whatsapp-symbol" aria-hidden="true" viewBox="0 0 24 24">
            <path
              className="whatsapp-fill"
              d="M12 2.2a9.5 9.5 0 0 0-8.1 14.5L2.6 21.4l4.8-1.3A9.5 9.5 0 1 0 12 2.2Z"
            />
            <path
              className="whatsapp-phone"
              d="M8.2 7.1c.2-.3.4-.4.7-.4h.5c.2 0 .4.1.5.4l.9 2.1c.1.3.1.5-.1.7l-.7.9c.8 1.5 1.8 2.5 3.4 3.3l.8-.9c.2-.2.5-.3.7-.1l2.1 1c.3.1.4.3.4.6 0 .7-.4 1.5-1 1.9-.6.4-1.3.6-2 .4-3.8-.9-6.7-3.8-7.5-7.6-.2-.8.1-1.7.5-2.3Z"
            />
          </svg>
          <span>WhatsApp</span>
        </a>
        <a className="dock-primary" href="#contact">
          <span>Start a project</span>
          <Arrow diagonal />
        </a>
      </nav>
    </div>
  )
}
