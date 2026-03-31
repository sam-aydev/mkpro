import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
      <Link href={"/"}>
        <div className="text-2xl font-black tracking-tighter flex items-center gap-2">
          <div className="w-fit text-black px-3 bg-brand-orange rounded-lg rotate-3">
            MKPRO
          </div>
        </div>
      </Link>

      <div className="space-x-3 ">
        <Link
          href="/signup"
          className="bg-brand-orange text-white px-6 py-2 rounded-full font-bold hover:bg-white hover:text-black transition-all"
        >
          Sign Up
        </Link>
        <Link
          href="/login"
          className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-brand-orange hover:text-white transition-all"
        >
          Sign In
        </Link>
      </div>
    </nav>
  );
}
