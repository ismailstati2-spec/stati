import Card from '../components/Card'

export default function Gallery(){
  const items = Array.from({length:8}).map((_,i)=> ({
    id:i, title:`Carte ${i+1}`, subtitle: 'Aperçu rapide'
  }))

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Explorer</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map(it => (
          <Card key={it.id} title={it.title} subtitle={it.subtitle} />
        ))}
      </div>
    </section>
  )
}