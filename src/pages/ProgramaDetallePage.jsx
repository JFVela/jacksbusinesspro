import { useParams } from 'react-router-dom'

export default function ProgramaDetallePage() {
  const { slug } = useParams()

  return (
    <section className="section-space text-center">
      <div className="container">
        <h1>Hola, esta es la Ficha del Programa</h1>
        <p>Ruta dinámica recibida: <strong>{slug}</strong></p>
      </div>
    </section>
  )
}