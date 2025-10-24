import './Programs.css'

export default function Programs() {
  const programs = ['ADSO', 'ANIMACIÓN 3D', 'REDES DE DATOS']

  return (
    <section id="empresa" className="programs">
      <h2>PROGRAMAS DE FORMACIÓN</h2>
      <div className="cards">
        {programs.map((p) => (
          <div key={p} className="card">{p}</div>
        ))}
      </div>
    </section>
  )
}
