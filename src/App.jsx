import { useState, useEffect } from 'react'
import { getCandidateByEmail, getJobsList, applyToJob } from './services/api'
import CandidateForm from './components/CandidateForm'
import JobCard from './components/JobCard'
import './App.css'

function App() {
  const [candidate, setCandidate] = useState(null)
  const [jobs, setJobs] = useState([])
  const [loadingCandidate, setLoadingCandidate] = useState(false)
  const [loadingJobs, setLoadingJobs] = useState(false)
  const [candidateError, setCandidateError] = useState(null)
  const [jobsError, setJobsError] = useState(null)

  async function handleLoadCandidate(email) {
    setCandidateError(null)
    setLoadingCandidate(true)
    try {
      const data = await getCandidateByEmail(email)
      setCandidate(data)
    } catch (err) {
      setCandidateError(err.message || 'No se pudo cargar tu información.')
    } finally {
      setLoadingCandidate(false)
    }
  }

  useEffect(() => {
    if (!candidate) return
    setJobsError(null)
    setLoadingJobs(true)
    getJobsList()
      .then(setJobs)
      .catch((err) => setJobsError(err.message || 'No se pudieron cargar las posiciones.'))
      .finally(() => setLoadingJobs(false))
  }, [candidate])

  return (
    <main className="app">
      <h1>Challenge Gravity</h1>
      <p className="app__subtitle">Postulación a posiciones abiertas</p>

      {!candidate ? (
        <CandidateForm
          onLoad={handleLoadCandidate}
          loading={loadingCandidate}
          error={candidateError}
        />
      ) : (
        <>
          <p className="app__welcome">
            Hola, {candidate.firstName} {candidate.lastName}
          </p>
          <section className="app__jobs">
            <h2>Posiciones abiertas</h2>
            {loadingJobs && <p className="app__loading">Cargando posiciones...</p>}
            {jobsError && (
              <p className="app__error" role="alert">
                {jobsError}
              </p>
            )}
            {!loadingJobs && !jobsError && jobs.length === 0 && (
              <p className="app__empty">No hay posiciones cargadas.</p>
            )}
            {!loadingJobs && jobs.length > 0 && (
              <div className="app__list">
                {jobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    candidate={candidate}
                    onApply={applyToJob}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  )
}

export default App
