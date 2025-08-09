export default function Card({title, subtitle, img}){
  return (
    <article className="border rounded-lg overflow-hidden shadow-sm">
      <div className="h-48 bg-gray-100 flex items-center justify-center">{img || 'Image'}</div>
      <div className="p-4">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
      </div>
    </article>
  )
}