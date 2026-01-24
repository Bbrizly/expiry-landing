import { LayoutDashboard, ScanLine, Sparkles } from "lucide-react"

const screenshots = [
  {
    title: "Dashboard / alerts",
    description: "See what needs attention at a glance",
    icon: LayoutDashboard,
  },
  {
    title: "Scan or quick entry",
    description: "Add items in seconds, your way",
    icon: ScanLine,
  },
  {
    title: "Promo recommendations",
    description: "Smart suggestions to move inventory",
    icon: Sparkles,
  },
]

export function ProductSection() {
  return (
    <section id="product" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Your kitchen, but smarter.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Track expiry dates + get promo suggestions in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {screenshots.map((item) => (
            <div
              key={item.title}
              className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Phone mockup placeholder */}
              <div className="aspect-[9/16] bg-muted rounded-xl flex items-center justify-center mb-6 border border-border">
                <div className="text-center p-4">
                  <item.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">Screenshot placeholder</p>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
