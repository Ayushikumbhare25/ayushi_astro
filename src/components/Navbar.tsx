// import { useState } from "react";
// import { Menu, X, Sparkles } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   const [open, setOpen] = useState(false);

// const token = localStorage.getItem("token");
// const user = JSON.parse(localStorage.getItem("user") || "{}");

//   return (
//     <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
//       <div className="container mx-auto flex items-center justify-between h-16 px-4">
//         <a href="/" className="flex items-center gap-2">
//           <Sparkles className="h-7 w-7 text-primary" />
//           <span className="font-heading text-xl font-bold text-foreground">Astrosky</span>
//         </a>

//        <div className="hidden md:flex items-center gap-8">
//   <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Home</a>
//   <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Features</a>
//   <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">FAQ</a>

//   {/*  PROFILE BUTTON */}
//   {token && user?.role === "Astrologer" && (
//     <Link to="/complete-profile">
//       <Button size="sm" variant="outline">Profile</Button>
//     </Link>
//   )}

//   <a href="/chat">
//     <Button size="sm">Start Chatting</Button>
//   </a>
// </div>

//         <button className="md:hidden" onClick={() => setOpen(!open)}>
//           {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//         </button>
//       </div>

//      {open && (
//   <div className="md:hidden bg-card border-b border-border px-4 pb-4 space-y-3">

//     <a href="#about" className="block text-sm text-muted-foreground">Home</a>
//     <a href="#features" className="block text-sm text-muted-foreground">Features</a>
//     <a href="#faq" className="block text-sm text-muted-foreground">FAQ</a>

//     {/*  PROFILE BUTTON */}
//     {token && user?.role === "Astrologer" && (
//       <Link to="/complete-profile">
//         <Button size="sm" className="w-full">Profile</Button>
//       </Link>
//     )}

//     <a href="/chat">
//       <Button size="sm" className="w-full">Start Chatting</Button>
//     </a>

//   </div>
// )}
//     </nav>
//   );
// };

// export default Navbar;
import { useState } from "react";
import { Menu, X, Sparkles, Bell, UserCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <nav
      className="
fixed
top-0
left-0
right-0
z-50
bg-white/80
backdrop-blur-md
border-b
border-gray-200
"
    >
      <div
        className="
max-w-7xl
mx-auto
h-20
px-8
flex
items-center
justify-between
"
      >
        {/* Left */}

        <Link
          to="/"
          className="
flex
items-center
gap-3
"
        >
          <div
            className="
w-11
h-11
rounded-2xl
bg-gradient-to-r
from-sky-600
to-sky-500
flex
items-center
justify-center
"
          >
            <Sparkles
              className="
text-white
h-5
w-5
"
            />
          </div>

          <div>
            <h2
              className="
font-bold
text-xl
"
            >
              Astrosky
            </h2>

            <p
              className="
text-xs
text-gray-500
"
            >
              AI Astrology
            </p>
          </div>
        </Link>

        {/* Desktop Links */}

        <div
          className="
hidden
md:flex
items-center
gap-10
"
        >
          <Link
            to="/"
            className="
text-sm
font-medium
hover:text-purple-600
transition
"
          >
            Home
          </Link>

          <Link
            to="/astrologer"
            className="
text-sm
font-medium
hover:text-purple-600
transition
"
          >
            Explore
          </Link>
{/* 
          <Link
            to="/psychic-dashboard"
            className="
text-sm
font-medium
hover:text-purple-600
transition
"
          >
            Messages
          </Link> */}

          <Link
            to="/wallet"
            className="
text-sm
font-medium
hover:text-purple-600
transition
"
          >
            Wallet
          </Link>
          {token && user?.role === "Astrologer" && (
  <Link
    to="/psychic-dashboard"
    className="
text-sm
font-medium
hover:text-purple-600
transition
"
  >
    Psychic Dashboard
  </Link>
 )} 
        </div>

        {/* Right */}

        <div
          className="
hidden
md:flex
items-center
gap-4
"
        >
          <button
            className="
w-10
h-10
rounded-full
bg-gray-100
flex
justify-center
items-center
hover:bg-purple-100
"
          >
            <Bell size={18} />
          </button>

          {/* {token && user?.role === "Astrologer" && ( */}
            <Link to="/profile-preview">

{user?.profilePhoto ? (

<img
src={user.profilePhoto}
className="
w-10
h-10
rounded-full
object-cover
cursor-pointer
"
/>

) : (

<UserCircle2
className="
w-9
h-9
text-sky-600
cursor-pointer
hover:scale-110
transition
"
/>

)}

</Link>
          {/* )} */}

          {/* <div
            className="
w-11
h-11
rounded-full
overflow-hidden
bg-gray-100
"
          >
            {user?.profilePhoto ? (
              <img
                src={user.profilePhoto}
                className="
w-full
h-full
object-cover
"
              />
            ) : (
              <UserCircle2
                className="
w-full
h-full
text-purple-600
"
              />
            )}
          </div> */}
        </div>

        {/* Mobile */}

        <button
          className="
md:hidden
"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}

      {open && (
        <div
          className="
md:hidden
bg-white
border-t
px-6
pb-6
space-y-4
"
        >
          <Link to="/" className="block">
            Home
          </Link>

          <Link to="/astrologers" className="block">
            Astrologers
          </Link>

          <Link to="/birth-chart" className="block">
            Birth Chart
          </Link>

          <Link to="/psychic-dashboard" className="block">
            Messages
          </Link>

          {token && user?.role === "Astrologer" && (
            <Link to="/complete-profile">
              <Button
                className="
w-full
"
              >
                Profile
              </Button>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
