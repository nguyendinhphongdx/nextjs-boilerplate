import {
  Boxes,
  Code2,
  Layers,
  PaintBucket,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface Feature {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface StackItem {
  name: string;
  tag: string;
}

export const FEATURES: Feature[] = [
  {
    id: "stack",
    icon: Layers,
    title: "Modern stack",
    description:
      "Next.js 16 (App Router), React 19, Tailwind 4, and TypeScript 5 on current defaults.",
  },
  {
    id: "ui",
    icon: PaintBucket,
    title: "shadcn/ui (Radix)",
    description:
      "Every component is in your repo, themeable via CSS variables, and accessible by default.",
  },
  {
    id: "data",
    icon: Boxes,
    title: "Server + client state",
    description:
      "TanStack Query for server cache and Zustand for client state without Context boilerplate.",
  },
  {
    id: "auth",
    icon: ShieldCheck,
    title: "Auth flow ready",
    description:
      "Login, register, forgot/reset password, and verify email wired to a typed axios client.",
  },
  {
    id: "perf",
    icon: Zap,
    title: "Fast local dev",
    description:
      "Next.js dev server defaults with a small, replaceable project structure.",
  },
  {
    id: "dx",
    icon: Code2,
    title: "Type-first",
    description:
      "Strict TS, conventions for shared, feature, and API types, plus runtime validation with zod.",
  },
];

export const STACK: StackItem[] = [
  { name: "Next.js", tag: "16" },
  { name: "React", tag: "19" },
  { name: "Tailwind CSS", tag: "4" },
  { name: "shadcn/ui", tag: "Radix Nova" },
  { name: "TanStack Query", tag: "5" },
  { name: "Zustand", tag: "5" },
  { name: "react-hook-form", tag: "7" },
  { name: "zod", tag: "4" },
  { name: "next-themes", tag: "0.4" },
];
