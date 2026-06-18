// import { useEffect, useState } from "react";
// import {
//   Wallet,
//   MessageCircle,
//   Star,
//   Users,
//   Clock,
//   Radio,
//   Activity,
//   ArrowUpRight,
//   DollarSign,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { getCurrentAstrologer, updateStatus } from "@/api/auth";
// import Navbar from "@/components/Navbar";
// import AstrologerNavbar from "./AstrologerNavbar";

// const PsychicDashboard = () => {
//   const [available, setAvailable] = useState(true);
//   const [astrologer, setAstrologer] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const navigate = useNavigate();

//   const sessions = [
//     {
//       name: "Sophia",
//       type: "Chat",
//       duration: "20 min",
//       earning: "₹40",
//     },

//     {
//       name: "Ariana",
//       type: "Call",
//       duration: "15 min",
//       earning: "₹70",
//     },

//     {
//       name: "Nora",
//       type: "Chat",
//       duration: "30 min",
//       earning: "₹60",
//     },
//   ];

//   useEffect(() => {
//     const fetchAstrologer = async () => {
//       setLoading(true);
//       try {
//         const data = await getCurrentAstrologer();
//         setAstrologer(data);
//        setAvailable(
//   data?.isAvailable !== undefined
//     ? data.isAvailable
//     : data?.status === "Online"
// );
//       } catch (err) {
//         console.error("Failed to load astrologer profile:", err);
//         setError("Unable to load your profile right now.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAstrologer();
//   }, []);

//   const handleToggleAvailability = async () => {
//     const token = localStorage.getItem("token");
//     if (!token) return;
//     const newStatus = available ? "Offline" : "Online";
//     setAvailable(!available);

//     try {
//       await updateStatus(newStatus, token);
//       setAstrologer((prev: any) =>
//         prev ? { ...prev, status: newStatus } : prev,
//       );
//     } catch (err) {
//       console.error("Failed to update status:", err);
//       setAvailable((prev) => !prev);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#F7FCFE] flex items-center justify-center">
//         Loading your psychic dashboard...
//       </div>
//     );
//   }

//   return (
//     <>
//       <AstrologerNavbar />

//       <div className="min-h-screen bg-[#F7FCFE] flex">
//         <div className="flex-1 p-10">
//           <div className="flex justify-between items-center">
//             <div>
//               <h1
//                 className="
// text-4xl
// font-bold
// text-[#062A47]
// "
//               >
//                 Welcome back
//                 {astrologer?.displayName ? `, ${astrologer.displayName}` : ""}{" "}
//                 👋
//               </h1>

//               <p
//                 className="
// text-[#6C879A]
// mt-2
// "
//               >
//                 {astrologer?.bio ||
//                   "Manage your sessions, pricing, and profile details."}
//               </p>
//             </div>

//             <div
//               className="
// bg-white
// rounded-2xl
// p-3
// shadow-sm
// border
// border-[#E3EDF2]
// "
//             >
//               <div>
//                 <p className="font-small text-[#062A47]">Status</p>

//                 <p className="text-sm text-[#6C879A]">
//                   {available ? "Accepting sessions" : "Currently unavailable"}
//                 </p>
//               </div>

//               <button
//                 onClick={handleToggleAvailability}
//                 className={`

// relative
// w-[60px]
// h-[28px]
// rounded-full
// mt-4
// transition

// ${available ? "bg-green-500" : "bg-gray-400"}

// `}
//               >
//                 <div
//                   className={`

// absolute
// top-[2px]
// w-6
// h-6
// rounded-full
// bg-white
// transition

// ${available ? "left-[33px]" : "left-[2px]"}

// `}
//                 />
//               </button>
//             </div>
//           </div>

//           {error ? (
//             <div className="mt-4 p-4 rounded-2xl bg-red-50 text-red-700 border border-red-200">
//               {error}
//             </div>
//           ) : null}

