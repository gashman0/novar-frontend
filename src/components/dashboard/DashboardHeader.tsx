
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Menu,
  UserRound,
  LogOut,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useMe } from "../../network/me/queries";
import { useLogout } from "../../network/auth/queries";

type DashboardHeaderProps = {
  onMenuClick: () => void;
};

const DashboardHeader = ({ onMenuClick }: DashboardHeaderProps) => {
  const { data: me } = useMe();
  const logoutMutation = useLogout();
  const navigate = useNavigate();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const firstName = me?.name?.trim().split(" ")[0] || "User";

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleProfileClick = () => {
    setIsDropdownOpen(false);
    navigate("/dashboard/settings");
  };

  const handleLogout = () => {
    if (logoutMutation.isPending) return;

    setIsDropdownOpen(false);
    logoutMutation.mutate();
  };

  return (
    <header className="flex min-h-20 w-full items-center justify-between border-b border-white/10 bg-[#160609] px-4 py-3 text-white sm:px-6 lg:px-8">

      {/* Left section */}
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="shrink-0 rounded-lg p-2 text-white/70 transition-colors hover:bg-white/5 hover:text-white md:hidden"
        >
          <Menu size={23} strokeWidth={1.8} />
        </button>

        {/* Welcome message */}
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold sm:text-xl">
            Welcome back, {firstName}
          </h1>

          <p className="mt-1 hidden text-sm text-white/50 sm:block">
            Here's an overview of your account.
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-5">

        {/* Profile dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen((previous) => !previous)}
            aria-expanded={isDropdownOpen}
            aria-haspopup="menu"
            className="flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-white/5 sm:gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#9B0F06] text-sm font-semibold text-white sm:h-10 sm:w-10">
              {firstName.charAt(0).toUpperCase()}
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-medium text-white">
                {firstName}
              </p>

              <p className="text-xs text-white/50">
                My Account
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-white/50 transition-transform duration-200 sm:block ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown menu */}
          {isDropdownOpen && (
            <div
              role="menu"
              className="absolute right-0 top-full z-50 mt-3 w-56 overflow-hidden rounded-xl border border-white/10 bg-[#211014] py-2 shadow-2xl shadow-black/30"
            >
              {/* User information */}
              <div className="border-b border-white/10 px-4 py-3">
                <p className="truncate text-sm font-semibold text-white">
                  {me?.name || "User"}
                </p>

                <p className="mt-1 truncate text-xs text-white/45">
                  {me?.email || ""}
                </p>
              </div>

              {/* Profile */}
              <button
                type="button"
                role="menuitem"
                onClick={handleProfileClick}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                <UserRound size={17} className="text-[#D53E0F]" />
                Profile
              </button>

              {/* Logout */}
              <div className="border-t border-white/10 pt-2">
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  disabled={logoutMutation.isPending}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-400 transition-colors hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {logoutMutation.isPending ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <LogOut size={17} />
                  )}

                  {logoutMutation.isPending
                    ? "Signing out..."
                    : "Sign out"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
