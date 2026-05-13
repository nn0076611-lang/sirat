import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-black/70 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <h1 className="text-2xl font-bold text-cyan-400">
          PixelNest
        </h1>

        <div className="flex items-center gap-6 text-white">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>

      </nav>
    </header>
  );
}