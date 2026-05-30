import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-4">
      <span className="text-6xl">🐾</span>
      <h1 className="font-heading text-2xl font-bold">Page not found</h1>
      <p className="text-muted-foreground">
        That page doesn&apos;t exist — but we can help with the important stuff.
      </p>
      <Link
        to="/"
        className="rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:bg-primary/90 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
