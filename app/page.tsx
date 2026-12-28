import { Suspense } from "react";
import { ProteomeBrowser } from "@/components/proteome-browser";

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex h-dvh items-center justify-center text-sm text-muted-foreground">
          Loading catalog…
        </div>
      }
    >
      <ProteomeBrowser />
    </Suspense>
  );
}