//           <div className="grid grid-cols-[1fr_320px] gap-6 mt-10">
//             <div className="bg-white rounded-[30px] border border-[#E3EDF2] p-6 shadow-sm">
//               <div className="flex gap-5 items-center">
//                 <div className="w-24 h-24 rounded-full overflow-hidden border border-[#E3EDF2] bg-[#F7FCFE]">
//                   <img
//                     src={
//                       astrologer?.profilePhoto ||
//                       "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//                     }
//                     alt={astrologer?.displayName || "Psychic profile"}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <div>
//                   <p className="text-sm text-[#6C879A]">Astrologer profile</p>
//                   <h2 className="text-2xl font-bold text-[#062A47] mt-1">
//                     {astrologer?.displayName || "Your profile"}
//                   </h2>
//                   <p className="text-sm text-[#6C879A] mt-2">
//                     {astrologer?.experience ||
//                       "Add your experience and specialties to attract more clients."}
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-6">
//                 <p className="text-sm text-[#6C879A]">Bio</p>
//                 <p className="text-[#062A47] mt-2">
//                   {astrologer?.bio ||
//                     "Your bio will appear here once you publish your profile."}
//                 </p>
//               </div>

//               <div className="mt-6">
//                 <p className="text-sm text-[#6C879A]">Specializations</p>
//                 <div className="mt-3 flex flex-wrap gap-2">
//                   {(astrologer?.specializations || []).length > 0 ? (
//                     astrologer.specializations.map((skill: any) => (
//                       <span
//                         key={skill}
//                         className="px-3 py-1 rounded-full bg-[#EAF6FB] text-[#0F8BB8] text-sm"
//                       >
//                         {skill}
//                       </span>
//                     ))
//                   ) : (
//                     <span className="text-sm text-[#6C879A]">
//                       No specializations added yet.
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="bg-white rounded-[30px] border border-[#E3EDF2] p-6 shadow-sm">
//               <p className="text-sm text-[#6C879A]">Rates</p>
//               <div className="mt-4 space-y-3 text-[#062A47]">
//                 <p>Chat: ₹{astrologer?.chatPrice ?? 0}/min</p>
//                 <p>Voice: ₹{astrologer?.voicePrice ?? 0}/min</p>
//                 <p>Video: ₹{astrologer?.videoPrice ?? 0}/min</p>
//               </div>
//               <div className="mt-6 border-t border-[#E3EDF2] pt-5">
//                 <p className="text-sm text-[#6C879A]">Availability</p>
//                 <p className="mt-2 text-[#062A47]">
//                   {astrologer?.status || (available ? "Online" : "Offline")}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-4 gap-6 mt-10">
//             {/* {[
//               ["Wallet", "₹6,450", Wallet],
//               [
//                 "Sessions",
//                 astrologer?.activeChatCount?.toString() ?? "28",
//                 Clock,
//               ],
//               ["Rating", astrologer?.rating?.toFixed(1) ?? "4.9", Star],
//               [
//                 "Languages",
//                 astrologer?.languages?.length?.toString() ?? "124",
//                 Users,
//               ],
//             ].map(([title, value, Icon]: any) => (
//               <div
//                 key={title}
//                 className="
// bg-white
// rounded-[30px]
// p-6
// border
// border-[#E3EDF2]
// shadow-sm
// hover:-translate-y-2
// transition
// "
//               >
//                 <div className="flex justify-between">
//                   <div>
//                     <p className="text-[#6C879A]">{title}</p>

//                     <h2
//                       className="
// text-3xl
// font-bold
// text-[#062A47]
// mt-3
// "
//                     >
//                       {value}
//                     </h2>
//                   </div>

//                   <div
//                     className="
// w-14
// h-14
// rounded-2xl
// bg-[#EAF6FB]
// flex
// items-center
// justify-center
// "
//                   >
//                     <Icon
//                       className="
// h-6
// w-6
// text-[#0F8BB8]
// "
//                     />
//                   </div>
//                 </div>
//               </div>
//             ))} */}
//               {/* <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition">
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-gray-500 text-sm">Live Sessions</p>

//               <h2 className="text-3xl font-bold mt-3">
//                 {astrologer?.activeChatCount ?? 8}
//               </h2>

//               <p className="text-slate-500 text-sm mt-4">3 clients waiting</p>
//             </div>

//             <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">
//               <Radio className="text-blue-600" />
//             </div>
//           </div>
//         </div> */}
        
        

//           </div>

//           <div
//             className="
// grid
// grid-cols-[1fr_450px]
// gap-6
// mt-8
// "
//           >
//             <div
//               className="
// bg-white
// rounded-[30px]
// border
// border-[#E3EDF2]
// p-8
// shadow-sm
// "
//             >
//               <h2
//                 className="
// text-xl
// font-bold
// text-[#062A47]
// "
//               >
//                 Earnings Analytics
//               </h2>

