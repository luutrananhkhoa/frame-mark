"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"

const integrations = [
  {
    name: "Figma",
    description: "Import designs directly from Figma and add collaborative annotations",
    logo: "🎨",
    status: "Coming Soon",
    category: "Design",
  },
  {
    name: "Notion",
    description: "Embed annotated images in your Notion pages for better documentation",
    logo: "📝",
    status: "Coming Soon", 
    category: "Documentation",
  },
  {
    name: "Jira",
    description: "Attach annotated screenshots to issues for clearer bug reports",
    logo: "🐛",
    status: "Coming Soon",
    category: "Project Management",
  },
  {
    name: "Slack",
    description: "Share annotated images directly in Slack channels with context",
    logo: "💬",
    status: "Coming Soon",
    category: "Communication",
  },
  {
    name: "GitHub",
    description: "Include annotated images in pull requests and issue discussions",
    logo: "🐙",
    status: "Coming Soon",
    category: "Development",
  },
  {
    name: "Linear",
    description: "Create issues with annotated images for precise bug tracking",
    logo: "📊",
    status: "Coming Soon",
    category: "Project Management",
  },
]

export function Integrations() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Integrates with your workflow
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect FrameMark with the tools you already use. More integrations coming soon.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((integration, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <Card className="cursor-pointer hover:shadow-lg transition-all duration-300 group border-border/50 hover:border-primary/20">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{integration.logo}</div>
                          <div>
                            <CardTitle className="text-lg">{integration.name}</CardTitle>
                            <Badge variant="outline" className="text-xs mt-1">
                              {integration.category}
                            </Badge>
                          </div>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {integration.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {integration.description}
                      </p>
                    </CardContent>
                  </Card>
                </DialogTrigger>

                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-3">
                      <span className="text-2xl">{integration.logo}</span>
                      {integration.name} Integration
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      {integration.description}
                    </p>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-3">
                        This integration is currently in development. Stay tuned for updates!
                      </p>
                      <Badge variant="secondary">{integration.status}</Badge>
                    </div>
                    <div className="flex justify-end">
                      <Button variant="outline" disabled>
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Connect (Coming Soon)
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-card border rounded-2xl p-8">
            <h3 className="text-xl font-semibold mb-4">
              Don't see your tool?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              We're always adding new integrations. Let us know what you'd like to see next.
            </p>
            <Button variant="outline">
              Request Integration
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
