import Link from "next/link"

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full flex items-center justify-between px-8 py-3 bg-white/60 backdrop-blur-lg border-b border-white/20 shadow-md z-50">
        <div>
            <h2 className="text-3xl font-bold text-red-600 tracking-wide">Restaurant</h2>
        </div>
        <div className="flex gap-6 text-lg font-medium">
            <Link href="/" className="text-gray-700 hover:text-red-600 hover:underline transition">Home</Link>
            <Link href="/menus" className="text-gray-700 hover:text-red-600 hover:underline transition">Menu</Link>
            <Link href="/contact" className="text-gray-700 hover:text-red-600 hover:underline transition">Contact</Link>
        </div>
    </nav>
  )
}
export default Navbar