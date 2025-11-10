"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"

interface ProductCardProps {
  product: {
    id: number
    name: string
    price: number
    image: string
    description: string
  }
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="relative h-64 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-6xl overflow-hidden">
          {product.image}
        </div>
        <div className="p-6">
          <h3 className="font-bold text-lg text-foreground mb-2">{product.name}</h3>
          <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">${product.price}</span>
            <button className="bg-accent hover:bg-accent/90 text-accent-foreground p-3 rounded-full transition-colors">
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
