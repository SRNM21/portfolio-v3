"use client"

import { useMemo, useState } from "react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ProjectCard } from "./ProjectCard"
import type { ProjectData, ProjectType } from "@/data/portfolio"

type ProjectFilter = "All" | ProjectType

const FILTER_OPTIONS: ProjectFilter[] = ["All", "Website", "Mobile", "Desktop App"]

export function ProjectsSection({ projects }: { projects: ProjectData[] }) {
  const [filter, setFilter] = useState<ProjectFilter>("All")

  const filteredProjects = useMemo(() => {
    if (filter === "All") return projects
    return projects.filter((project) => project.type === filter)
  }, [filter, projects])

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="flex flex-col gap-5 scroll-mt-20"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-baseline justify-between gap-2.5 sm:justify-start">
          <h2
            id="projects-heading"
            className="font-heading text-lg font-semibold tracking-tight text-foreground"
          >
            Projects
          </h2>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {filter === "All"
              ? `${projects.length} total`
              : `${filteredProjects.length} of ${projects.length}`}
          </span>
        </div>

        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          spacing={0}
          value={filter}
          onValueChange={(value) => {
            if (value) setFilter(value as ProjectFilter)
          }}
          aria-label="Filter projects by platform"
          className="w-full overflow-x-auto sm:w-fit"
        >
          {FILTER_OPTIONS.map((option) => (
            <ToggleGroupItem
              key={option}
              value={option}
              className="h-9 flex-1 px-2 text-xs sm:h-7 sm:flex-initial sm:px-2.5 sm:text-[0.8rem]"
            >
              {option}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="flex flex-col gap-4">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
