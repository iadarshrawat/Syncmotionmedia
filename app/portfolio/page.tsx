export default function Portfolio() {
  return (
    <main className="pt-32 max-w-6xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-8">Our Work</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className="h-48 bg-white/5 rounded-xl flex items-center justify-center">
            Video Placeholder
          </div>
        ))}
      </div>
    </main>
  );
}