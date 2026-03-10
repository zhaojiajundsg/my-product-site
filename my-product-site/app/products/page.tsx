export default function ProductsPage() {
  const products = [
    {
      name: "Classic Bag",
      price: "£49",
      description: "A simple and elegant everyday bag.",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Minimal Watch",
      price: "£89",
      description: "A clean and modern watch for daily wear.",
      image:
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Leather Wallet",
      price: "£35",
      description: "Compact leather wallet with a premium feel.",
      image:
        "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-black">
      <section className="max-w-6xl mx-auto px-6 py-16">
        <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-4">
          Our Products
        </p>

        <h1 className="text-4xl md:text-5xl font-semibold mb-4">
          Explore the collection
        </h1>

        <p className="text-gray-600 mb-10 max-w-2xl leading-8">
          This is your product showcase page. Later, we can turn each product
          into its own detail page and add inquiry, cart, and payment features.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className="overflow-hidden rounded-2xl border bg-white"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h2 className="text-xl font-semibold">{product.name}</h2>
                  <span className="text-gray-500">{product.price}</span>
                </div>

                <p className="text-gray-600 leading-7 mb-5">
                  {product.description}
                </p>

                <button className="rounded-full border border-black px-4 py-2 text-sm">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}