export default function Book() {
  return (
    <main className="pt-32 max-w-5xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-6">Book a Call</h2>
      <iframe
        src="https://cal.com/your-username"
        className="w-full h-[700px] rounded-xl border border-white/10"
      />
    </main>
  );
}