//               <div
//                 className="
// mt-8
// h-[250px]
// rounded-2xl
// bg-[#EAF6FB]
// flex
// items-center
// justify-center
// text-[#6C879A]
// "
//               >
//                 Analytics Chart
//               </div>
//             </div>

//             <div
//               className="
// bg-white
// rounded-[30px]
// border
// border-[#E3EDF2]
// p-8
// shadow-sm
// "
//             >
//               <h2
//                 className="
// text-xl
// font-bold
// text-[#062A47]
// "
//               >
//                 Recent Sessions
//               </h2>

//               <div className="mt-6 space-y-5">
//                 {sessions.map((session, index) => (
//                   <div
//                     key={index}
//                     className="
// flex
// justify-between
// items-center
// p-4
// rounded-2xl
// bg-[#F7FCFE]
// "
//                   >
//                     <div className="flex gap-4 items-center">
//                       <div
//                         className="
// w-12
// h-12
// rounded-full
// bg-[#0F8BB8]
// text-white
// flex
// items-center
// justify-center
// font-bold
// "
//                       >
//                         {session.name.charAt(0)}
//                       </div>

//                       <div>
//                         <p className="font-medium text-[#062A47]">
//                           {session.name}
//                         </p>

//                         <p className="text-sm text-[#6C879A]">
//                           {session.type} • {session.duration}
//                         </p>
//                       </div>
//                     </div>

//                     <p className="text-green-500 font-semibold">
//                       {session.earning}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       {/* ================= OVERVIEW ================= */}

//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-8 mt-8 pb-8">
//         {/* Earnings */}

//         <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition">
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-gray-500 text-sm">Total Earnings</p>

//               <h2 className="text-3xl font-bold text-slate-900 mt-3">
//                 ₹{astrologer?.walletBalance ?? "12,450"}
//               </h2>

//               <p className="text-green-600 text-sm mt-4 flex items-center gap-2">
//                 <ArrowUpRight size={16} />
//                 +18% this month
//               </p>
//             </div>

//             <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
//               <DollarSign className="text-green-600" />
//             </div>
//           </div>
//         </div>

//         {/* Live Sessions */}

//         <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition">
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-gray-500 text-sm">Live Sessions</p>

//               <h2 className="text-3xl font-bold mt-3">
//                 {astrologer?.activeChatCount ?? 8}
//               </h2>

//               <p className="text-slate-500 text-sm mt-4">3 clients waiting</p>
//             </div>

//             <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">
//               <Radio className="text-blue-600" />
//             </div>
//           </div>
//         </div>

//         {/* Rating */}

//         <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition">
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-gray-500 text-sm">Rating</p>

//               <h2 className="text-3xl font-bold mt-3">
//                 ⭐ {astrologer?.rating?.toFixed(1) ?? "4.9"}
//               </h2>

//               <p className="text-slate-500 text-sm mt-4">240 Reviews</p>
//             </div>

//             <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center">
//               <Star className="text-yellow-500" />
//             </div>
//           </div>
//         </div>

//         {/* Availability */}

//         <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition">
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-gray-500 text-sm">Availability</p>

//               <h2
//                 className={`text-3xl font-bold mt-3 ${
//                   available ? "text-green-600" : "text-red-500"
//                 }`}
//               >
//                 {available ? "Online" : "Offline"}
//               </h2>

//               <p className="text-slate-500 text-sm mt-4">
//                 Accepting new sessions
//               </p>
//             </div>

//             <div
//               className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
//                 available ? "bg-green-100" : "bg-red-100"
//               }`}
//             >
//               <Activity
//                 className={available ? "text-green-600" : "text-red-600"}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default PsychicDashboard;
import { useState } from "react";

import {

Sparkles,
Wallet,
Star,
Calendar,
Clock,
TrendingUp,
Users,
MessageCircle,
Bell,
Activity

} from "lucide-react";

import AstrologerNavbar from "./AstrologerNavbar";

import { Button } from "@/components/ui/button";

