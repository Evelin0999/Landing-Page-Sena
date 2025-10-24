import './Contact.css'

export default function Contact() {
  return (
    <section id="contacto" className="contact">
      <h2>CONTACTO</h2>
      <form>
        <input
          type="text"
          placeholder="Escribe tu nombre completo"
          required
        />
        <input
          type="email"
          placeholder="Ingresa tu correo electrónico"
          required
        />
        <textarea
          placeholder="Escribe tu mensaje aquí"
          required
        ></textarea>
        <button type="submit">CONTACTAR</button>
      </form>
    </section>
  )
}
