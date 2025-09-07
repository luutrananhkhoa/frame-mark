"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for personal use and small projects",
    badge: "Most Popular",
    features: [
      "Unlimited local bookmarks",
      "Export/Import JSON",
      "All customization options",
      "Mobile responsive",
      "No account required",
      "Privacy-first (local storage)",
    ],
    cta: "Start Free",
    highlight: true,
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    description: "Enhanced features for professionals",
    features: [
      "Everything in Free",
      "Cloud sync across devices",
      "Version history",
      "Advanced export formats",
      "Priority support",
      "Custom branding",
    ],
    cta: "Start Pro Trial",
    highlight: false,
  },
  {
    name: "Team",
    price: "$29",
    period: "per month",
    description: "Collaboration features for teams",
    features: [
      "Everything in Pro",
      "Real-time collaboration",
      "Team workspaces",
      "Permission management",
      "Integrations",
      "Analytics dashboard",
      "SSO support",
    ],
    cta: "Start Team Trial",
    highlight: false,
  },
]

export function Pricing() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Start free and upgrade as you grow. No hidden fees, no surprises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className={`h-full relative ${
                plan.highlight 
                  ? 'border-primary shadow-lg scale-105' 
                  : 'border-border/50'
              }`}>
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">
                      {plan.badge}
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {plan.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    className="w-full" 
                    variant={plan.highlight ? "default" : "outline"}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* FAQ note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground">
            Questions about pricing? Check our{" "}
            <a href="#faq" className="text-primary hover:underline">
              FAQ section
            </a>{" "}
            or{" "}
            <a href="#contact" className="text-primary hover:underline">
              contact us
            </a>
            .
          </p>
        </motion.div>
      </div>
    </section>
  )
}
