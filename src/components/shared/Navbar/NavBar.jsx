import { NavLink } from "react-router";

function NavBar() {
  return (
    <div className="w-full bg-white border-b border-[#E9E9E9] px-20 py-4 flex flex-col md:flex-row gap-2 md:gap-0 items-center justify-between">
      {/* Logo */}
      <a href="/">
        <img src="/Images/logo/logo.png" alt="" />
      </a>
      {/* Nav Links */}
      <div
        id="navLink"
        className="flex items-center gap-8 text-[1rem] text-[#64748B] font-semibold"
      >
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-white bg-[#244D3F] px-4 py-3 rounded" : ""
          }
        >
          <button className="flex items-center gap-1 hover:underline hover:cursor-pointer">
            <i className="fa-solid fa-house"></i>
            <span>Home</span>
          </button>
        </NavLink>

        <NavLink
          to="/timeline"
          className={({ isActive }) =>
            isActive ? "text-white bg-[#244D3F] px-4 py-3 rounded" : ""
          }
        >
          <button className="flex items-center gap-1 hover:underline hover:cursor-pointer">
            <i className="fa-regular fa-clock"></i>
            <span>Timeline</span>
          </button>
        </NavLink>

        <NavLink
          to="/stats"
          className={({ isActive }) =>
            isActive ? "text-white bg-[#244D3F] px-4 py-3 rounded" : ""
          }
        >
          <button className="flex items-center gap-1 hover:underline hover:cursor-pointer">
            <i className="fa-solid fa-chart-line"></i>
            <span>Stats</span>
          </button>
        </NavLink>
      </div>
    </div>
  );
}

export default NavBar;
