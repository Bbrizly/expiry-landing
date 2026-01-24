import { Zap, RefreshCw, Bell, Sparkles, ChefHat, BarChart3 } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Zero-Friction Entry",
    description: "Add items fast: ingredient + expiry date. That's it.",
  },
  {
    icon: RefreshCw,
    title: "Works With Any Workflow",
    description: "No new system. Use it alongside your current prep, ordering, and inventory routine.",
  },
  {
    icon: Bell,
    title: "Smart Expiry Alerts",
    description: "Get notified before ingredients become losses.",
  },
  {
    icon: Sparkles,
    title: "Promo Recommendations",
    description: "Automatically suggests dishes/products to discount, bundle, or feature based on expiring ingredients.",
  },
  {
    icon: ChefHat,
    title: "Today's Special Generator",
    description: "Turns \"use it soon\" items into revenue (specials, bundles, limited runs).",
  },
  {
    icon: BarChart3,
    title: "Waste & Savings Insights",
    description: "See what you saved, what you recovered, and where waste is happening.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-28 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Simple inputs. Powerful outputs.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary/30 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Callout box */}
        <div className="mt-16 bg-card rounded-2xl border border-border p-6 md:p-8 max-w-2xl mx-auto text-center shadow-sm">
          <p className="text-lg font-medium text-foreground">
            Food waste isn't just sad — it's expensive.
          </p>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            Globally, about 19% of food is wasted, and food service accounts for ~28% of that waste.
          </p>
          <p className="mt-2 text-xs text-muted-foreground italic">
            Source: AP News / UNEP report
          </p>
        </div>
      </div>
    </section>
  )
}
