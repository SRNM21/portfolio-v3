import { ExperienceItem } from "./ExperienceItem"
import type { ExperienceData } from "@/data/portfolio"

export function ExperienceSection({ experiences }: { experiences: ExperienceData[] }) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="flex flex-col gap-5 scroll-mt-20"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="experience-heading"
          className="font-heading text-lg font-semibold tracking-tight text-foreground"
        >
          Experience
        </h2>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {experiences.length} {experiences.length === 1 ? "role" : "roles"}
        </span>
      </div>

      <div className="flex flex-col gap-4">
        {experiences.map((experience) => (
          <ExperienceItem key={experience.id} experience={experience} />
        ))}
      </div>
    </section>
  )
}
