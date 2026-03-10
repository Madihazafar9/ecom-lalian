import Link from "next/link"

export default function Navbar() {
 return (
  <nav className="bg-black text-yellow-400 px-10 py-4 flex justify-between items-center shadow-lg">
   <h1 className="text-2xl font-bold text-yellow-400">
    MadihaStore
   </h1>

   <div className="space-x-6">
    <Link href="/">Home</Link>
    <Link href="/products">Products</Link>
    <Link href="/login">Admin</Link>
   </div>
  </nav>
 )
}