const PsychicDashboard=()=>{

const [available,setAvailable]=useState(true);

return(

<>

<AstrologerNavbar/>

<div className="relative min-h-screen pt-20 pb-14 overflow-hidden">

{/* Background */}

<div

className="absolute inset-0 bg-cover bg-center"

style={{

backgroundImage:"url('/images/astrology-bg.jpg')"

}}

/>

<div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]"/>

<div className="absolute -top-20 -left-20 w-[350px] h-[350px] bg-sky-300/20 rounded-full blur-[120px]"/>

<div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-cyan-300/20 rounded-full blur-[120px]"/>

<div className="relative z-10 max-w-7xl mx-auto px-6">

{/* HERO */}

<div

className="

bg-white/85

backdrop-blur-md

rounded-[36px]

border

border-white

shadow-xl

overflow-hidden

"

>

<div className="grid lg:grid-cols-[1.3fr_0.7fr]">

{/* Left */}

<div className="p-12">

<div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full">

<Sparkles size={16}/>

Psychic Dashboard

</div>

<h1

className="

text-5xl

font-bold

text-slate-900

mt-8

leading-tight

"

>

Welcome Back,

<br/>

Ayushi 👋

</h1>

<p

className="

text-slate-500

text-lg

mt-6

leading-8

max-w-xl

"

>

Manage your consultations, monitor earnings,
track appointments and stay connected
with your clients from one place.

</p>

<div className="flex gap-5 mt-10">

<Button

className="

bg-gradient-to-r

from-sky-600

to-cyan-600

rounded-xl

px-8

"

>

<MessageCircle className="mr-2 h-4 w-4"/>

Messages

</Button>

<Button

variant="outline"

className="rounded-xl px-8"

>

Profile

</Button>

</div>

</div>

{/* Right */}

<div

className="

bg-gradient-to-br

from-sky-600

to-cyan-600

text-white

p-10

relative

overflow-hidden

"

>

<div className="absolute right-0 top-0 w-40 h-40 rounded-full bg-white/10"/>

<div className="absolute left-0 bottom-0 w-32 h-32 rounded-full bg-white/10"/>

<div className="relative">

<div className="flex justify-between items-center">

<h2 className="text-2xl font-bold">

Availability

</h2>

<button

onClick={()=>setAvailable(!available)}

className={`

relative

w-14

h-8

rounded-full

transition

${

available

?

"bg-green-400"

:

"bg-white/30"

}

`}

>

<div

className={`

absolute

top-1

w-6

h-6

bg-white

rounded-full

transition

${

available

?

"left-7"

:

"left-1"

}

`}

/>

</button>

</div>

<div className="mt-10">

<p className="text-sky-100">

Today's Earnings

</p>

<h2 className="text-5xl font-bold mt-3">

₹2,540

</h2>

</div>

<div className="grid grid-cols-2 gap-6 mt-10">

<div>

<p className="text-sky-100">

Sessions

</p>

<h3 className="text-3xl font-semibold mt-2">

18

</h3>

</div>

<div>

<p className="text-sky-100">

Rating

</p>

<h3 className="text-3xl font-semibold mt-2">

4.9★

</h3>

</div>

</div>

</div>

</div>

</div>

</div>
{/* Analytics */}

<div className="mt-12">

<div className="flex items-center justify-between">

<div>

<h2 className="text-3xl font-bold text-slate-900">

Dashboard Overview

</h2>

<p className="text-slate-500 mt-2">

Track your daily performance and business insights.

</p>

</div>

<Button
variant="outline"
className="rounded-xl"
>

View Report

</Button>

</div>

<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">

{[

{

title:"Today's Earnings",

value:"₹2,540",

change:"+18%",

icon:Wallet,

color:"bg-green-100 text-green-600"

},

{

title:"Total Sessions",

value:"18",

change:"+6",

icon:MessageCircle,

color:"bg-sky-100 text-sky-600"

},

{

title:"Rating",

value:"4.9",

change:"98 Reviews",

icon:Star,

color:"bg-yellow-100 text-yellow-600"

},

{

title:"Appointments",

value:"12",

change:"Today",

icon:Calendar,

color:"bg-violet-100 text-violet-600"

},

{

title:"Customers",

value:"148",

change:"+12 New",

icon:Users,

color:"bg-cyan-100 text-cyan-600"

},

{

title:"Growth",

value:"+24%",

change:"This Month",

icon:TrendingUp,

color:"bg-orange-100 text-orange-600"

}

].map((item,index)=>{

const Icon=item.icon;

return(

<div

key={index}

className="

bg-white/90

backdrop-blur-md

rounded-[28px]

border

border-white

shadow-lg

p-7

hover:-translate-y-2

hover:shadow-2xl

transition-all

duration-300

"

>

<div className="flex justify-between">

<div>

<p className="text-slate-500">

{item.title}

</p>

<h2 className="text-4xl font-bold text-slate-900 mt-3">

{item.value}

</h2>

<p className="text-sm text-green-600 mt-4 font-medium">

{item.change}

</p>

</div>

<div

className={`

w-16

h-16

rounded-2xl

flex

items-center

justify-center

${item.color}

`}

>

<Icon className="h-8 w-8"/>

</div>

</div>

</div>

)

})}

</div>

</div>

{/* Performance Summary */}

<div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8 mt-12">

{/* Weekly Performance */}

<div

className="

bg-white/90

backdrop-blur-md

rounded-[32px]

border

border-white

shadow-xl

p-8

"

>

<div className="flex justify-between items-center">

<div>

<h2 className="text-2xl font-bold text-slate-900">

Weekly Performance

</h2>

<p className="text-slate-500 mt-2">

Last 7 days overview

</p>

</div>

<Activity className="text-sky-600 h-8 w-8"/>

</div>

<div

className="

h-[280px]

mt-8

rounded-2xl

border-2

border-dashed

border-slate-300

bg-sky-50

flex

items-center

justify-center

"

>

<div className="text-center">

<TrendingUp className="mx-auto h-12 w-12 text-sky-500"/>

<p className="mt-4 text-slate-500">

Weekly Earnings Chart

</p>

<p className="text-sm text-slate-400 mt-2">

(Chart.js / Recharts can be added later)

</p>

</div>

</div>

</div>

{/* Goal Card */}

<div

className="

bg-gradient-to-br

from-sky-600

to-cyan-600

rounded-[32px]

text-white

p-8

relative

overflow-hidden

"

>

<div className="absolute right-0 top-0 w-40 h-40 rounded-full bg-white/10"/>

<div className="relative">

<Bell className="h-10 w-10"/>

<h2 className="text-3xl font-bold mt-8">

Monthly Goal

</h2>

<p className="text-sky-100 mt-4 leading-7">

You're doing amazing.

Complete just

<strong className="text-white">

&nbsp;8 more sessions

</strong>

to unlock your monthly reward.

</p>

<div className="mt-10">

<div className="flex justify-between text-sm">

<span>Progress</span>

<span>80%</span>

</div>

<div className="w-full h-3 rounded-full bg-white/20 mt-3">

<div

className="

h-3

rounded-full

bg-white

w-[80%]

"

></div>

</div>

</div>

<Button

className="

mt-10

bg-white

text-sky-600

hover:bg-slate-100

rounded-xl

w-full

"

>

View Rewards

</Button>

</div>

</div>

</div>
{/* Schedule & Live Activity */}

<div className="grid lg:grid-cols-[1fr_420px] gap-8 mt-12">

{/* LEFT */}

<div className="space-y-8">

{/* Today's Schedule */}

<div
className="
bg-white/90
backdrop-blur-md
rounded-[32px]
border
border-white
shadow-xl
p-8
"
>

<div className="flex justify-between items-center">

<div>

<h2 className="text-2xl font-bold text-slate-900">

Today's Schedule

</h2>

<p className="text-slate-500 mt-2">

Your upcoming consultations.

</p>

</div>

<Calendar className="text-sky-600 h-7 w-7"/>

</div>

<div className="mt-8 space-y-5">

{[

{

time:"09:30 AM",

client:"Ayushi",

type:"Chat",

status:"Completed"

},

{

time:"11:00 AM",

client:"Riya",

type:"Voice Call",

status:"Upcoming"

},

{

time:"02:30 PM",

client:"Rahul",

type:"Video Call",

status:"Upcoming"

},

{

time:"05:15 PM",

client:"Neha",

type:"Chat",

status:"Pending"

}

].map((item,index)=>(

<div

key={index}

className="
flex
justify-between
items-center
rounded-2xl
border
border-slate-200
p-5
hover:bg-sky-50
transition
"

>

<div className="flex items-center gap-5">

<div
className="
w-14
h-14
rounded-2xl
bg-sky-100
flex
items-center
justify-center
"
>

<Clock className="text-sky-600"/>

</div>

<div>

<h3 className="font-semibold text-slate-900">

{item.client}

</h3>

<p className="text-sm text-slate-500 mt-1">

{item.time} • {item.type}

</p>

</div>

</div>

<span

className={`

px-4

py-2

rounded-full

text-sm

font-medium

${
item.status==="Completed"

?

"bg-green-100 text-green-700"

:

item.status==="Upcoming"

?

"bg-sky-100 text-sky-700"

:

"bg-orange-100 text-orange-700"

}

`}

>

{item.status}

</span>

</div>

))}

</div>

</div>

{/* Recent Reviews */}

<div

className="
bg-white/90
backdrop-blur-md
rounded-[32px]
border
border-white
shadow-xl
p-8
"

>

<div className="flex justify-between">

<div>

<h2 className="text-2xl font-bold text-slate-900">

Recent Reviews

</h2>

<p className="text-slate-500 mt-2">

Latest feedback from clients.

</p>

</div>

<Star className="text-yellow-500"/>

</div>

<div className="space-y-6 mt-8">

{[

{

name:"Ayushi",

review:"Very accurate reading. Thank you!",

rating:"5.0"

},

{

name:"Rahul",

review:"Great experience and very professional.",

rating:"4.9"

},

{

name:"Priya",

review:"Highly recommended astrologer.",

rating:"5.0"

}

].map((item,index)=>(

<div

key={index}

className="
flex
justify-between
items-start
border-b
last:border-b-0
pb-5
"

>

<div>

<h3 className="font-semibold text-slate-900">

{item.name}

</h3>

<p className="text-slate-500 mt-2">

{item.review}

</p>

</div>

<div className="text-yellow-500 font-semibold">

⭐ {item.rating}

</div>

</div>

))}

</div>

</div>

</div>

{/* RIGHT */}

<div className="space-y-8">

{/* Live Sessions */}

<div

className="
bg-gradient-to-br
from-sky-600
to-cyan-600
rounded-[32px]
text-white
p-8
relative
overflow-hidden
"

>

<div className="absolute right-0 top-0 w-40 h-40 rounded-full bg-white/10"/>

<div className="relative">

<div className="flex justify-between items-center">

<h2 className="text-2xl font-bold">

Live Sessions

</h2>

<div className="flex items-center gap-2">

<div className="w-3 h-3 rounded-full bg-green-300 animate-pulse"/>

<span>Live</span>

</div>

</div>

<div className="mt-10 space-y-5">

{["Ayushi","Riya","Rahul"].map((client,index)=>(

<div

key={index}

className="
flex
justify-between
items-center
bg-white/10
rounded-2xl
p-4
"

>

<div>

<h3 className="font-semibold">

{client}

</h3>

<p className="text-sky-100 text-sm">

Chat Session

</p>

</div>

<Button

size="sm"

variant="secondary"

>

Open

</Button>

</div>

))}

</div>

</div>

</div>

{/* Upcoming Appointments */}

<div

className="
bg-white/90
backdrop-blur-md
rounded-[32px]
border
border-white
shadow-xl
p-8
"

>

<h2 className="text-2xl font-bold text-slate-900">

Upcoming

</h2>

<p className="text-slate-500 mt-2">

Next appointments

</p>

<div className="mt-8 space-y-5">

{[

"06:00 PM • Neha",

"07:15 PM • Amit",

"08:30 PM • Sophia"

].map((item,index)=>(

<div

key={index}

className="
flex
items-center
gap-4
rounded-xl
bg-sky-50
p-4
"

>

<Calendar className="text-sky-600"/>

<p className="text-slate-700 font-medium">

{item}

</p>

</div>

))}

</div>

</div>

</div>

</div>
{/* Quick Actions */}

<div className="mt-12">

<div className="flex justify-between items-center">

<div>

<h2 className="text-3xl font-bold text-slate-900">

Quick Actions

</h2>

<p className="text-slate-500 mt-2">

Frequently used shortcuts

</p>

</div>

</div>

<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-8">

{[

{
icon:MessageCircle,
title:"Messages",
color:"bg-sky-100 text-sky-600"
},

{
icon:Wallet,
title:"Wallet",
color:"bg-green-100 text-green-600"
},

{
icon:Calendar,
title:"Appointments",
color:"bg-violet-100 text-violet-600"
},

{
icon:Users,
title:"Clients",
color:"bg-cyan-100 text-cyan-600"
},

{
icon:Bell,
title:"Notifications",
color:"bg-orange-100 text-orange-600"
},

{
icon:Sparkles,
title:"Profile",
color:"bg-pink-100 text-pink-600"
}

].map((item,index)=>{

const Icon=item.icon;

return(

<div

key={index}

className="

bg-white/90

backdrop-blur-md

rounded-[28px]

border

border-white

shadow-lg

hover:-translate-y-2

hover:shadow-2xl

transition-all

duration-300

cursor-pointer

p-6

text-center

"

>

<div

className={`

w-16

h-16

mx-auto

rounded-2xl

flex

items-center

justify-center

${item.color}

`}

>

<Icon className="h-8 w-8"/>

</div>

<h3 className="mt-5 font-semibold text-slate-900">

{item.title}

</h3>

</div>

)

})}

</div>

</div>

{/* Bottom Section */}

<div className="grid lg:grid-cols-[1fr_420px] gap-8 mt-12">

{/* Earnings */}

<div

className="

bg-white/90

backdrop-blur-md

rounded-[32px]

border

border-white

shadow-xl

p-8

"

>

<div className="flex justify-between">

<div>

<h2 className="text-2xl font-bold text-slate-900">

Monthly Earnings

</h2>

<p className="text-slate-500 mt-2">

Income overview

</p>

</div>

<TrendingUp className="text-green-500 h-8 w-8"/>

</div>

<div

className="

mt-8

h-[320px]

rounded-3xl

border-2

border-dashed

border-slate-300

bg-sky-50

flex

items-center

justify-center

"

>

<div className="text-center">

<TrendingUp className="mx-auto h-12 w-12 text-sky-500"/>

<p className="text-slate-600 mt-4">

Monthly Earnings Chart

</p>

<p className="text-slate-400 text-sm mt-2">

Integrate Recharts later

</p>

</div>

</div>

</div>

{/* Achievements */}

<div className="space-y-8">

<div

className="

bg-white/90

backdrop-blur-md

rounded-[32px]

border

border-white

shadow-xl

p-8

"

>

<h2 className="text-2xl font-bold text-slate-900">

Achievements

</h2>

<div className="space-y-5 mt-8">

{[

"🏆 Top Rated Astrologer",

"⭐ 100+ Happy Clients",

"💰 ₹50K Earnings",

"🔥 30 Day Streak"

].map((item,index)=>(

<div

key={index}

className="

bg-sky-50

rounded-xl

px-5

py-4

font-medium

text-slate-700

"

>

{item}

</div>

))}

</div>

</div>

<div

className="

bg-gradient-to-br

from-sky-600

to-cyan-600

rounded-[32px]

text-white

p-8

relative

overflow-hidden

"

>

<div className="absolute right-0 top-0 w-40 h-40 rounded-full bg-white/10"/>

<div className="relative">

<Sparkles className="h-10 w-10"/>

<h2 className="text-3xl font-bold mt-8">

You're Doing Great!

</h2>

<p className="text-sky-100 mt-5 leading-8">

Your profile visibility has increased this week.

Keep accepting sessions to earn more rewards and
grow your ranking.

</p>

<Button

className="

mt-8

bg-white

text-sky-600

hover:bg-slate-100

rounded-xl

w-full

"

>

View Insights

</Button>

</div>

</div>

</div>

</div>

{/* Final CTA */}

<div

className="

mt-14

rounded-[36px]

bg-gradient-to-r

from-sky-600

via-cyan-600

to-sky-500

overflow-hidden

relative

"

>

<div className="absolute -left-10 bottom-0 w-48 h-48 rounded-full bg-white/10"/>

<div className="absolute right-0 top-0 w-60 h-60 rounded-full bg-white/10"/>

<div className="relative py-16 px-10 text-center">

<div

className="

w-20

h-20

rounded-full

bg-white/20

mx-auto

flex

items-center

justify-center

"

>

<Sparkles className="h-10 w-10 text-white"/>

</div>

<h2 className="text-4xl font-bold text-white mt-8">

Ready For Today's Consultations?

</h2>

<p className="text-sky-100 text-lg leading-8 max-w-3xl mx-auto mt-5">

Stay online, connect with more clients and increase
your earnings by providing excellent astrology guidance.

</p>

<div className="flex justify-center gap-5 mt-10">

<Button

className="

bg-white

text-sky-600

hover:bg-white/20

rounded-xl

px-8

"

>

Go Online

</Button>

<Button

variant="outline"

className="

border-white

text-sky-600
hover:bg-white/20

rounded-xl

px-8

"

>

View Schedule

</Button>

</div>

</div>

</div>

</div>

</div>


</>

);

};

export default PsychicDashboard;