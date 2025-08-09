import { Link } from 'react-router-dom'
import Card from '../components/Card'

export default function Home(){
  return (
    <section>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-bold mb-4">Stati — cartographie et partages rapides</h1>
          <p className="text-gray-600 mb-6">Importez, visualisez et partagez vos cartes ou images géolocalisées en quelques secondes.</p>
          <div className="space-x-3">
            <Link to="/upload" className="inline-block px-4 py-2 bg-blue-600 text-white rounded">Importer</Link>
            <Link to="/gallery" className="inline-block px-4 py-2 border rounded">Explorer</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Card title="Exemple 1" subtitle="Ville A — 12 juin" />
          <Card title="Exemple 2" subtitle="Ville B — 3 juil." />
          <Card title="Exemple 3" subtitle="Région C — 2024" />
          <Card title="Exemple 4" subtitle="Test" />
        </div>
      </div>
    </section>
  )
}