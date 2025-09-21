import Link from "next/link";

export default function Header() {
  return (
    <header className=" py-4">
      <div className="container mx-auto flex justify-between items-center px-6">
        <h1 className="text-xl font-bold">Aroy</h1>
        <nav className="space-x-6">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/portfolio" className="hover:underline">Portfolio</Link>
          <Link href="/blog" className="hover:underline">Blog</Link>
        </nav>
      </div>
    </header>
  );
}
