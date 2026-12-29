import Link from "next/link";

export function SkipLink() {
  return (
    <Link className="sr-only focus-visible focus-visible:block">
      <a href="#main-content">Skip to main content</a>
    </Link>
  );
}