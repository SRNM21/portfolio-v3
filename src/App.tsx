import { TooltipProvider } from "@/components/ui/tooltip"
import { Separator } from "@/components/ui/separator"
import { Toaster } from "@/components/ui/sonner"
import { Navbar } from "@/components/portfolio/Navbar"
import { ProfileHeader } from "@/components/portfolio/ProfileHeader"
import { ExperienceSection } from "@/components/portfolio/ExperienceSection"
import { ProjectsSection } from "@/components/portfolio/ProjectsSection"
import { SkillsSection } from "@/components/portfolio/SkillsSection"
import { Footer } from "@/components/portfolio/Footer"
import { ScrollToTop } from "@/components/portfolio/ScrollToTop"
import { NotFound } from "@/components/portfolio/NotFound"
import { portfolioData } from "@/data/portfolio"

export function App() {
  const path = window.location.pathname.replace(/\/+$/, "")
  if (path !== "" && path !== "/index.html") {
    return <NotFound />
  }

  return (
    <TooltipProvider delayDuration={200}>
      <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/10">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>

        <Navbar socials={portfolioData.profile.socials} />

        <div className="mx-auto flex max-w-2xl flex-col gap-8 px-4 py-8 sm:gap-10 sm:px-6 sm:py-10 md:py-14">
          <ProfileHeader profile={portfolioData.profile} />

          <Separator />

          <main id="main-content" className="flex flex-col gap-10 sm:gap-12">
            <ExperienceSection experiences={portfolioData.experiences} />

            <Separator />

            <ProjectsSection projects={portfolioData.projects} />

            <Separator />

            <SkillsSection skillCategories={portfolioData.skillCategories} />
          </main>

          <Footer name={portfolioData.profile.name} />
        </div>

        <ScrollToTop />
        <Toaster position="bottom-right" />
      </div>
    </TooltipProvider>
  )
}

export default App
