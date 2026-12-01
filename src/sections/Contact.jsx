import { useState } from 'react'

export default function Contact({ links }) {
  const [status, setStatus] = useState('idle')

  async function sendMessage(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    data.set('access_key', '5f6c2ca0-1131-4a4f-86db-c4af0211544b')
    setStatus('sending')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      const result = await response.json()
      if (!response.ok || !result.success) {
        throw new Error('No se pudo enviar el mensaje.')
      }
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="shell contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="contact__intro">
        <h2 id="contact-title">Contacto</h2>
        <p>Estoy abierto a oportunidades de desarrollo de software y análisis funcional.</p>
        <address>
          <a className="text-link" href="mailto:tomasyanardi@gmail.com">tomasyanardi@gmail.com <span aria-hidden="true">↗</span></a>
          <div className="contact__socials">
            <a href={links.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={links.github}>GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </address>
      </div>
      <form className="contact-form" onSubmit={sendMessage}>
        <div className="contact-form__fields">
          <label>Nombre<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        </div>
        <label>Mensaje<textarea name="message" rows={4} required /></label>
        <button type="submit" className="button button--primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
        </button>
        <p className="contact-form__feedback" role="status">
          {status === 'sent' && 'Mensaje enviado.'}
          {status === 'error' && 'No se pudo enviar el mensaje. Probá de nuevo o escribime por email.'}
        </p>
      </form>
    </section>
  )
}
