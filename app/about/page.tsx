import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Award, Users, Leaf } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-border">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-foreground mb-6">About Minimalist Design</h1>
            <p className="text-xl text-muted-foreground">
              We believe in the power of simplicity. Crafted with care, designed for life.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Minimalist Design was founded with a simple mission: to bring thoughtfully crafted, minimalist
                  furniture and decor into homes worldwide. We started small, working directly with local artisans to
                  create pieces that celebrate simplicity and quality.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Each product is carefully selected and crafted to ensure it not only looks beautiful but also stands
                  the test of time. We believe that good design is timeless, functional, and accessible to everyone.
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl aspect-square flex items-center justify-center">
                <span className="text-8xl">🏠</span>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Quality First</h3>
                <p className="text-muted-foreground">
                  We never compromise on quality. Every piece is inspected and verified to meet our high standards.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Support Local</h3>
                <p className="text-muted-foreground">
                  We partner with local artisans and small businesses to create products that support communities.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Sustainability</h3>
                <p className="text-muted-foreground">
                  We're committed to sustainable practices and eco-friendly materials in everything we do.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Meet Our Team</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { name: "Sarah Chen", role: "Founder & Creative Director", emoji: "👩‍💼" },
                { name: "Marcus Johnson", role: "Head of Operations", emoji: "👨‍💼" },
                { name: "Emma Rodriguez", role: "Design Lead", emoji: "👩‍🎨" },
                { name: "James Mitchell", role: "Sustainability Officer", emoji: "👨‍🌾" },
              ].map((member) => (
                <div key={member.name} className="bg-card p-6 rounded-lg border border-border text-center">
                  <div className="text-5xl mb-4">{member.emoji}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-t border-border">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Join Our Community</h2>
            <p className="text-muted-foreground mb-8">
              Subscribe to get updates about new collections, exclusive offers, and design tips.
            </p>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 border border-border rounded-full bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-full font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
