export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-4">
            New Collection
          </p>

          <h1 className="text-5xl md:text-7xl font-semibold leading-tight">
            A modern website to showcase your products beautifully
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-xl leading-8">
            Present your brand, highlight your collection, and build a clean
            online presence now. You can add cart and payment features later.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="/products"
              className="inline-flex items-center rounded-full bg-black px-6 py-3 text-white"
            >
              View Products
            </a>

            <a
              href="/about"
              className="inline-flex items-center rounded-full border border-black px-6 py-3"
            >
              About Brand
            </a>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80"
            alt="Brand showcase"
            className="w-full h-[520px] object-cover rounded-3xl"
          />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-3 gap-6">
        <div className="rounded-2xl border p-6">
          <h2 className="text-xl font-semibold mb-3">Clean Brand Image</h2>
          <p className="text-gray-600 leading-7">
            Create a polished first impression with a modern homepage and
            product-focused layout.
          </p>
        </div>

        <div className="rounded-2xl border p-6">
          <h2 className="text-xl font-semibold mb-3">Ready to Grow</h2>
          <p className="text-gray-600 leading-7">
            Start with a showcase site today, then expand into a full ecommerce
            experience later.
          </p>
        </div>

        <div className="rounded-2xl border p-6">
          <h2 className="text-xl font-semibold mb-3">Fast and Flexible</h2>
          <p className="text-gray-600 leading-7">
            Built with Next.js so your site stays fast, modern, and easy to
            improve over time.
          </p>
        </div>
      </section>
    </main>
  );
}