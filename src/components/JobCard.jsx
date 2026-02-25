import { useState } from 'react'
import './JobCard.css'

export default function JobCard({ job, candidate, onApply }) {
  const [repoUrl, setRepoUrl] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    const url = repoUrl.trim()
    if (!url) {
      setMessage('Ingresá la URL de tu repositorio.')
      return
    }
    if (!url.startsWith('http')) {
      setMessage('La URL debe comenzar con https://')
      return
    }
    setMessage(null)
    setSubmitting(true)
    try {
      await onApply({
        uuid: candidate.uuid,
        jobId: job.id,
        candidateId: candidate.candidateId,
        applicationId: candidate.applicationId,
        repoUrl: url,
      })
      setMessage('¡Postulación enviada correctamente!')
    } catch (err) {
      setMessage(err.message || 'Error al enviar. Reintentá.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <article className="job-card">
      <h3 className="job-card__title">{job.title}</h3>
      <form onSubmit={handleSubmit} className="job-card__form">
        <input
          type="url"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          placeholder="https://github.com/tu-usuario/tu-repo"
          disabled={submitting}
          className="job-card__input"
        />
        <button type="submit" disabled={submitting} className="job-card__btn">
          {submitting ? 'Enviando...' : 'Submit'}
        </button>
      </form>
      {message && (
        <p className={`job-card__message ${message.startsWith('¡') ? 'job-card__message--success' : 'job-card__message--error'}`}>
          {message}
        </p>
      )}
    </article>
  )
}
