import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="font-bold text-xl">Stati</Link>
        <nav className="space-x-4">
          <NavLink to="/" end className={({isActive}) => isActive ? 'text-blue-600' : ''}>Accueil</NavLink>
          <NavLink to="/gallery" className={({isActive}) => isActive ? 'text-blue-600' : ''}>Explorer</NavLink>
          <NavLink to="/upload" className={({isActive}) => isActive ? 'text-blue-600' : ''}>Importer</NavLink>
          <NavLink to="/pricing" className={({isActive}) => isActive ? 'text-blue-600' : ''}>Tarifs</NavLink>
        </nav>
      </div>
    </header>
  )
}