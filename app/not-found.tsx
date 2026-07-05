import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050706] px-6 text-white">
      <div className="text-center">

        <h1 className="text-8xl font-extrabold text-green-500">
          404
        </h1>

        <h2 className="mt-6 text-4xl font-bold">
          Workout Not Found 💪
        </h2>

        <p className="mx-auto mt-4 max-w-md text-white/60">
          The page you are looking for doesn't exist or has been moved.
        </p>

        <Link
          href="/"
          className="mt-10 inline-block rounded-full bg-green-500 px-8 py-4 font-semibold text-black transition hover:bg-green-400"
        >
          Back To Home
        </Link>

      </div>
    </main>
  );
}