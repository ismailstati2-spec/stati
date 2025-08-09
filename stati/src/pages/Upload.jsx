import { useState } from 'react'

export default function Upload(){
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    if(!file) return setStatus('Choisissez un fichier.')
    setStatus('Envoi en cours (simulation)...')
    await new Promise(r=>setTimeout(r,1000))
    setStatus('Fichier importé — simulation terminée.')
    setFile(null)
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Importer une carte</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <label className="block">
          <span className="text-sm text-gray-600">Fichier (image / geojson)</span>
          <input type="file" onChange={e=>setFile(e.target.files[0])} className="mt-2" />
        </label>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Envoyer</button>
        {status && <div className="text-sm text-gray-700">{status}</div>}
      </form>
    </section>
  )
}