import { Sparkles } from "lucide-react";
import { SITE } from "@/lib/seo";

export function BrandPanel() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background">
      <div className="absolute inset-0 [background:radial-gradient(circle_at_30%_20%,oklch(var(--primary)/0.08),transparent_60%)]" />
      <div className="relative flex h-full flex-col justify-between p-12">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="text-lg font-semibold tracking-tight">{SITE.name}</span>
        </div>

        <div className="space-y-4 max-w-md">
          <h2 className="text-3xl font-semibold tracking-tight leading-tight">
            {SITE.tagline}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {SITE.description}
          </p>
        </div>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {SITE.name}
        </p>
      </div>
    </div>
  );
}
