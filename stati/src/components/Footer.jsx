export default function Footer(){
  return (
    <footer className="bg-gray-50 border-t mt-8">
      <div className="container mx-auto p-6 text-sm text-gray-600">
        <div className="flex justify-between">
          <div>© {new Date().getFullYear()} Stati</div>
          <div>Contact — hello@stati.example</div>
        </div>
      </div>
    </footer>
  )
}