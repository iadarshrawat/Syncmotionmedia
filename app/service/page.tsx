export default function Services() {
  const services = [
    "Short‑form editing (Reels, Shorts)",
    "Long‑form YouTube editing",
    "Thumbnail design",
    "Social media strategy",
    "Color grading",
    "Motion graphics"
  ];

  return (
    <main className="pt-32 max-w-6xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-8">Our Services</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map(s => (
          <div key={s} className="p-6 border border-white/10 rounded-xl">
            {s}
          </div>
        ))}
      </div>
    </main>
  );
}