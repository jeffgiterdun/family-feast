import SuggestionTester from "@/components/SuggestionTester";
import type { ReactElement } from "react";

export default function TestPage(): ReactElement {
  return (
    <main className="min-h-screen p-8 sm:p-16 grid gap-8">
      <div className="grid gap-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Suggestion Tester</h1>
        <p className="opacity-80">Use this page to verify your OpenAI key is working.</p>
      </div>
      <SuggestionTester />
    </main>
  );
}


