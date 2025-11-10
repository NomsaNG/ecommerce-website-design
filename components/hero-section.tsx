"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { useState } from "react"

export function HeroSection() {
  const [quantity, setQuantity] = useState(1)

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block bg-secondary text-secondary-foreground px-4 py-1 rounded-full text-sm font-medium mb-6">
              Support local everything
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
              <span className="text-primary">Minimalist</span>
              <br />
              <span className="text-primary">Design</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Thoughtfully crafted furniture and decor for your minimalist lifestyle
            </p>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-foreground mb-3">Choose quantity</label>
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

            {/* CTA Button */}
            <Link href="/products">
              <button className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-full font-semibold transition-colors">
                <ShoppingCart className="w-5 h-5" />
                Buy Now
              </button>
            </Link>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 sm:h-[500px] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl"></div>
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 bg-gradient-to-br from-primary to-secondary rounded-full shadow-2xl flex items-center justify-center overflow-hidden">
              <div className="bg-cover bg-center w-full h-full flex items-center justify-center text-card text-6xl font-bold">
                🪑
              </div>
            </div>
            {/* Floating Tags */}
            <div className="absolute top-8 right-8 bg-card rounded-full px-4 py-2 shadow-lg">
              <span className="text-sm font-medium text-foreground">Minimalistic</span>
            </div>
            <div className="absolute bottom-20 right-0 bg-card rounded-full px-4 py-2 shadow-lg">
              <span className="text-sm font-medium text-foreground">Super cozy!</span>
            </div>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="text-center mt-12">
          <Link
            href="/products"
            className="text-accent hover:text-accent/80 transition-colors inline-flex items-center gap-2 font-medium"
          >
            Continue shopping
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
