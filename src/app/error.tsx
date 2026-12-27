"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="w cv"><h1>Something went wrong</h1><p>The page did not load properly.</p><p><button type="button" className="btn" onClick={reset}>Try again</button></p></div>;
}
