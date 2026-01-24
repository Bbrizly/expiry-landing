import { Sparkles, Zap, Leaf } from "lucide-react"

const values = [
  {
    icon: Sparkles,
    title: "Simple",
    description: "No learning curve. If you can type, you can use Expiry.",
  },
  {
    icon: Zap,
    title: "Fast",
    description: "Add items in seconds. Get alerts instantly. Act immediately.",
  },
  {
    icon: Leaf,
    title: "Zero Waste",
    description: "Every saved ingredient is money back in your pocket.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            About Expiry
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
            Expiry exists to eliminate avoidable food waste in restaurants and bakeries by making expiry tracking effortless and turning near-expiry ingredients into revenue opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
          {values.map((value) => (
            <div
              key={value.title}
              className="bg-card rounded-2xl border border-border p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary/30 flex items-center justify-center mx-auto">
                <value.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{value.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
