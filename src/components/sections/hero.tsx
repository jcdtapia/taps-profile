import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { profile, socials } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import Link from "next/link";
import { container } from "./section";

export function Hero() {
  return (
    <section id="top" className="py-20 sm:py-28">
      <div className={container}>
        <Badge variant="outline" className="mb-6 h-7 gap-2 px-3 text-xs">
          <span className="size-2 rounded-full bg-primary" />
          {profile.availability}
        </Badge>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Hi, I&apos;m {profile.name}.
        </h1>
        <p className="mt-3 text-xl text-muted-foreground sm:text-2xl">
          {profile.role}
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/80">
          {profile.intro}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="#contact" className={buttonVariants({ size: "xl" })}>
            <Mail data-icon="inline-start" />
            Contact me
          </Link>
          <a
            href={profile.resumeUrl}
            className={buttonVariants({ variant: "secondary", size: "xl" })}
          >
            <Download data-icon="inline-start" />
            Download CV
          </a>
        </div>

        <ul className="mt-6 -ml-2 flex flex-wrap">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "lg" }),
                  "text-sm text-muted-foreground hover:text-foreground",
                )}
              >
                {s.label}
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
