"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingCart, ArrowLeft } from "lucide-react"
import { useCart } from "@/hooks/use-cart"

interface Product {
  id: string
  name: string
  price: number
  category: string
  emoji: string
  description: string
}

const PRODUCTS_MAP: { [key: string]: Product } = {
  "1": {
    id: "1",
    name: "Minimalist Chair",
    price: 299,
    category: "furniture",
    emoji: "🪑",
    description:
      "A sleek and modern chair perfect for any minimalist workspace. Features a comfortable design with clean lines and sustainable materials.",
  },
  "2": {
    id: "2",
    name: "Wooden Table",
    price: 599,
    category: "furniture",
    emoji: "🛋️",
    description:
      "Handcrafted wooden table with a minimalist design. Perfect for dining or as a statement piece in your home.",
  },
  "3": {
    id: "3",
    name: "Wall Art",
    price: 89,
    category: "decor",
    emoji: "🎨",
    description: "Contemporary wall art that adds character to any room without overwhelming your space.",
  },
  "4": {
    id: "4",
    name: "Desk Lamp",
    price: 149,
    category: "decor",
    emoji: "💡",
    description:
      "Minimalist desk lamp with adjustable brightness. Perfect for creating the right ambiance while working.",
  },
  "5": {
    id: "5",
    name: "Storage Cabinet",
    price: 449,
    category: "furniture",
    emoji: "🗄️",
    description:
      "Space-saving storage cabinet with elegant design. Keeps your belongings organized while maintaining a clean aesthetic.",
  },
  "6": {
    id: "6",
    name: "Potted Plant",
    price: 45,
    category: "decor",
    emoji: "🪴",
    description:
      "Bring nature into your home with this beautiful potted plant. Pairs perfectly with minimalist interiors.",
  },
}

interface ProductDetailProps {
  productId: string
}

export function ProductDetail({ productId }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()
  const product = PRODUCTS_MAP[productId]

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        emoji: product.emoji,
      })
    }
    setQuantity(1)
  }

  if (!product) {
    return (
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
          <Link href="/products" className="text-accent hover:text-accent/80">
            Back to Products
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link href="/products" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>

        {/* Product Details */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl aspect-square flex items-center justify-center text-8xl">
            {product.emoji}
          </div>

          {/* Info */}
          <div>
            <p className="text-sm text-muted-foreground capitalize mb-2">{product.category}</p>
            <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-accent mb-6">${product.price}</p>

            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">{product.description}</p>

            {/* Features */}
            <div className="mb-8">
              <h3 className="font-semibold text-foreground mb-3">Why you'll love it</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Minimalist design that complements any space</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Sustainably sourced materials</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Locally crafted with attention to detail</span>
                </li>
              </ul>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-foreground mb-3">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center"
                >
                  −
                </button>
                <span className="text-lg font-semibold text-foreground w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-full font-semibold transition-colors mb-4"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>

            {/* Additional Info */}
            <div className="border-t border-border pt-6 mt-6 text-sm text-muted-foreground space-y-2">
              <p>✓ Free shipping on orders over $50</p>
              <p>✓ 30-day return policy</p>
              <p>✓ Handcrafted with care</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
