import { Link, NavLink } from "react-router-dom";


function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-teal-300"
      : "text-slate-300 hover:text-white";

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-2xl border border-teal-300/30 bg-teal-400/10 text-xs font-black text-teal-300 shadow-lg shadow-teal-500/10 sm:h-9 sm:w-9 sm:text-sm">
            G9
          </span>
          <span className="min-w-0 truncate text-xs font-semibold tracking-wide text-white sm:text-base lg:text-lg">
            GROUP 9 - STARSBUCK
          </span>
        </Link>

        <div className="hidden items-center gap-7 text-sm font-medium md:flex">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/analyze" className={linkClass}>
            Analyze
          </NavLink>

          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>

          <Link
            to="/analyze"
            className="rounded-full bg-teal-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-teal-500/25 transition hover:bg-teal-300"
          >
            Analyze Now
          </Link>
        </div>

        <Link
          to="/analyze"
          className="shrink-0 rounded-full border border-teal-300/30 bg-teal-400/10 px-3 py-2 text-xs font-bold text-teal-200 sm:px-4 sm:text-sm md:hidden"
        >
          Analyze
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
