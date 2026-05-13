export default function ContactPage() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white px-6 py-20">
      <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-10">
        
        <h1 className="text-4xl font-bold text-cyan-400 mb-8">
          Contact Us
        </h1>

        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-black/40 border border-gray-700 rounded-xl px-4 py-3 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-black/40 border border-gray-700 rounded-xl px-4 py-3 outline-none"
          />

          <textarea
            rows={5}
            placeholder="Your Message"
            className="w-full bg-black/40 border border-gray-700 rounded-xl px-4 py-3 outline-none"
          />

          <button className="bg-cyan-500 hover:bg-cyan-600 transition px-6 py-3 rounded-xl font-semibold">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}