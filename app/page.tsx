import { Header } from "@/components/ui/header/Header"
import { PagePreloader } from "@/components/ui/PagePreloader"
import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { Skills } from "@/components/sections/Skills"
import { Projects } from "@/components/sections/Projects"
import { Contact } from "@/components/sections/Contact"
import { Footer } from "@/components/ui/footer/Footer"
import { Experience } from "@/components/sections/Experience"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <PagePreloader />
      <Header />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      
      <Footer />
    </div>
  )
}
