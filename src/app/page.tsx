'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Brand } from '@/lib/config'
import './page.css'

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <h1 className="section-title-en">{Brand.NAME}</h1>
        <h2 className="section-title-th">{Brand.TAGLINE}</h2>

        <p className="hero-subtitle">
          Build modern, fast, and reliable web applications with a reusable
          Next.js boilerplate. Configure branding and ship to production in
          days—not weeks.
        </p>

        <div className="hero-actions">
          <Link href="/contact" className="btn-primary">
            Get Started
          </Link>
          <Link href="/services" className="btn-secondary">
            See Services
          </Link>
        </div>

        <div className="hero-image">
          <Image
            src="/brand/hero.png"
            alt={`${Brand.NAME} Hero`}
            fill
            priority
            sizes="(max-width: 1040px) 100vw, 1040px"
            className="hero-img"
          />
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <h3 className="features-title">Features for Fast Delivery</h3>
        <div className="features-grid">
          {[
            {
              title: 'Config-Driven Branding',
              detail:
                'Change brand name, colors, and assets via environment variables—no code rewrite.',
            },
            {
              title: 'Production-Ready Structure',
              detail:
                'Clean App Router setup, types, SEO defaults, and integration placeholders.',
            },
            {
              title: 'Bilingual Friendly',
              detail:
                'Thai/English typography ready (Prompt + Noto Sans Thai + Playfair for headings).',
            },
            {
              title: 'Netlify-Native',
              detail:
                'Set NEXT_PUBLIC_* on Netlify and deploy. No interactive scripts needed.',
            },
            {
              title: 'Composable Blocks',
              detail:
                'Add/replace page sections (Hero, Features, CTA) without touching core styles.',
            },
            {
              title: 'Scalable Patterns',
              detail:
                'Use generic naming and routes so every new client starts from the same base.',
            },
          ].map((f, i) => (
            <article key={i} className="feature-card">
              <h4>{f.title}</h4>
              <p>{f.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-box">
          <h3>Ready to build with {Brand.NAME}?</h3>
          <p>
            Start with a solid boilerplate, tweak the config, and launch to
            Netlify.
          </p>
          <div className="cta-actions">
            <Link href="/contact" className="btn-primary">
              Contact Us
            </Link>
            <Link href="/about" className="btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <strong>{Brand.NAME}</strong>
            <span>{Brand.TAGLINE}</span>
          </div>
          <div>
            <strong>Links</strong>
            <nav>
              <Link href="/">Home</Link>
              <Link href="/services">Services</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
          <div>
            <strong>Get in touch</strong>
            <p>
              Email: <a href="mailto:hello@example.com">hello@example.com</a>
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
