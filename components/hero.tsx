"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Play } from "lucide-react"

const headline = "EXTRACT IMAGE METADATA—INSTANTLY."

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.02,
      delayChildren: 0.1,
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
      damping: 12,
      stiffness: 200,
    },
  },
}

export function Hero() {
  const words = headline.split(" ")

  return (
    <section className="relative min-h-screen flex items-center justify-start">
      {/* Background placeholder for unicorn.studio */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background via-muted/20 to-background">
        {/* Placeholder for future interactive background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <HoverCard>
              <HoverCardTrigger>
                <Badge variant="secondary" className="text-sm px-4 py-2 cursor-pointer">
                  ✨ New: Advanced EXIF extraction
                </Badge>
              </HoverCardTrigger>
              <HoverCardContent className="w-80">
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold">Advanced EXIF Extraction</h4>
                  <p className="text-sm text-muted-foreground">
                    Extract comprehensive camera metadata including shooting settings, GPS location, date/time, and technical specifications.
                  </p>
                </div>
              </HoverCardContent>
            </HoverCard>
          </motion.div>

          {/* Animated Headline */}
          <motion.h1
            variants={container}
            initial="hidden"
            animate="visible"
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight tracking-tight mb-8"
          >
            {words.map((word, wordIndex) => (
              <div key={wordIndex} className="overflow-hidden inline-block mr-4">
                {word.split("").map((char, charIndex) => (
                  <motion.span
                    key={charIndex}
                    variants={item}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            ))}
          </motion.h1>

          {/* Subcopy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mb-12 leading-relaxed"
          >
            Upload any image to automatically extract camera settings, EXIF data, shooting details, and technical information. 
            Perfect for photographers, content creators, and technical analysis.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" asChild className="text-lg px-8 py-6">
              <a href="#playground">Try Extractor</a>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 gap-2">
              <Play className="h-5 w-5" />
              Watch demo
            </Button>
          </motion.div>

          {/* Example Camera Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-16"
          >
            <div className="bg-card border rounded-2xl p-6 max-w-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                  📸
                </div>
                <div>
                  <h3 className="font-semibold">Auto-extracted camera data</h3>
                  <p className="text-sm text-muted-foreground">Like this Sony ILCE-7S shot</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-muted/50 rounded-lg p-3 text-center">
                  <div className="font-semibold">70mm</div>
                  <div className="text-xs text-muted-foreground">Focal Length</div>
                </div>
                <div className="bg-muted/50 rounded-lg p-3 text-center">
                  <div className="font-semibold">f/2.8</div>
                  <div className="text-xs text-muted-foreground">Aperture</div>
                </div>
                <div className="bg-muted/50 rounded-lg p-3 text-center">
                  <div className="font-semibold">1/200s</div>
                  <div className="text-xs text-muted-foreground">Shutter</div>
                </div>
                <div className="bg-muted/50 rounded-lg p-3 text-center">
                  <div className="font-semibold">ISO100</div>
                  <div className="text-xs text-muted-foreground">ISO</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="flex flex-wrap gap-8 mt-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              Instant extraction
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-blue-500" />
              100% client-side
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-purple-500" />
              Privacy-first
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Pattern */}
      <style jsx>{`
        .bg-grid-pattern {
          background-image: 
            linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px);
          background-size: 64px 64px;
        }
      `}</style>
    </section>
  )
}
