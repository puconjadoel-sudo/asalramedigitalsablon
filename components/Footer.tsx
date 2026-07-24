export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-800 py-12 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:flex sm:items-center sm:justify-between">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} <span className="text-white font-bold">ASALRAME DIGITAL SABLON</span>. All rights reserved.
        </p>
        <div className="mt-4 sm:mt-0 text-xs text-zinc-500 space-x-4">
          <span>Sablon DTF</span>
          <span>•</span>
          <span>Jersey Sublimasi</span>
          <span>•</span>
          <span>Plastisol</span>
          <span>•</span>
          <span>Bordir Komputer</span>
        </div>
      </div>
    </footer>
  );
}