import Image from "next/image";

export default function HomePage() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white px-6 py-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        <div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Build Your
            <span className="text-cyan-400"> Creative Workspace</span>
          </h1>

          <p className="text-gray-300 mt-6 text-lg">
            PixelNest is a modern workspace inspired website with clean layouts,
            glassmorphism cards and responsive design.
          </p>

          <button className="mt-8 bg-cyan-500 hover:bg-cyan-600 transition px-6 py-3 rounded-xl font-semibold">
            Explore Now
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl overflow-hidden">
            <Image
              src="/images/hero.jpg"
              alt="Hero Image"
              width={700}
              height={400}
              className="w-full h-[250px] object-cover"
            />
          </div>

          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl overflow-hidden">
            <Image
              src="/images/workspace.jpg"
              alt="Workspace Image"
              width={700}
              height={400}
              className="w-full h-[250px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}