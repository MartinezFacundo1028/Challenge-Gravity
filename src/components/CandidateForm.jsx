import { useState } from 'react'
import './CandidateForm.css'

export default function CandidateForm({ onLoad, loading, error }) {
  const [email, setEmail] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = email.trim()
    if (trimmed) onLoad(trimmed)
  }

  return (
    <section className="candidate-form">
      <h2>Cargar mis datos</h2>
      <p className="candidate-form__hint">Ingresá el email con el que te postulaste.</p>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          disabled={loading}
          required
          autoComplete="email"
          className="candidate-form__input"
        />
        <button type="submit" disabled={loading} className="candidate-form__btn">
          {loading ? 'Cargando...' : 'Cargar mis datos'}
        </button>
      </form>
      {error && (
        <p className="candidate-form__error" role="alert">
          {error}
        </p>
      )}
    </section>
  )
}
