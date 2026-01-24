import { Plus, AlertTriangle, Lightbulb, DollarSign } from "lucide-react"

const steps = [
  {
    icon: Plus,
    title: "Add ingredients",
    description: "Quick manual entry (ingredient + expiry). Keep it ultra simple.",
    step: 1,
  },
  {
    icon: AlertTriangle,
    title: "Expiry tracks risk",
    description: "The app flags what's approaching expiry automatically.",
    step: 2,
  },
  {
    icon: Lightbulb,
    title: "Get promo suggestions",
    description: "Expiry recommends which menu items/products to discount or feature based on what they use.",
    step: 3,
  },
  {
    icon: DollarSign,
    title: "Sell it instead of bin it",
    description: "Turn expiring stock into sales, not trash.",
    step: 4,
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            How Expiry works
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step) => (
            <div key={step.step} className="text-center">
              <div className="relative inline-flex">
                <div className="w-16 h-16 rounded-2xl bg-secondary/30 flex items-center justify-center mx-auto">
                  <step.icon className="w-7 h-7 text-accent" />
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center">
                  {step.step}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="mt-16 text-center text-sm text-muted-foreground max-w-xl mx-auto">
          No complicated setup. No strict process. Expiry adapts to how YOU already operate.
        </p>
      </div>
    </section>
  )
}
