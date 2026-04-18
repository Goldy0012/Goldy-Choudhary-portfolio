import PromptingIsAllYouNeed from "../prompting"
import { ProjectsSection } from "@/components/projects-section"
import { ProjectsScroll } from "@/components/projects-scroll"
import { ContactSection } from "@/components/contact-section"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="h-screen relative z-0 overflow-hidden">
        <div className="absolute inset-0">
          <PromptingIsAllYouNeed />
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
          <a
            href="#projects"
            className="animate-bounce bg-white dark:bg-slate-800 p-2 w-10 h-10 ring-1 ring-slate-900/5 dark:ring-slate-200/20 shadow-lg rounded-full flex items-center justify-center"
          >
            <svg
              className="w-6 h-6 text-violet-500"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </a>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen bg-black py-20 px-4 relative z-10">
        <div className="container mx-auto">
          <ProjectsSection />
        </div>
      </section>

      {/* Projects Scroll Section */}
      <section className="bg-black py-20 px-4 relative z-10 overflow-hidden">
        <div className="container mx-auto">
          <ProjectsScroll />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen bg-black py-20 px-4 relative z-10">
        <div className="container mx-auto">
          <ContactSection />
        </div>
      </section>

      <Footer />
    </div>
  )
}

