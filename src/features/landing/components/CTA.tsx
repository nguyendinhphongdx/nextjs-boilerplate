import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="border-t">
      <div className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Skip the setup. Ship the product.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Clone, install, and you have auth, theming, forms, and a typed data
          layer up before lunch.
        </p>
        <div className="mt-8 flex justify-center">
          <Button asChild size="lg" className="gap-2">
            <Link href="/register">
              Start now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
