export default function Footer() {
  return (
    <footer className="bg-black text-white text-center py-6 mt-20">
      <p className="text-gray-400">
        © {new Date().getFullYear()} Madiha Store
      </p>

      <div className="flex justify-center gap-6 mt-3 text-sm">
        <a href="#">Instagram</a>
        <a href="#">GitHub</a>
        <a href="#">Fiverr</a>
        <a href="#">Upwork</a>
      </div>
    </footer>
  )
}