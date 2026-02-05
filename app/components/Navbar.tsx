import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-semibold">
          Readings Investment
        </Link>

        <div className="space-x-6 text-sm">
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link
            href="/book-call"
            className="bg-gray-900 text-white px-4 py-2 rounded-md"
          >
            Book a Call
          </Link>
        </div>
      </div>
    </nav>
  );
}
