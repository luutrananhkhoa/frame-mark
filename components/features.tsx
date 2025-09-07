"use client"

import { motion } from "framer-motion"
import { Settings, MapPin, ZoomIn, Download, Smartphone, Camera } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    icon: Camera,
    title: "Camera Detection",
    description: "Automatically identify camera make, model, and lens information from image metadata. Works with all major camera brands.",
    badge: "Smart",
  },
  {
    icon: Settings,
    title: "Shooting Settings",
    description: "Extract focal length, aperture, shutter speed, ISO, exposure mode, and flash settings for technical analysis.",
    badge: "Detailed",
  },
  {
    icon: MapPin,
    title: "GPS Location",
    description: "View embedded GPS coordinates, altitude, and location data when available in your images.",
    badge: "Precise",
  },
  {
    icon: ZoomIn,
    title: "Zoom & Pan",
    description: "Navigate large images with smooth zoom and pan controls. Perfect for examining high-resolution photos in detail.",
    badge: "Smooth",
  },
  {
    icon: Download,
    title: "Export Metadata",
    description: "Export all extracted metadata as JSON files for archival, analysis, or integration with other tools.",
    badge: "Portable",
  },
  {
    icon: Smartphone,
    title: "Mobile-Friendly",
    description: "Fully responsive design that works perfectly on mobile devices. Extract metadata anywhere, anytime.",
    badge: "Responsive",
  },
]

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const item = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      damping: 20,
      stiffness: 100,
    },
  },
}

export function Features() {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything you need to analyze images
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Powerful features designed for photographers, content creators, and technical analysis. 
            Extract comprehensive metadata from any image instantly.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={item}>
              <Card className="h-full hover:shadow-lg transition-all duration-300 group border-border/50 hover:border-primary/20">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">Instant</div>
              <div className="text-sm text-muted-foreground">EXIF Extraction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Client-Side</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">All</div>
              <div className="text-sm text-muted-foreground">Image Formats</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">Private</div>
              <div className="text-sm text-muted-foreground">Local Processing</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
