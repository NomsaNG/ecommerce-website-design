import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductGrid } from "@/components/product-grid"

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">Our Collection</h1>
              <p className="text-muted-foreground">Thoughtfully curated minimalist furniture and decor</p>
            </div>
            <ProductGrid />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
