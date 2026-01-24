import Image from "next/image"
import { LayoutDashboard, ScanLine, Sparkles } from "lucide-react"

const screenshots = [
  {
    title: "Dashboard / alerts",
    description: "See what needs attention at a glance",
    icon: LayoutDashboard,
    image: "/a1.png",
  },
  {
    title: "Scan or quick entry",
    description: "Add items in seconds, your way",
    icon: ScanLine,
    image: "/a2.png",
  },
  {
    title: "Promo recommendations",
    description: "Smart suggestions to move inventory",
    icon: Sparkles,
    image: "/a3.png",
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
              {/* Screenshot mockup */}
              <div className="aspect-[9/16] bg-muted rounded-xl overflow-hidden mb-6 border border-border flex items-center justify-center">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={720}
                  height={1280}
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <item.icon className="w-4 h-4 text-accent" />
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
