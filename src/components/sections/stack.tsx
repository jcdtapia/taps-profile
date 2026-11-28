import { Badge } from "@/components/ui/badge";
import { exploring, skillGroups } from "@/data/portfolio";
import { Section } from "./section";

/** Skills on the secondary (30%) band. */
export function Stack() {
  return (
    <Section id="stack" title="Skills & tools" tone="secondary">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-sm font-medium text-secondary-foreground/60">
              {group.title}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Badge
                    variant="outline"
                    className="h-7 border-secondary-foreground/20 bg-transparent px-2.5 text-xs text-secondary-foreground"
                  >
                    {item}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="text-sm font-medium text-secondary-foreground/60">
            Currently exploring
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {exploring.map((item) => (
              <li key={item}>
                {/* default badge = primary (10% loud) */}
                <Badge className="h-7 px-2.5 text-xs">{item}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
