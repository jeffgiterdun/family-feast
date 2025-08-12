export default function CalendarPage() {
  return (
    <main className="min-h-screen py-10 grid gap-4">
      <h1 className="text-2xl font-bold">Calendar</h1>
      <p className="opacity-80">Coming soon: month/week view to plan meals around events.</p>
      <div className="mt-2">
        <a
          href="https://calendar.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded bg-blue-600 text-white px-4 py-2 hover:bg-blue-700"
        >
          Open Google Calendar
        </a>
      </div>
    </main>
  );
}


