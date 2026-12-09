import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { TechBadge } from "./TechBadge"
import type { ExperienceData } from "@/data/portfolio"

export function ExperienceItem({ experience }: { experience: ExperienceData }) {
  return (
    <article>
      <Card>
        <CardHeader className="max-sm:flex max-sm:flex-col max-sm:items-stretch max-sm:gap-1.5">
          <CardTitle>
            <h3>{experience.role}</h3>
          </CardTitle>

          <CardDescription className="flex flex-col items-start gap-0.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-1">
            {experience.companyUrl ? (
              <a
                href={experience.companyUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                {experience.company}
              </a>
            ) : (
              <span className="font-medium text-foreground">{experience.company}</span>
            )}
            {experience.location && (
              <>
                <Separator orientation="vertical" className="hidden h-3 data-vertical:self-center sm:block" />
                <span>{experience.location}</span>
              </>
            )}
          </CardDescription>

          <CardAction className="max-sm:justify-self-start max-sm:pt-1">
            <time className="font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
              {experience.period}
            </time>
          </CardAction>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {experience.description}
          </p>

          {experience.achievements.length > 0 && (
            <ul className="flex flex-col gap-2 pl-4 text-sm leading-relaxed text-foreground/90 list-disc marker:text-muted-foreground/60 sm:gap-1.5">
              {experience.achievements.map((achievement, idx) => (
                <li key={idx}>{achievement}</li>
              ))}
            </ul>
          )}
        </CardContent>

        {experience.technologies.length > 0 && (
          <CardFooter className="flex-wrap gap-1.5">
            {experience.technologies.map((tech) => (
              <TechBadge key={tech}>{tech}</TechBadge>
            ))}
          </CardFooter>
        )}
      </Card>
    </article>
  )
}
