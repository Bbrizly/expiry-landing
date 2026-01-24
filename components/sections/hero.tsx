import { Button } from "@/components/ui/button"
import { Clock, Zap, Bell, TrendingUp } from "lucide-react"

const highlights = [
  { icon: Clock, text: "Add expiry dates in seconds" },
  { icon: Zap, text: "Fits any workflow — no training needed" },
  { icon: Bell, text: "Instant alerts before items go bad" },
  { icon: TrendingUp, text: "Promo recommendations that turn waste into sales" },
]

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
            Stop food waste before it happens.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
            Expiry helps restaurants and bakeries track expiration dates with zero friction — then automatically suggests what to discount or promote so nothing gets thrown out.
          </p>

          {/* Highlights */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
            {highlights.map((item) => (
              <div key={item.text} className="flex items-center gap-3 text-left">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-sm text-foreground font-medium">{item.text}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="text-base px-8">
              <a href="#contact">Join waitlist</a>
            </Button>
            <Button variant="outline" size="lg" asChild className="text-base px-8 bg-transparent">
              <a href="#contact">Book a demo</a>
            </Button>
          </div>

          {/* Credibility strip */}
          <p className="mt-12 text-sm text-muted-foreground">
            Built for restaurants, bakeries, cafes, and kitchens that move fast.
          </p>
        </div>
      </div>
    </section>
  )
}
