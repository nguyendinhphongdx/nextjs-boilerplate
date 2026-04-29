import { Badge } from "@/components/ui/badge";
import { STACK } from "../data/content";

export function Stack() {
  return (
    <section id="stack" className="border-t">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Stack
          </h2>
          <p className="mt-3 text-muted-foreground">
            Latest stable versions across the board. No patched forks, no
            mystery monorepo.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {STACK.map((item) => (
            <Badge key={item.name} variant="outline" className="gap-2 py-1.5">
              <span className="font-medium">{item.name}</span>
              <span className="text-muted-foreground">{item.tag}</span>
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
