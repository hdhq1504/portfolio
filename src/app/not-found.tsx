import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-x flex min-h-svh flex-col justify-center gap-6">
      <h1 className="text-5xl leading-none font-semibold tracking-tight md:text-8xl">
        Page not found
      </h1>
      <p className="text-lg">
        <Link href="/" className="link">
          Go to the home page
        </Link>
      </p>
    </div>
  );
}
