import Link from "next/link"

// components/Navbar.tsx
export const Navbar = () => {
  // navigation logic, menu toggle

  return (
    <header className="bg-white border-b shadow-sm">
      <div className="container mx-auto flex justify-between items-center py-4">
        <div className="text-xl font-bold text-black">9stack</div>
        <nav className="space-x-4">
          <Link href="/" className="text-gray-700">Home</Link>
          <Link href="/services" className="text-gray-700">Services</Link>
          <Link href="/why-us" className="text-gray-700">Why Us</Link>
          <Link href="/projects" className="text-gray-700">Projects</Link>
        </nav>
      </div>
    </header>
  )
}
