import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { AnimatedTitle } from "@/components/animated-title"

export default function ProjectsPage() {
  const projects = [
    {
      id: "campusfund",
      title: "Campus Fund",
      description: "The ultimate student crowdfunding platform where ideas become reality. Launch your campaign, join the community, and let's build something epic together.",
      image: "/CampusFund.png",
      link: "https://campus-fund-eta.vercel.app/"
    },
    {
      id: "noobs-united",
      title: "🎮 Noobs United 🎮",
      description: "> Plan your day with the crew — location, time, game & snacks. All in one place.",
      image: "/NOOBSUNITED.png",
      link: "https://noobs-unites.vercel.app/"
    },
    {
      id: "medinutri",
      title: "Medi Nutri",
      description: "Smart Medication Management System — A connected healthcare platform that ensures patients never miss a dose, while keeping caregivers and doctors informed in real-time.",
      image: "/MediNutri.png",
      link: "https://medinutri-tracker.vercel.app/"
    },
    {
      id: "secureauth",
      title: "Secure Auth",
      description: "SecureAuth Powered by C++ Backend",
      image: "/SecureAuth.png",
      link: ""
    },
  ]

  return (
    <div className="flex flex-col min-h-screen relative bg-black pt-32 overflow-x-hidden">
      <Navbar />

      {/* Ambient gold glow background blobs */}
      <div
        className="pointer-events-none absolute top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full opacity-10"
        style={{ background: "radial-gradient(ellipse, #FFD700 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-5"
        style={{ background: "radial-gradient(ellipse, #FFD700 0%, transparent 70%)" }}
      />

      <main className="flex-grow container mx-auto px-4 z-10 py-10">
        <div className="w-full md:w-[50%] flex justify-center items-center mx-auto mb-16">
          <AnimatedTitle title="PROJECTS" />
        </div>

        <div className="text-center mb-20 px-4">
          <p
            className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-4"
            style={{
              fontFamily: "'Bebas Neue', 'Impact', sans-serif",
              background: "linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            THINGS I'VE BUILT.
          </p>
          <p className="text-xl text-gray-400 font-light tracking-widest uppercase" style={{ fontFamily: "'Courier New', monospace" }}>
            Code turning into reality.
          </p>
        </div>

        <div className="flex flex-col gap-12 max-w-5xl mx-auto mb-20">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative group rounded-2xl p-6 border border-yellow-900/40 bg-slate-950 overflow-hidden flex flex-col md:flex-row gap-8 items-center transition-all duration-300 hover:border-yellow-700/50"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(255,215,0,0.06) 0%, transparent 70%)" }}
              />

              {/* Gold corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                <div
                  className="absolute top-0 right-0 w-8 h-8 opacity-50 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(135deg, transparent 50%, rgba(255,215,0,0.3) 50%)" }}
                />
              </div>

              {/* Project Image */}
              <div className="w-full md:w-[45%] h-[250px] md:h-[300px] relative rounded-lg overflow-hidden border border-yellow-800/30">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Project Info */}
              <div className="w-full md:w-[55%] flex flex-col items-start gap-4 z-10 px-2 md:px-4">
                <h3 className="text-4xl font-black text-white uppercase tracking-tight" style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}>
                  {project.title}
                </h3>
                <p className="text-gray-400 text-base leading-relaxed">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-4">
                  {project.link && (
                    <Link 
                      href={project.link}
                      className="text-xs uppercase tracking-[0.2em] px-8 py-3 rounded-full border border-yellow-800/60 text-yellow-500 hover:text-yellow-950 hover:bg-yellow-500 transition-all duration-300 no-underline bg-[rgba(255,215,0,0.04)] font-bold group"
                      style={{ fontFamily: "'Courier New', monospace" }}
                    >
                      View Project <span className="inline-block transition-transform group-hover:translate-x-1 ml-1">→</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
