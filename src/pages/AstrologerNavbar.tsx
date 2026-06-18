import {
  LayoutDashboard,
  MessageCircle,
  Wallet,
  Users,
  User,
  Settings,
  LogOut,
  Bell,
  Sparkles,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const AstrologerNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const links = [
    {
      title: "Dashboard",
      path: "/psychic-dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Sessions",
      path: "/astrologer-dashboard",
      icon: Users,
    },
    // {
    //   title: "Messages",
    //   path: "/messages",
    //   icon: MessageCircle,
    // },
    {
      title: "Wallet",
      path: "/wallet",
      icon: Wallet,
    },
    {
      title: "Users",
      path: "/astrologer",
      icon: Users,
    },
    // {
    //   title: "Profile",
    //   path: "/profile-preview",
    //   icon: User,
    // },
    // {
    //   title: "Settings",
    //   path: "/settings",
    //   icon: Settings,
    // },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">

      <div className="max-w-[1600px] mx-auto h-20 px-8 flex items-center justify-between">

        {/* Logo */}

        <Link
          to="/psychic-dashboard"
          className="flex items-center gap-3"
        >
          <div className="w-11 h-11 rounded-xl bg-sky-600 flex items-center justify-center">

            <Sparkles className="text-white w-5 h-5" />

          </div>

          <div>

            <h2 className="font-bold text-xl text-gray-900">
              Astrosky
            </h2>

            <p className="text-xs text-gray-500">
              Psychic Dashboard
            </p>

          </div>

        </Link>

        {/* Navigation */}

        <div className="hidden lg:flex items-center gap-2">

          {links.map((item) => {
            const Icon = item.icon;

            const active = location.pathname === item.path;

            return (
              <Link
                key={item.title}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition

                ${
                  active
                    ? "bg-sky-600 text-white"
                    : "text-gray-600 hover:bg-sky-50 hover:text-sky-600"
                }`}
              >
                <Icon size={18} />
                {item.title}
              </Link>
            );
          })}
        </div>

        {/* Right */}

        <div className="flex items-center gap-4">

          {/* Notification */}

          <button className="relative w-11 h-11 rounded-full bg-gray-100 hover:bg-sky-50 flex items-center justify-center transition">

            <Bell
              size={18}
              className="text-gray-600"
            />

            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />

          </button>

          {/* Profile */}

          <Link to="/profile-preview">

            {user?.profilePhoto ? (

              <img
                src={user.profilePhoto}
                className="w-11 h-11 rounded-full object-cover border border-gray-200"
              />

            ) : (

              <div className="w-11 h-11 rounded-full bg-sky-100 flex items-center justify-center">

                <User className="text-sky-600" />

              </div>

            )}

          </Link>

          {/* Logout */}

          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
};

export default AstrologerNavbar;