type Props = {
 name: string
 price: number
 image: string
}

export default function ProductCard({ name, price, image }: Props) {
 return (
  <div className="bg-white shadow-lg rounded-xl p-4 hover:scale-105 transition">
   <img
    src={image}
    className="h-48 w-full object-cover rounded-lg"
   />

   <h2 className="text-xl font-semibold mt-3">
    {name}
   </h2>

   <p className="text-yellow-600 font-bold">
    ${price}
   </p>
  </div>
 )
}