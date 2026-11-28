import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { experience } from "@/data/portfolio";
import { Section } from "./section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Separator />
      <ol>
        {experience.map((job) => (
          <li key={job.company + job.period}>
            <div className="grid gap-2 py-6 sm:grid-cols-4 sm:gap-6">
              <p className="text-sm text-muted-foreground">{job.period}</p>
              <div className="sm:col-span-3">
                <h3 className="text-base font-semibold">
                  {job.role}{" "}
                  <span className="font-normal text-muted-foreground">
                    · {job.company}
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                  {job.summary}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <li key={tech}>
                      <Badge variant="secondary" className="h-6 px-2 text-xs">
                        {tech}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Separator />
          </li>
        ))}
      </ol>
    </Section>
  );
}
