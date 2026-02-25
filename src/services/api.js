const BASE_URL = import.meta.env.VITE_API_BASE_URL

// Obtiene los datos del candidato por email.
export async function getCandidateByEmail(email) {
  const res = await fetch(`${BASE_URL}/api/candidate/get-by-email?email=${encodeURIComponent(email)}`);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `Error ${res.status}`);
  }
  return res.json();
}

// Obtiene la lista de posiciones abiertas.
export async function getJobsList() {
  const res = await fetch(`${BASE_URL}/api/jobs/get-list`);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `Error ${res.status}`);
  }
  return res.json();
}

// Envía la postulación a una posición.
export async function applyToJob({ uuid, jobId, candidateId, applicationId, repoUrl }) {
  const res = await fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ uuid, jobId, candidateId, applicationId, repoUrl }),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || error.details?.fieldErrors?.applicationId?.[0] || `Error ${res.status}`);
  }
  return res.json();
}
