"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const scrollToSection = (id: string) => {
    if (typeof window === "undefined") return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-white text-stone-900">
      {/* Simple Header */}
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="text-lg font-semibold tracking-wide text-stone-900">
            Gao Tea
          </Link>

          <nav className="hidden gap-8 text-sm md:flex">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-stone-600 transition hover:text-stone-900"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("zero-waste")}
              className="text-stone-600 transition hover:text-stone-900"
            >
              Sustainability
            </button>
            <button
              onClick={() => scrollToSection("effortless")}
              className="text-stone-600 transition hover:text-stone-900"
            >
              Effortless
            </button>
            <button
              onClick={() => scrollToSection("early-access")}
              className="text-stone-600 transition hover:text-stone-900"
            >
              Early Access
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="px-6 pb-20 pt-20 lg:px-8 lg:pt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-4 inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-700 text-sm font-semibold text-white">
                G
              </div>
              <span className="text-sm uppercase tracking-[0.2em] text-stone-500">
                Gao Tea
              </span>
            </div>

            <h1 className="mb-6 text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
              Zero Waste. Zero Effort. Pure Pu&apos;er Tea.
            </h1>

            <p className="mb-8 max-w-xl text-xl leading-8 text-stone-600">
              One small piece of concentrated tea paste makes a full cup —
              perfect for sharing or enjoying alone.
            </p>

            <div className="mb-10 border-y border-stone-200 py-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="mb-1 text-2xl font-semibold text-green-700">G</div>
                  <div className="text-xs text-stone-500">Gentle Taste</div>
                </div>
                <div>
                  <div className="mb-1 text-2xl font-semibold text-green-700">A</div>
                  <div className="text-xs text-stone-500">Authentic Tea</div>
                </div>
                <div>
                  <div className="mb-1 text-2xl font-semibold text-green-700">O</div>
                  <div className="text-xs text-stone-500">Organic to Trust</div>
                </div>
              </div>
              <p className="mt-4 text-center text-sm italic text-stone-500">
                Gentle taste, mindful moments
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection("zero-waste")}
                className="inline-flex items-center rounded-full bg-stone-900 px-6 py-3 text-white transition hover:bg-stone-800"
              >
                Discover Gao Tea
              </button>

              <button
                onClick={() => scrollToSection("early-access")}
                className="inline-flex items-center rounded-full border border-stone-900 px-6 py-3 text-stone-900 transition hover:bg-stone-100"
              >
                Join Early Access
              </button>
            </div>
          </div>

          <div className="relative h-[500px] lg:h-[600px]">
            <img
              src="https://images.unsplash.com/photo-1769919296021-b5c371d423da?auto=format&fit=crop&w=1200&q=80"
              alt="Gao Tea"
              className="h-full w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-green-50 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {[
              { value: "0", label: "Waste" },
              { value: "0", label: "Microplastics" },
              { value: "0", label: "Effort" },
              { value: "100%", label: "Authentic Tea" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="mb-2 text-4xl font-semibold text-green-700 lg:text-5xl">
                  {stat.value}
                </div>
                <div className="text-sm uppercase tracking-[0.2em] text-stone-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zero Waste Section */}
      <section id="zero-waste" className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="relative h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1762622815282-6b33abbbf32c?auto=format&fit=crop&w=1200&q=80"
                alt="Green tea leaves"
                className="h-full w-full rounded-3xl object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-green-700">
              Sustainability
            </div>

            <h2 className="mb-6 text-4xl font-semibold leading-tight md:text-5xl">
              Tea Without Waste
            </h2>

            <div className="space-y-6">
              {[
                "No tea bags",
                "No microplastics",
                "No discarded leaves",
                "Production by-products repurposed as natural fertiliser",
              ].map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <div className="mt-2.5 h-2 w-2 flex-shrink-0 rounded-full bg-green-700" />
                  <p className="text-lg text-stone-600">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-stone-200 pt-8">
              <p className="text-lg italic text-stone-800">
                &quot;A circular approach to tea — from leaf to soil.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Effortless Section */}
      <section id="effortless" className="bg-stone-50 px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 text-center">
            <div className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-green-700">
              Effortless
            </div>
            <h2 className="mb-6 text-4xl font-semibold leading-tight md:text-5xl">
              Authentic Tea. Instantly.
            </h2>
          </div>

          <div className="mb-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "One Small Piece", desc: "Makes a full cup" },
              { title: "No Brewing", desc: "No equipment required" },
              { title: "Anywhere", desc: "Home, office, or on the go" },
              { title: "Modern Life", desc: "Ideal for fast-paced living" },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200">
                <h3 className="mb-2 text-xl font-semibold text-stone-900">{item.title}</h3>
                <p className="text-stone-600">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="relative h-[400px] lg:h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=1200&q=80"
              alt="Glass of Pu'er tea"
              className="h-full w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mindful Lifestyle */}
      <section id="mindful" className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">
          <div>
            <div className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-green-700">
              Mindful Living
            </div>
            <h2 className="mb-6 text-4xl font-semibold leading-tight md:text-5xl">
              A Thoughtful Addition to Daily Life
            </h2>

            <div className="space-y-6">
              {[
                "Traditionally appreciated for moments of calm",
                "Smooth, steady character for mindful enjoyment",
                "Great for sharing with friends or enjoying alone",
                "A clean alternative to sugary drinks",
              ].map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <div className="mt-2.5 h-2 w-2 flex-shrink-0 rounded-full bg-green-700" />
                  <p className="text-lg text-stone-600">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1594368247420-00c4447881d2?auto=format&fit=crop&w=1200&q=80"
              alt="Sharing tea with friends"
              className="h-full w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Craft & Purity */}
      <section id="craft" className="bg-green-50 px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="relative h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1719852255246-898f965e04e4?auto=format&fit=crop&w=1200&q=80"
                alt="Artisan tea"
                className="h-full w-full rounded-3xl object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-green-700">
              Craft &amp; Purity
            </div>

            <h2 className="mb-6 text-4xl font-semibold leading-tight md:text-5xl">
              Crafted with Care
            </h2>

            <div className="mb-8 space-y-6">
              {[
                "Small-batch, low-temperature extraction",
                "No additives, no sugar, no artificial flavoring",
                "Preserves the authentic character of Pu'er tea",
              ].map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <div className="mt-2.5 h-2 w-2 flex-shrink-0 rounded-full bg-green-700" />
                  <p className="text-lg text-stone-600">{item}</p>
                </div>
              ))}
            </div>

            <Link
              href="/craft"
              className="inline-flex items-center rounded-full border border-stone-900 px-6 py-3 text-stone-900 transition hover:bg-stone-100"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Heritage */}
      <section id="heritage" className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">
          <div>
            <div className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-green-700">
              Heritage
            </div>

            <h2 className="mb-6 text-4xl font-semibold leading-tight md:text-5xl">
              An Ancient Art, Reimagined Responsibly
            </h2>

            <p className="text-xl leading-8 text-stone-600">
              Gao Tea is concentrated Pu&apos;er tea paste, crafted from
              centuries-old techniques. One small piece makes a full cup,
              offering a mindful tea experience while respecting sustainability
              and modern lifestyles.
            </p>
          </div>

          <div className="relative h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1572766736431-e4640ff4da3f?auto=format&fit=crop&w=1200&q=80"
              alt="Traditional tea culture"
              className="h-full w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Early Access */}
      <section id="early-access" className="bg-green-700 px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-4xl font-semibold leading-tight text-white md:text-5xl">
            Experience Gao Tea — Without the Waste
          </h2>

          <p className="mb-12 text-xl text-white/80">
            Join our founding circle for early access and launch updates.
          </p>

          {submitted ? (
            <div className="rounded-3xl bg-white px-8 py-12">
              <p className="text-xl text-stone-900">
                Thank you for joining! We&apos;ll be in touch soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className="rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-white placeholder-white/60 outline-none transition focus:border-white/40"
                />
                <input
                  type="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className="rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-white placeholder-white/60 outline-none transition focus:border-white/40"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-white px-12 py-4 font-medium text-green-700 transition hover:bg-white/90 md:w-auto"
              >
                Join the Founding Circle
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white px-6 py-12 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-lg font-semibold tracking-wide text-stone-900">
            Gao Tea
          </div>
          <p className="text-sm text-stone-500">
            © 2026 Gao Tea. Crafted in London with care.
          </p>
        </div>
      </footer>
    </main>
  );
}