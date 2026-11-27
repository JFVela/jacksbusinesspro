import { Link } from 'react-router-dom'

export default function AcademiaPage() {
  return (
    <section className="section-space text-center">
      <div className="container">
        <h1>Hola, esta es DIGIMODA 360 ACADEMY</h1>
        <Link to="/academia/patronaje-digital" className="btn btn-jbp-primary mt-3">
          Probar ruta de Ficha del Programa
        </Link>
      </div>
    </section>
  )
}