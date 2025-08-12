import { CalendarIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { ClipboardDocumentCheckIcon } from "@heroicons/react/24/solid";

export default function Home() {
  return (
    <main className="min-h-[70vh] py-10 grid gap-8">
      <section className="grid gap-2">
        <h1 className="text-3xl font-bold text-pink-700">Welcome to Family Feast</h1>
        <p className="opacity-90">
          Plan family meals, track pantry inventory, control budget, and share events.
        </p>
      </section>
      <section className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        <a href="/plan" className="p-5 border rounded-lg hover:bg-orange-50 bg-white/80 shadow-sm flex items-start gap-3">
          <SparklesIcon className="h-6 w-6 text-orange-500" />
          <div>
            <div className="font-semibold">Meal Planner</div>
            <div className="opacity-80 text-sm">Curate meals your family likes, powered by AI.</div>
          </div>
        </a>
        <a href="/pantry" className="p-5 border rounded-lg hover:bg-green-50 bg-white/80 shadow-sm flex items-start gap-3">
          <ClipboardDocumentCheckIcon className="h-6 w-6 text-green-600" />
          <div>
            <div className="font-semibold">Pantry</div>
            <div className="opacity-80 text-sm">Track what you have in pantry, fridge, and freezer.</div>
          </div>
        </a>
        <a href="/budget" className="p-5 border rounded-lg hover:bg-yellow-50 bg-white/80 shadow-sm flex items-start gap-3">
          <span className="h-6 w-6 rounded-full bg-yellow-400 inline-block" />
          <div>
            <div className="font-semibold">Budget</div>
            <div className="opacity-80 text-sm">Set weekly/daily budgets and monitor spend.</div>
          </div>
        </a>
        <a href="/calendar" className="p-5 border rounded-lg hover:bg-blue-50 bg-white/80 shadow-sm flex items-start gap-3">
          <CalendarIcon className="h-6 w-6 text-blue-600" />
          <div>
            <div className="font-semibold">Calendar</div>
            <div className="opacity-80 text-sm">Plan meals around events.</div>
          </div>
        </a>
        <a href="/events" className="p-5 border rounded-lg hover:bg-purple-50 bg-white/80 shadow-sm flex items-start gap-3">
          <span className="h-6 w-6 rounded-full bg-purple-500 inline-block" />
          <div>
            <div className="font-semibold">Events</div>
            <div className="opacity-80 text-sm">Invite guests for potlucks and coordinate dishes.</div>
          </div>
        </a>
        <a href="/test" className="p-5 border rounded-lg hover:bg-rose-50 bg-white/80 shadow-sm flex items-start gap-3">
          <SparklesIcon className="h-6 w-6 text-rose-500" />
          <div>
            <div className="font-semibold">AI Tester</div>
            <div className="opacity-80 text-sm">Try the suggestions API quickly.</div>
          </div>
        </a>
      </section>
    </main>
  );
}
