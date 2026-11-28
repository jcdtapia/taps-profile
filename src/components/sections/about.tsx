import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { about } from "@/data/portfolio";
import { Fragment } from "react";
import { Section } from "./section";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-4 text-base leading-relaxed text-foreground/80 md:col-span-2">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <Card className="text-sm">
          <CardContent>
            <dl className="space-y-3">
              {about.facts.map((f, i) => (
                <Fragment key={f.label}>
                  {i > 0 && <Separator />}
                  <div>
                    <dt className="text-xs text-muted-foreground">{f.label}</dt>
                    <dd className="mt-0.5 font-medium">{f.value}</dd>
                  </div>
                </Fragment>
              ))}
            </dl>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
