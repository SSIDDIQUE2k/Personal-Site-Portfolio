import Link from "next/link";
export default function NotFound() {
  return <div className="w cv"><h1>Page not found</h1><p>This page has moved or never existed.</p><p><Link className="btn" href="/">Go to the home page</Link></p></div>;
}
