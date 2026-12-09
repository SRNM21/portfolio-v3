import { SkillGroupCard } from "./SkillGroupCard"
import type { SkillCategoryData } from "@/data/portfolio"

export function SkillsSection({
  skillCategories,
}: {
  skillCategories: SkillCategoryData[]
}) {
  const totalSkills = skillCategories.reduce((sum, group) => sum + group.skills.length, 0)
  const hasOddTail = skillCategories.length % 2 === 1

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="flex flex-col gap-5 scroll-mt-20"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="skills-heading"
          className="font-heading text-lg font-semibold tracking-tight text-foreground"
        >
          Skills
        </h2>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {totalSkills} skills
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skillCategories.map((category, index) => {
          const isLastOdd = hasOddTail && index === skillCategories.length - 1
          return (
            <SkillGroupCard
              key={category.category}
              category={category}
              className={isLastOdd ? "sm:col-span-2" : undefined}
            />
          )
        })}
      </div>
    </section>
  )
}
