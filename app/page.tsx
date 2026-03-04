import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100">
      <main className="max-w-6xl mx-auto px-6 py-20">
        
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center gap-6">
          <h1 className="text-5xl font-bold tracking-tight">
            Welcome to My Website 🚀
          </h1>

          <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            I build modern, fast, and scalable web applications using Next.js
            and Tailwind CSS.
          </p>

          <div className="flex gap-4 mt-4">
            <a
              href="/about"
              className="px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black font-medium hover:opacity-80 transition"
            >
              Learn More
            </a>

            <a
              href="/contact"
              className="px-6 py-3 rounded-full border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
            >
              Contact Me
            </a>
          </div>
        </section>

        {/* Features Section */}
        <section className="grid md:grid-cols-3 gap-8 mt-24">
          <div className="p-6 rounded-xl bg-white dark:bg-zinc-900 shadow">
            <h3 className="text-xl font-semibold mb-2">⚡ Fast</h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Optimized performance using modern web technologies.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white dark:bg-zinc-900 shadow">
            <h3 className="text-xl font-semibold mb-2">🎨 Modern</h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Clean and minimal UI built with Tailwind CSS.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white dark:bg-zinc-900 shadow">
            <h3 className="text-xl font-semibold mb-2">🔒 Secure</h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Best practices for authentication and data protection.
            </p>
          </div>
        </section>

      </main>
    </div>
  );
}