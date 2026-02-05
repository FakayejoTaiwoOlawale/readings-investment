export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 text-sm text-gray-600 text-center">
        <p>
          © {new Date().getFullYear()} Readings Investment. All rights reserved.
        </p>
        <p className="mt-2">
          SEC Licensed | CAC Registered | Investments carry risk.
        </p>
      </div>
    </footer>
  );
}
