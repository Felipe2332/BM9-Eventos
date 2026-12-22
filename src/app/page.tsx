import Image from 'next/image'
import type { CSSProperties } from 'react'
import { ArrowIcon } from '@/components/ArrowIcon'
import { Brand } from '@/components/Brand'
import { ChannelLink } from '@/components/ChannelLink'
import { Header } from '@/components/Header'
import { Portfolio } from '@/components/Portfolio'
import { ServicesRail } from '@/components/ServicesRail'
import { PartnerStrip } from '@/components/PartnerStrip'
import { brand, channels, hero, history, navLinks, partners, closing, type Visual } from '@/content/site'

function Photo({ visual, sizes, priority = false, loading }: {
  visual: Visual
  sizes: string
  priority?: boolean
  loading?: 'eager' | 'lazy'
}) {
  return <Image src={visual.src} alt={visual.alt} fill sizes={sizes} className="section-photo"
    preload={priority} loading={priority ? undefined : loading}
    style={{
      '--photo-position': visual.position,
      '--photo-mobile-position': visual.mobilePosition,
    } as CSSProperties} />
}

function Hero() {
  const scenes = [
    { name: 'Bastidores', photo: hero.backstage },
    { name: 'Palco', photo: hero.stage },
    { name: 'Espetáculo', photo: hero.photo },
  ]

  return (
    <section id="inicio" className="opening" aria-labelledby="hero-title">
      <div className="hero">
        <div className="hero-scenes" aria-hidden="true">
          {scenes.map((scene, index) => (
            <div className="hero-frame" key={scene.name}>
              <Photo visual={scene.photo} sizes="100vw" priority={index === 0} loading="eager" />
            </div>
          ))}
        </div>
        <div className="hero-shade" />
        <div className="shell hero-inner">
          <p className="eyebrow"><i aria-hidden="true" /> Produção de eventos · {hero.location}</p>
          <h1 id="hero-title">Todo espetáculo <span>começa muito antes </span><em>das luzes se acenderem.</em></h1>
          <p className="hero-subtitle">Produção de eventos desde 2003.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#portfolio">Explorar portfólio <ArrowIcon /></a>
            <a className="button button-ghost" href="#contato">Entrar em contato</a>
          </div>
        </div>
        <div className="shell hero-footer">
          <a href="#sobre" className="hero-scroll"><ArrowIcon direction="down" /> Da ideia à cena</a>
          {scenes.some((scene) => scene.photo.illustrative) && <span className="hero-credit">Imagens ilustrativas</span>}
          <div className="hero-cues" aria-hidden="true">
            {scenes.map((scene) => <span key={scene.name}>{scene.name}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="sobre" className="about" aria-labelledby="about-title">
      <div className="shell about-grid">
        <div className="about-copy">
          <p className="eyebrow"><i aria-hidden="true" /> A BM9</p>
          <h2 id="about-title"><span>A história começou em</span><strong>{history.year}</strong></h2>
          <p className="about-description">{history.body}</p>
        </div>
        <div className="about-photos">
          {history.photos.map((photo, index) => (
            <figure className="about-photo" key={photo.src}>
              <div className="about-image"><Photo visual={photo} sizes="(max-width: 800px) 82vw, 41vw" /></div>
              <figcaption><span>{index === 0 ? 'As origens' : 'Em cena'}</span>{photo.illustrative && <small>Imagem ilustrativa</small>}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Partners() {
  return (
    <section className="partners" aria-labelledby="partners-title">
      <div className="shell">
        <h2 id="partners-title">Clientes e parceiros</h2>
        {!partners.length && <p>Logotipos em confirmação.</p>}
        <PartnerStrip>
          {[false, true].map((duplicate) => (
            <ul className="partner-set" key={String(duplicate)} aria-hidden={duplicate || !partners.length || undefined}>
              {partners.length ? partners.map((partner) => (
                <li key={partner.name}><Image src={partner.logo} alt={partner.name} width={144} height={64} /></li>
              )) : Array.from({ length: 6 }, (_, index) => <li className="partner-placeholder" key={index} />)}
            </ul>
          ))}
        </PartnerStrip>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contato" className="contact" aria-labelledby="contact-title">
      <div className="contact-photo"><Photo visual={closing} sizes="100vw" /></div>
      <div className="shell contact-grid">
        <div>
          <p className="eyebrow"><i aria-hidden="true" /> Contato</p>
          <h2 id="contact-title">O próximo grande evento pode ser o seu.</h2>
        </div>
        <div className="contact-actions">
          <ChannelLink channel={channels.whatsapp} className="button button-contact" icon={<ArrowIcon />} />
          <div className="contact-socials">
            <ChannelLink channel={channels.instagram} />
            <ChannelLink channel={channels.facebook} />
          </div>
          {Object.values(channels).some((channel) => !channel.href) && <small>Canais oficiais em atualização.</small>}
        </div>
      </div>
      {closing.illustrative && <small className="contact-credit">Imagem ilustrativa</small>}
    </section>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand"><Brand /><p>Produção de eventos em São Paulo.</p></div>
          <nav aria-label="Navegação do rodapé" className="footer-links">
            {navLinks.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <div className="footer-links footer-channels" aria-label="Canais de contato">
            <ChannelLink channel={channels.whatsapp} /><ChannelLink channel={channels.instagram} /><ChannelLink channel={channels.facebook} />
          </div>
        </div>
        <div className="footer-end">
          <p>© {year} {brand.name}. Todos os direitos reservados.</p>
          <a href="https://www.nokt.dev/">Desenvolvimento <strong>Nokt</strong></a>
        </div>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero /><About /><ServicesRail /><Portfolio /><Partners /><Contact />
      </main>
      <Footer />
    </>
  )
}
