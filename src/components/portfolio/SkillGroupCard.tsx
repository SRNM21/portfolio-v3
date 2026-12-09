import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { TechBadge } from "./TechBadge"
import type { SkillCategoryData } from "@/data/portfolio"

export function SkillGroupCard({
  category,
  className,
}: {
  category: SkillCategoryData
  className?: string
}) {
  return (
    <article className={cn("h-full", className)}>
      <Card className="h-full">
        <CardHeader>
          <CardTitle>
            <h3>{category.category}</h3>
          </CardTitle>
          <CardDescription className="text-xs leading-relaxed">
            {category.description}
          </CardDescription>
          <CardAction>
            <Badge variant="secondary" className="font-mono tabular-nums">
              {category.skills.length}
            </Badge>
          </CardAction>
        </CardHeader>

        <CardFooter className="flex-1 flex-wrap content-start items-start gap-1.5">
          {category.skills.map((skill) => (
            <TechBadge key={skill}>{skill}</TechBadge>
          ))}
        </CardFooter>
      </Card>
    </article>
  )
}
