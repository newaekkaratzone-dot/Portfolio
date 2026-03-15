import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-black/5 transition-all">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight text-black">
          NewZONE
        </Link>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-500">
          <Link href="#education" className="hover:text-black transition-colors">การศึกษา</Link>
          <Link href="#experience" className="hover:text-black transition-colors">ประสบการณ์</Link>
          <Link href="#works" className="hover:text-black transition-colors">ผลงาน</Link>
          <Link href="#contact" className="hover:text-black transition-colors">ติดต่อ</Link>
        </div>
      </div>
    </nav>
  );
}