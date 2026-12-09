import { Globe, Smartphone, Monitor, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { TechBadge } from "./TechBadge"
import type { ProjectData } from "@/data/portfolio"

export function ProjectCard({ project }: { project: ProjectData }) {
  const [leadHighlight, ...additionalHighlights] = project.highlights

  return (
    <article>
      <Card>
        <CardHeader>
          <CardTitle>
            <h3>{project.title}</h3>
          </CardTitle>

          <CardAction className="flex flex-wrap items-center gap-1.5 max-sm:col-start-1 max-sm:row-start-2 max-sm:justify-self-start max-sm:pt-1">
            <Badge variant="secondary">
              {project.type === "Mobile" ? (
                <Smartphone data-icon="inline-start" aria-hidden="true" />
              ) : project.type === "Desktop App" ? (
                <Monitor data-icon="inline-start" aria-hidden="true" />
              ) : (
                <Globe data-icon="inline-start" aria-hidden="true" />
              )}
              {project.type}
            </Badge>

            <Badge variant="outline">{project.scope}</Badge>
          </CardAction>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          {leadHighlight && (
            <p className="text-sm leading-relaxed text-foreground/90">
              {leadHighlight}
            </p>
          )}

          {additionalHighlights.length > 0 && (
            <ul className="flex flex-col gap-2 pl-4 text-sm leading-relaxed text-muted-foreground list-disc marker:text-muted-foreground/50 sm:gap-1.5">
              {additionalHighlights.map((highlight, idx) => (
                <li key={idx}>{highlight}</li>
              ))}
            </ul>
          )}

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {project.liveUrl && (
                <Button variant="outline" size="xs" className="h-8 px-2.5 sm:h-6 sm:px-2" asChild>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer noopener">
                    <ExternalLink data-icon="inline-start" aria-hidden="true" />
                    Live demo
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button variant="outline" size="xs" className="h-8 px-2.5 sm:h-6 sm:px-2" asChild>
                  <a href={project.githubUrl} target="_blank" rel="noreferrer noopener">
                    <ExternalLink data-icon="inline-start" aria-hidden="true" />
                    Source
                  </a>
                </Button>
              )}
            </div>
          )}
        </CardContent>

        {project.tags.length > 0 && (
          <CardFooter className="flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <TechBadge key={tag}>{tag}</TechBadge>
            ))}
          </CardFooter>
        )}
      </Card>
    </article>
  )
}
