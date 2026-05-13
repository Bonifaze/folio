import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ink text-parchment">
      <div className="text-center space-y-6">
        <h1 className="font-display text-8xl font-bold text-gradient-warm">404</h1>
        <p className="text-stone text-lg">This page wandered off the map.</p>
        <Link href="/" className="btn-primary inline-flex">
          Go Home
        </Link>
      </div>
    </div>
  );
}
