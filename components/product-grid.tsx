"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/hooks/use-cart"

interface Product {
  id: string
  name: string
  price: number
  category: string
  image: string
  emoji: string
}

const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Minimalist Chair",
    price: 299,
    category: "furniture",
    image: "chair",
    emoji: "🪑",
  },
  {
    id: "2",
    name: "Wooden Table",
    price: 599,
    category: "furniture",
    image: "table",
    emoji: "🛋️",
  },
  {
    id: "3",
    name: "Wall Art",
    price: 89,
    category: "decor",
    image: "art",
    emoji: "🎨",
  },
  {
    id: "4",
    name: "Desk Lamp",
    price: 149,
    category: "decor",
    image: "lamp",
    emoji: "💡",
  },
  {
    id: "5",
    name: "Storage Cabinet",
    price: 449,
    category: "furniture",
    image: "cabinet",
    emoji: "🗄️",
  },
  {
    id: "6",
    name: "Potted Plant",
    price: 45,
    category: "decor",
    image: "plant",
    emoji: "🪴",
  },
]

export function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const { addItem } = useCart()

  const categories = ["furniture", "decor"]
  const filteredProducts = selectedCategory ? PRODUCTS.filter((p) => p.category === selectedCategory) : PRODUCTS

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
    })
  }

  return (
    <div>
      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-3">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-6 py-2 rounded-full font-medium transition-colors ${
            selectedCategory === null
              ? "bg-accent text-accent-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
        >
          All Products
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 rounded-full font-medium transition-colors capitalize ${
              selectedCategory === category
                ? "bg-accent text-accent-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Product Image */}
            <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-6xl">
              {product.emoji}
            </div>

            {/* Product Info */}
            <div className="p-6">
              <p className="text-sm text-muted-foreground capitalize mb-1">{product.category}</p>
              <h3 className="text-lg font-semibold text-foreground mb-2">{product.name}</h3>
              <p className="text-2xl font-bold text-accent mb-4">${product.price}</p>

              {/* Actions */}
              <div className="flex gap-3">
                <Link href={`/products/${product.id}`} className="flex-1">
                  <button className="w-full py-2 px-4 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors font-medium">
                    View Details
                  </button>
                </Link>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors flex items-center justify-center"
                >
                  <ShoppingCart className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No products found in this category</p>
        </div>
      )}
    </div>
  )
}
