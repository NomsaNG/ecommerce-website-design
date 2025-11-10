import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Checkout } from "@/components/checkout"

export default function CheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Checkout />
      </main>
      <Footer />
    </div>
  )
}
