"use client"

import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is my data private and secure?",
    answer: "Absolutely. FrameMark is privacy-first by design. Your images and bookmarks are stored locally in your browser by default. We never see or store your content on our servers unless you explicitly choose to use cloud sync features in paid plans."
  },
  {
    question: "What image formats are supported?",
    answer: "FrameMark supports all common image formats including JPG, PNG, GIF, WebP, and SVG. We also support high-resolution images and will automatically optimize display performance while maintaining annotation accuracy."
  },
  {
    question: "Can I export my bookmarks and annotations?",
    answer: "Yes! You can export all your bookmarks as JSON files, which include the image reference, all bookmark data, and metadata. This ensures you can always access your work and share it with others, even without FrameMark."
  },
  {
    question: "How does the sharing feature work?",
    answer: "In Pro and Team plans, you can generate secure sharing links for your annotated images. Recipients can view and interact with bookmarks without needing an account. Team plans also include real-time collaboration features."
  },
  {
    question: "Is there a limit to the number of bookmarks?",
    answer: "No, there's no limit to the number of bookmarks you can add to an image. Performance is optimized to handle hundreds of bookmarks smoothly, with smart rendering for the best experience."
  },
  {
    question: "Can I use FrameMark offline?",
    answer: "Yes! FrameMark works completely offline. Since everything runs in your browser with local storage, you can continue working on your annotations without an internet connection."
  },
  {
    question: "How does team collaboration work?",
    answer: "Team plans include real-time collaboration where multiple users can add and edit bookmarks simultaneously. You'll see live cursors, instant updates, and comment threads. Perfect for design reviews and feedback sessions."
  },
  {
    question: "Can I integrate FrameMark with other tools?",
    answer: "We're building integrations with popular tools like Figma, Notion, Slack, and Jira. These will be available in Pro and Team plans. You can also use our API (Team plans) to build custom integrations."
  },
  {
    question: "What happens if I cancel my subscription?",
    answer: "You can always export your data before canceling. After cancellation, you'll revert to the Free plan, keeping all local functionality. Cloud sync and collaboration features will be disabled, but your local data remains accessible."
  },
  {
    question: "Is there a mobile app?",
    answer: "FrameMark is a web application that works great on mobile browsers. It's fully responsive and touch-optimized. We're considering native mobile apps based on user feedback."
  }
]

export function FAQ() {
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Frequently asked questions
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about FrameMark
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-card border rounded-2xl p-8">
            <h3 className="text-xl font-semibold mb-4">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Can't find the answer you're looking for? Please chat with our friendly team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">
                Contact Support
              </button>
              <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background border border-input hover:bg-accent hover:text-accent-foreground h-10 py-2 px-4">
                Join Community
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
