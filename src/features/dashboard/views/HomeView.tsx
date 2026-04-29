"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/features/auth";

export function HomeView() {
  const { user } = useAuth();

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back{user?.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}.
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here&apos;s a quick overview of your workspace.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Today</CardDescription>
            <CardTitle className="text-3xl tabular-nums">0</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Items created in the last 24 hours.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>This week</CardDescription>
            <CardTitle className="text-3xl tabular-nums">0</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Activity since Monday.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>All time</CardDescription>
            <CardTitle className="text-3xl tabular-nums">0</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Total items in your workspace.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
