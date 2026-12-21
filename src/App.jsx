import { useEffect, useRef, useState } from 'react'
import { agencia, passeios, galeria } from './data/agencia.js'

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal') || []
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}
const wa = t => 'https://wa.me/5598991118716?text=' + encodeURIComponent(t)

export default function App() {
  const ref = useReveal()
  const [menu, setMenu] = useState(false)
  const [foto, setFoto] = useState(null)
  const [form, setForm] = useState({ nome: '', data: '', pessoas: '2', passeio: 'Lagoa Azul' })
  const enviar = () => window.open(wa(`Olá, Lins Eco Lençóis! Sou ${form.nome || '—'}. Quero reservar: ${form.passeio}, data ${form.data || 'a definir'}, ${form.pessoas} pessoa(s).`), '_blank')
  return (
    <div ref={ref}>
      <header className="topo">
        <a className="marca" href="#inicio"><img src="/images/logo-lins-header.webp" alt="Lins Eco Lençóis" /></a>
        <nav className={menu ? 'aberto' : ''}>
          <a href="#passeios" onClick={() => setMenu(false)}>Passeios</a>
          <a href="#transfers" onClick={() => setMenu(false)}>Transfers</a>
          <a href="#pousada" onClick={() => setMenu(false)}>Pousada Lins</a>
          <a href="#galeria" onClick={() => setMenu(false)}>Galeria</a>
          <a className="btn btn-mini" href={agencia.whatsapp} target="_blank" rel="noreferrer">Reservar</a>
        </nav>
        <button className="burger" aria-label="Menu" onClick={() => setMenu(!menu)}><span /><span /><span /></button>
      </header>

      <section className="hero" id="inicio">
        <img className="hero-bg" src="/images/lencois.webp" alt="Dunas e lagoas dos Lençóis Maranhenses" />
        <div className="hero-veu" />
        <div className="hero-conteudo">
          <p className="kicker">Barreirinhas · Lençóis Maranhenses</p>
          <h1>Passeios e transfers para viver os <em>Lençóis</em></h1>
          <p className="hero-texto">Lagoas cristalinas, Rio Preguiças, Atins, UTV e pôr do sol nas dunas — com quem recebe você em Barreirinhas há 32 anos. Você sonha a viagem, a gente cuida de cada detalhe.</p>
          <div className="hero-botoes">
            <a className="btn" href={agencia.whatsapp} target="_blank" rel="noreferrer">Reservar pelo WhatsApp</a>
            <a className="btn btn-claro" href="#passeios">Ver passeios</a>
          </div>
        </div>
        <div className="hero-logo-placa">
          <img src="/images/logo-lins-eco-lencois.webp" alt="Lins Eco Lençóis — Passeios, Transfers e Experiências" />
        </div>
      </section>

      <section className="faixa">
        <div><strong>32 anos</strong><span>de tradição Lins</span></div>
        <div><strong>Lagoas</strong><span>Azul e Bonita</span></div>
        <div><strong>Rio Preguiças</strong><span>Vassouras a Caburé</span></div>
        <div><strong>Transfers</strong><span>chegue sem preocupação</span></div>
      </section>

      <section className="secao" id="passeios">
        <p className="kicker escuro centro">Nossos passeios</p>
        <h2 className="centro">Escolha sua próxima aventura</h2>
        <div className="passeios-grade">
          {passeios.map(p => (
            <article className="passeio-card reveal" key={p.titulo}>
              <img src={p.img} alt={p.alt} loading="lazy" />
              <div><h3>{p.titulo}</h3><p>{p.texto}</p>
              <a className="btn btn-card" href={wa(`Olá, Lins Eco Lençóis! Quero informações sobre o passeio: ${p.titulo}.`)} target="_blank" rel="noreferrer">Consultar no WhatsApp <span aria-hidden="true">→</span></a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="secao fundo-azul" id="transfers">
        <div className="grade-2">
          <div className="reveal">
            <p className="kicker">Transfers & roteiros</p>
            <h2>Sem se preocupar com nada</h2>
            <p>Transfers e roteiros montados para o seu ritmo em Barreirinhas e região: você só precisa aproveitar o paraíso, a gente cuida da logística.</p>
            <ul className="lista">
              <li>Transfers em Barreirinhas e região</li>
              <li>Roteiros combinando lagoas, rio e Atins</li>
              <li>Reserva simples e direta pelo WhatsApp</li>
            </ul>
            <a className="btn btn-claro" href={wa('Olá, Lins Eco Lençóis! Quero informações sobre transfers e roteiros.')} target="_blank" rel="noreferrer">Pedir orçamento</a>
          </div>
          <figure className="foto reveal"><img src="/images/passeio-dunas-lagoas-aereo.webp" alt="Dunas e lagoas dos Lençóis vistas de cima" /></figure>
        </div>
      </section>

      <section className="secao fundo-areia" id="pousada">
        <div className="grade-2">
          <figure className="foto reveal"><img src="/images/piscina.webp" alt="Piscina da Pousada Lins" /></figure>
          <div className="reveal">
            <p className="kicker escuro">Hospedagem parceira</p>
            <h2>Durma na Pousada Lins, acorde nos Lençóis</h2>
            <p>Há 32 anos no centro de Barreirinhas, perto da orla e do cais: piscina, café da manhã regional e o acolhimento de quem é daqui. Hospedagem + passeios + transfers num só lugar.</p>
            <div className="hero-botoes">
              <a className="btn" href={agencia.pousadaUrl} target="_blank" rel="noreferrer">Conhecer a Pousada Lins</a>
              <a className="link-seta" href={agencia.pousadaInstagram} target="_blank" rel="noreferrer">@pousadalins →</a>
            </div>
          </div>
        </div>
      </section>

      <section className="secao" id="galeria">
        <p className="kicker escuro centro">Galeria</p>
        <h2 className="centro">Paisagens que ficam na memória</h2>
        <div className="galeria">
          {galeria.map(g => (
            <button key={g.src + g.legenda} className="gal-item reveal" onClick={() => setFoto(g)}>
              <img src={g.src} alt={g.alt} loading="lazy" /><span>{g.legenda}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="secao fundo-areia" id="reservar">
        <p className="kicker escuro centro">Reserva direta</p>
        <h2 className="centro">Monte sua reserva em segundos</h2>
        <div className="reserva reveal">
          <label>Seu nome<input value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} placeholder="Como podemos te chamar?" /></label>
          <label>Passeio<select value={form.passeio} onChange={e => setForm({ ...form, passeio: e.target.value })}>{[...passeios.map(p => p.titulo), 'Transfer', 'Roteiro completo'].map(n => <option key={n}>{n}</option>)}</select></label>
          <label>Data<input type="date" value={form.data} onChange={e => setForm({ ...form, data: e.target.value })} /></label>
          <label>Pessoas<select value={form.pessoas} onChange={e => setForm({ ...form, pessoas: e.target.value })}>{[1,2,3,4,5,6,7,8].map(n => <option key={n}>{n}</option>)}</select></label>
          <button className="btn btn-grande" onClick={enviar}>Enviar reserva no WhatsApp</button>
          <p className="nota">WhatsApp {agencia.whatsappDisplay} · <a href={agencia.instagram} target="_blank" rel="noreferrer">{agencia.instagramHandle}</a></p>
        </div>
      </section>

      <footer>
        <div className="footer-placa"><img className="footer-logo" src="/images/logo-lins-eco-lencois.webp" alt="Lins Eco Lençóis" /></div>
        <p>Passeios · Transfers · Experiências — Barreirinhas/MA</p>
        <p>WhatsApp <a href={agencia.whatsapp} target="_blank" rel="noreferrer">{agencia.whatsappDisplay}</a> · <a href={agencia.instagram} target="_blank" rel="noreferrer">{agencia.instagramHandle}</a> · Hospedagem: <a href={agencia.pousadaUrl} target="_blank" rel="noreferrer">Pousada Lins</a></p>
        <p className="mini">Lins Eco Lençóis — experiências inesquecíveis nos Lençóis Maranhenses.</p>
      </footer>

      <a className="whats-flutuante" href={agencia.whatsapp} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">
        <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L5 29l7.3-1.9c1.2.6 2.4.9 3.7.9 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm5.9 16.9c-.3.8-1.5 1.5-2.1 1.6-.5.1-1.2.2-3.8-.8-3.2-1.3-5.3-4.6-5.5-4.8-.2-.2-1.3-1.7-1.3-3.3s.8-2.3 1.1-2.7c.3-.3.6-.4.9-.4h.6c.2 0 .5-.1.7.6l1 2.4c.1.2.1.4 0 .6l-.4.6-.5.6c-.1.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.5z"/></svg>
      </a>
      {foto && (
        <div className="lightbox" onClick={() => setFoto(null)}>
          <img src={foto.src} alt={foto.alt} /><p>{foto.legenda}</p>
          <button aria-label="Fechar">×</button>
        </div>
      )}
    </div>
  )
}
