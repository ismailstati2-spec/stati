export default function Pricing(){
  const plans = [
    {id:'free', title:'Gratuit', price:'0€', features:['Usage basique','1 projet public']},
    {id:'pro', title:'Pro', price:'9€/mois', features:['Projets privés','Plus d\'espace']},
    {id:'team', title:'Équipe', price:'29€/mois', features:['Collaboration','Gestion d\'équipe']}
  ]

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-6">Tarifs</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {plans.map(p=> (
          <div key={p.id} className="border rounded-lg p-6">
            <h3 className="text-xl font-bold">{p.title}</h3>
            <div className="text-3xl my-4">{p.price}</div>
            <ul className="mb-4 text-sm text-gray-600">
              {p.features.map(f=> <li key={f}>• {f}</li>)}
            </ul>
            <button className="px-4 py-2 border rounded">Choisir</button>
          </div>
        ))}
      </div>
    </section>
  )
}