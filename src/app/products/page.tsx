import { prisma } from "@/lib/prisma"
import ProductCard from "@/components/ProductCard"

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: {
      createdAt: "desc",
    },
  })

  return (
    <main className="min-h-screen p-10 bg-gray-900">

      <h1 className="text-3xl font-bold mb-10">
        All Products
      </h1>

      <div className="grid md:grid-cols-4 gap-6">
        {products.map((product: any) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>

    </main>
  )
}