import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";
import { Section } from "./section";

export function Work() {
  return (
    <Section id="work" title="Selected work">
      <ul className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.title}>
            <Card className="h-full transition-shadow [--card-spacing:--spacing(6)] hover:ring-2 hover:ring-primary">
              <CardHeader>
                <CardDescription>
                  {project.year} · {project.role}
                </CardDescription>
                <CardTitle className="text-lg font-semibold">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <p className="text-sm leading-relaxed text-foreground/80">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Badge variant="outline" className="h-6 px-2 text-xs">
                        {tag}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    className={buttonVariants({ variant: "outline", size: "lg" })}
                  >
                    Live
                    <ArrowUpRight data-icon="inline-end" />
                  </a>
                )}
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    className={buttonVariants({ variant: "ghost", size: "lg" })}
                  >
                    Code
                    <ArrowUpRight data-icon="inline-end" />
                  </a>
                )}
              </CardFooter>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
