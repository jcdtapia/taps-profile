import { container } from "@/components/sections/section";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { navLinks, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className={container}>
        <Separator className="bg-secondary-foreground/15" />
        <div className="flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-secondary-foreground/70">
            © {profile.copyrightYear} {profile.name}
          </p>
          <nav aria-label="Footer">
            <ul className="-mx-2 flex flex-wrap">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={cn(
                      buttonVariants({ variant: "link", size: "lg" }),
                      "text-sm text-secondary-foreground/70 hover:text-secondary-foreground",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
