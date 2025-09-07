import { Playground } from "@/components/playground"
import { Navbar } from "@/components/navbar"

export default function PlaygroundPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <Playground />
      </main>
    </div>
  )
}
