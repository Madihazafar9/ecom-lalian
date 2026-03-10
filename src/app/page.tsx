import { prisma } from "@/lib/prisma"
import ProductCard from "@/components/ProductCard"

export default async function Home() {

 const products = await prisma.product.findMany()

 return (
  <main className="p-10 bg-gray-950 min-h-screen">

   <h1 className="text-3xl font-bold mb-8">
    Latest Products
   </h1>

   <div className="grid md:grid-cols-4 gap-6">

    {products.map((p: any) => (
     <ProductCard
      key={p.id}
      name={p.name}
      price={p.price}
      image={p.image}
     />
    ))}

   </div>

  </main>
 )
}