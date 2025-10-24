import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">SENA</div>
      <ul>
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#empresa">Empresa</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>
    </nav>
  )
}
