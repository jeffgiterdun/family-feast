"use client";

import { useState } from "react";

type ApiResponse =
  | {
      meals?: Array<{
        name: string;
        description: string;
        ingredients: string[];
        steps: string[];
      }>;
      shoppingList?: string[];
      budgetSummary?: string;
      raw?: string;
    }
  | { error: string };

import type { ReactElement } from "react";

export default function SuggestionTester(): ReactElement {
  const [preferences, setPreferences] = useState("");
  const [dislikes, setDislikes] = useState("");
  const [pantry, setPantry] = useState("");
  const [budget, setBudget] = useState<number>(100);
  const [period, setPeriod] = useState<"daily" | "weekly">("weekly");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent): Promise<void> {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preferences, dislikes, pantry, budget, period }),
      });
      const data = (await response.json()) as ApiResponse;
      if (!response.ok) {
        const message = (data as { error?: string }).error || "Request failed";
        throw new Error(message);
      }
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-2xl p-4 border rounded-lg bg-white/50 dark:bg-black/20">
      <form onSubmit={handleSubmit} className="grid gap-3">
        <div className="grid gap-1">
          <label className="text-sm font-medium">Preferences</label>
          <input
            className="px-3 py-2 rounded border bg-white text-black"
            placeholder="e.g., loves chicken, pasta, vegetarian options"
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
          />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Dislikes</label>
          <input
            className="px-3 py-2 rounded border bg-white text-black"
            placeholder="e.g., mushrooms, very spicy foods"
            value={dislikes}
            onChange={(e) => setDislikes(e.target.value)}
          />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Pantry (comma-separated)</label>
          <input
            className="px-3 py-2 rounded border bg-white text-black"
            placeholder="e.g., rice, beans, tomato sauce, chicken breast"
            value={pantry}
            onChange={(e) => setPantry(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-1">
            <label className="text-sm font-medium">Budget (USD)</label>
            <input
              type="number"
              className="px-3 py-2 rounded border bg-white text-black"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              min={0}
            />
          </div>
          <div className="grid gap-1">
            <label className="text-sm font-medium">Period</label>
            <select
              className="px-3 py-2 rounded border bg-white text-black"
              value={period}
              onChange={(e) => setPeriod(e.target.value as "daily" | "weekly")}
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>
        </div>
        <button
          type="submit"
          className="mt-2 h-10 rounded bg-black text-white px-4 disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Generating..." : "Get suggestions"}
        </button>
      </form>

      {error && (
        <p className="mt-4 text-red-600 text-sm" role="alert">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-6">
          {"error" in result ? (
            <p className="text-red-600 text-sm">{result.error}</p>
          ) : result.meals ? (
            <div className="grid gap-4">
              <h3 className="text-lg font-semibold">Meals</h3>
              <ul className="grid gap-3">
                {result.meals.map((meal, idx) => (
                  <li key={idx} className="p-3 border rounded">
                    <div className="font-medium">{meal.name}</div>
                    <div className="text-sm opacity-80">{meal.description}</div>
                    <div className="mt-2 text-sm">
                      <div className="font-medium">Ingredients</div>
                      <ul className="list-disc ml-6">
                        {meal.ingredients.map((ing, i) => (
                          <li key={i}>{ing}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-2 text-sm">
                      <div className="font-medium">Steps</div>
                      <ol className="list-decimal ml-6">
                        {meal.steps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </li>
                ))}
              </ul>
              {result.shoppingList && result.shoppingList.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold">Shopping List</h3>
                  <ul className="list-disc ml-6">
                    {result.shoppingList.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              {result.budgetSummary && (
                <p className="text-sm opacity-80">{result.budgetSummary}</p>
              )}
            </div>
          ) : result.raw ? (
            <pre className="mt-4 whitespace-pre-wrap text-sm p-3 border rounded bg-gray-50">
              {result.raw}
            </pre>
          ) : null}
        </div>
      )}
    </div>
  );
}


