import { Link, NavLink } from "react-router-dom";


function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-2 text-teal-300"
      : "rounded-full px-3 py-2 text-slate-300 hover:bg-white/[0.04] hover:text-white";

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 md:flex-row md:items-center md:justify-between md:py-4 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center justify-center gap-2 sm:gap-3 md:justify-start">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-2xl border border-teal-300/30 bg-teal-400/10 text-xs font-black text-teal-300 shadow-lg shadow-teal-500/10 sm:h-9 sm:w-9 sm:text-sm">
            G9
          </span>
          <span className="min-w-0 truncate text-sm font-semibold tracking-wide text-white sm:text-base lg:text-lg">
            GROUP 9 - STARSBUCK
          </span>
        </Link>

        <div className="flex w-full min-w-0 items-center justify-center gap-2 text-xs font-medium sm:text-sm md:w-auto md:gap-4">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>

          <Link
            to="/analyze"
            className="rounded-full bg-teal-400 px-3 py-2 font-bold text-slate-950 shadow-lg shadow-teal-500/25 transition hover:bg-teal-300 sm:px-5 sm:py-2.5"
          >
            <span className="sm:hidden">Analyze</span>
            <span className="hidden sm:inline">Analyze Now</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
