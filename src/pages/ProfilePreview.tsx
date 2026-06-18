// import { useNavigate } from "react-router-dom";

// const ProfilePreview = () => {

// const navigate=useNavigate();

// const data=JSON.parse(
// localStorage.getItem(
// "onboarding"
// )||"{}"
// );

// const handleFinish=()=>{

// navigate("/astrologer");

// };

// const handleBecomePsychic = () => {
//   navigate("/psychic-onboarding");
// };

// const handleLogout = () => {

//   localStorage.removeItem("token");
//   localStorage.removeItem("user");
//   localStorage.removeItem("onboarding");

//   navigate("/login");
// };

// return(

// <div className="
// min-h-screen
// bg-slate-100
// flex
// justify-center
// items-center
// px-8
// ">

// <div className="
// w-full
// max-w-4xl
// ">

// {/* Heading */}

// <div className="
// text-center
// mb-8
// ">

// {/* <p className="
// text-purple-600
// font-semibold
// ">
// STEP 5/5
// </p> */}

// <h1 className="
// text-4xl
// font-bold
// mt-2
// ">
// Profile Preview
// </h1>

// <p className="
// text-gray-500
// mt-2
// ">
// Review your information
// </p>

// </div>


// {/* Card */}

// <div className="
// bg-white
// rounded-3xl
// shadow-lg
// p-8
// ">

// <div className="
// flex
// gap-10
// items-start
// ">

// {/* Profile image */}

// <div className="
// flex
// flex-col
// items-center
// ">

// <img
// src={
// data.profilePhoto ||
// "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
// }
// alt="profile"
// className="
// w-28
// h-28
// rounded-full
// object-cover
// border-4
// border-purple-100
// "
// />

// </div>


// {/* Details */}

// <div className="
// grid
// grid-cols-2
// gap-y-6
// gap-x-10
// flex-1
// ">

// <div>

// <p className="
// text-gray-400
// text-sm
// ">
// Full Name
// </p>

// <p className="
// font-semibold
// ">
// {data.fullName}
// </p>

// </div>


// <div>

// <p className="
// text-gray-400
// text-sm
// ">
// Mobile
// </p>

// <p className="
// font-semibold
// ">
// {data.mobile}
// </p>

// </div>


// <div>

// <p className="
// text-gray-400
// text-sm
// ">
// Gender
// </p>

// <p className="
// font-semibold
// ">
// {data.gender}
// </p>

// </div>


// <div>

// <p className="
// text-gray-400
// text-sm
// ">
// Birth Date
// </p>

// <p className="
// font-semibold
// ">
// {data.birthDate}
// </p>

// </div>


// <div>

// <p className="
// text-gray-400
// text-sm
// ">
// Zodiac Sign
// </p>

// <p className="
// font-semibold
// ">
// {data.zodiac}
// </p>

// </div>

// </div>

// </div>


// {/* Bio */}

// <div className="
// mt-8
// border-t
// pt-6
// ">

// <p className="
// text-gray-400
// text-sm
// mb-2
// ">
// Bio
// </p>

// <p className="
// text-gray-700
// leading-7
// ">
// {data.bio}
// </p>

// </div>

// </div>


// {/* Buttons */}

// <div className="grid grid-cols-2 gap-4 mt-6">

// <button
// onClick={() => navigate("/basic-info")}
// className="h-10 rounded-xl border bg-white font-medium hover:bg-gray-50"
// >
// Edit
// </button>

// <button
// onClick={handleFinish}
// className="h-10 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 text-white font-medium"
// >
// Finish
// </button>

// <button
// onClick={handleBecomePsychic}
// className="h-10 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700"
// >
// Become a Psychic
// </button>

// <button
// onClick={handleLogout}
// className="h-10 rounded-xl border border-red-300 text-red-500 font-medium hover:bg-red-50"
// >
// Logout
// </button>

// </div>

// </div>

// </div>

// )

// }

// export default ProfilePreview


// import { useNavigate } from "react-router-dom";
// import { UserCircle2, Sparkles, LogOut } from "lucide-react";
// import { motion } from "framer-motion";

// const ProfilePreview = () => {

// const navigate = useNavigate();

// const data = JSON.parse(
// localStorage.getItem(
// "onboarding"
// ) || "{}"
// );

// const handleFinish = () => {
// navigate("/astrologer");
// };

// const handleBecomePsychic = () => {
// navigate("/psychic-onboarding");
// };

// const handleLogout = () => {

// localStorage.removeItem("token");
// localStorage.removeItem("user");
// localStorage.removeItem("onboarding");

// navigate("/login");

// };

// return (

// <div className="min-h-screen bg-gradient-to-br from-sky-50 via-slate-50 to-purple-50 px-8 py-12">

// <div className="max-w-7xl mx-auto">

// {/* Hero */}

// <motion.div
// initial={{opacity:0,y:50}}
// animate={{opacity:1,y:0}}
// transition={{duration:0.8}}
// className="mb-12 text-center"
// >

// <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-medium">

// <Sparkles size={15}/>

// Profile Complete

// </div>

// <h1 className="text-6xl font-bold mt-6">

// Welcome back,
// <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">

// {" "}
// {data.fullName}

// </span>

// </h1>

// <p className="text-gray-500 mt-5 text-lg">

// Review and manage your account details

// </p>

// </motion.div>



// <div className="grid grid-cols-3 gap-8">

// {/* Left Profile */}

// <motion.div
// initial={{opacity:0,x:-50}}
// animate={{opacity:1,x:0}}
// transition={{delay:.2}}
// className="bg-white/80 backdrop-blur-md rounded-[35px] p-8 shadow-xl"
// >

// <div className="flex flex-col items-center">

// <img
// src={
// data.profilePhoto ||
// "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
// }
// className="w-36 h-36 rounded-full object-cover border-[6px] border-purple-100"
// />

// <h2 className="text-2xl font-bold mt-6">

// {data.fullName}

// </h2>

// <p className="text-gray-500 mt-2">

// {data.zodiac}

// </p>

// </div>

// <div className="mt-8 space-y-4">

// <div className="flex justify-between">

// <span className="text-gray-500">
// Mobile
// </span>

// <span className="font-medium">
// {data.mobile}
// </span>

// </div>

// <div className="flex justify-between">

// <span className="text-gray-500">
// Gender
// </span>

// <span className="font-medium">
// {data.gender}
// </span>

// </div>

// <div className="flex justify-between">

// <span className="text-gray-500">
// Birth Date
// </span>

// <span className="font-medium">
// {data.birthDate}
// </span>

// </div>

// </div>

// </motion.div>



// {/* Right */}

// <motion.div
// initial={{opacity:0,x:50}}
// animate={{opacity:1,x:0}}
// transition={{delay:.4}}
// className="col-span-2 bg-white/80 backdrop-blur-md rounded-[35px] shadow-xl p-10"
// >

// <h2 className="text-3xl font-bold">

// About You

// </h2>

// <p className="text-gray-600 leading-8 mt-5">

// {data.bio || "No bio available"}

// </p>


// <div className="grid grid-cols-2 gap-5 mt-10">

// <div className="bg-purple-50 rounded-2xl p-5">

// <p className="text-sm text-gray-500">

// Full Name

// </p>

// <p className="font-semibold mt-2">

// {data.fullName}

// </p>

// </div>


// <div className="bg-indigo-50 rounded-2xl p-5">

// <p className="text-sm text-gray-500">

// Phone

// </p>

// <p className="font-semibold mt-2">

// {data.mobile}

// </p>

// </div>


// <div className="bg-sky-50 rounded-2xl p-5">

// <p className="text-sm text-gray-500">

// Gender

// </p>

// <p className="font-semibold mt-2">

// {data.gender}

// </p>

// </div>


// <div className="bg-pink-50 rounded-2xl p-5">

// <p className="text-sm text-gray-500">

// Zodiac

// </p>

// <p className="font-semibold mt-2">

// {data.zodiac}

// </p>

// </div>

// </div>



// {/* Buttons */}

// <div className="grid grid-cols-2 gap-4 mt-12">

// <button
// onClick={() => navigate("/basic-info")}
// className="h-12 rounded-xl border bg-white hover:bg-gray-50 font-medium transition"
// >

// Edit Profile

// </button>

// <button
// onClick={handleFinish}
// className="h-12 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:scale-[1.02] transition"
// >

// Finish

// </button>

// <button
// onClick={handleBecomePsychic}
// className="h-12 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:scale-[1.02] transition"
// >

// Become a Psychic ✨

// </button>

// <button
// onClick={handleLogout}
// className="h-12 rounded-xl border border-red-300 text-red-500 flex justify-center items-center gap-2 hover:bg-red-50"
// >

// <LogOut size={18}/>

// Logout

// </button>

// </div>

// </motion.div>

// </div>

// </div>

// </div>

// )

// }

// export default ProfilePreview;





import { useNavigate } from "react-router-dom";
import { Camera, LogOut } from "lucide-react";

const ProfilePreview = () => {

const navigate = useNavigate();

const data = JSON.parse(
localStorage.getItem("onboarding") || "{}"
);

const handleFinish=()=>{
navigate("/astrologer");
};

const handleBecomePsychic=()=>{
navigate("/psychic-onboarding");
};

const handleLogout=()=>{

localStorage.removeItem("token");
localStorage.removeItem("user");
localStorage.removeItem("onboarding");

navigate("/login");

};

return(

<div className="min-h-screen bg-slate-100">

{/* COVER */}

<div
className="
h-[320px]
bg-gradient-to-r
from-blue-600
via-indigo-600
to-purple-600
relative
overflow-hidden
"
>

{/* Background shapes */}

<div className="absolute inset-0 opacity-10">

<div className="absolute -left-20 -top-20 w-[300px] h-[300px] rounded-full bg-white"></div>

<div className="absolute top-0 left-[35%] w-[180px] h-[180px] rotate-45 bg-white"></div>

<div className="absolute right-0 bottom-0 w-[350px] h-[350px] rounded-full bg-white"></div>

</div>

<button
className="
absolute
top-8
right-8
bg-white/20
backdrop-blur-md
text-white
px-5
py-3
rounded-xl
flex
items-center
gap-2
"
>

<Camera size={18}/>

Change Cover

</button>

</div>



<div className="max-w-[1400px] mx-auto px-10">

<div className="grid grid-cols-[340px_1fr] gap-10 -mt-28 relative z-10">

{/* LEFT PROFILE */}

<div
className="
bg-white
rounded-[30px]
shadow-[0_20px_50px_rgba(0,0,0,0.12)]
overflow-hidden
h-fit
"
>

<div className="flex flex-col items-center p-8">

<img
src={
data.profilePhoto ||
"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
}
className="
w-36
h-36
rounded-full
object-cover
border-[6px]
border-white
shadow-lg
"
/>

<h2 className="text-2xl font-bold mt-6">

{data.fullName || "User"}

</h2>

<p className="text-gray-500 mt-2">

{data.zodiac || "Zodiac Sign"}

</p>

</div>


<div className="border-t p-6 space-y-6">

<div className="flex justify-between">

<span className="text-gray-500">

Mobile

</span>

<span className="font-medium">

{data.mobile}

</span>

</div>


<div className="flex justify-between">

<span className="text-gray-500">

Gender

</span>

<span className="font-medium">

{data.gender}

</span>

</div>


<div className="flex justify-between">

<span className="text-gray-500">

Birth Date

</span>

<span className="font-medium">

{data.birthDate}

</span>

</div>

</div>


<div className="p-6">

<button
onClick={handleBecomePsychic}
className="
w-full
h-12
rounded-xl
bg-gradient-to-r
from-purple-600
to-indigo-600
text-white
font-medium
hover:scale-[1.02]
transition
"
>

Become Psychic ✨

</button>

</div>

</div>




{/* RIGHT SETTINGS */}

<div
className="
bg-white
rounded-[30px]
shadow-[0_20px_50px_rgba(0,0,0,0.12)]
overflow-hidden
"
>

{/* TABS */}

<div
className="
flex
gap-10
px-10
h-16
border-b
items-center
"
>

<div className="font-semibold border-b-[3px] border-purple-600 text-purple-600 h-full flex items-center">

Account Settings

</div>

<div className="text-gray-400">

Profile

</div>

<div className="text-gray-400">

Documents

</div>

<div className="text-gray-400">

Notifications

</div>

</div>


<div className="p-10">

<div className="grid grid-cols-2 gap-6">

<div>

<label className="text-gray-500 text-sm">

Full Name

</label>

<input
defaultValue={data.fullName}
className="
w-full
mt-2
h-12
rounded-xl
border
px-4
outline-none
focus:ring-2
focus:ring-purple-400
"
/>

</div>


<div>

<label className="text-gray-500 text-sm">

Phone Number

</label>

<input
defaultValue={data.mobile}
className="
w-full
mt-2
h-12
rounded-xl
border
px-4
outline-none
focus:ring-2
focus:ring-purple-400
"
/>

</div>



<div>

<label className="text-gray-500 text-sm">

Gender

</label>

<input
defaultValue={data.gender}
className="
w-full
mt-2
h-12
rounded-xl
border
px-4
outline-none
focus:ring-2
focus:ring-purple-400
"
/>

</div>


<div>

<label className="text-gray-500 text-sm">

Birth Date

</label>

<input
defaultValue={data.birthDate}
className="
w-full
mt-2
h-12
rounded-xl
border
px-4
outline-none
focus:ring-2
focus:ring-purple-400
"
/>

</div>


<div className="col-span-2">

<label className="text-gray-500 text-sm">

Bio

</label>

<textarea
defaultValue={data.bio}
className="
w-full
h-36
mt-2
rounded-xl
border
p-4
outline-none
focus:ring-2
focus:ring-purple-400
"
/>

</div>

</div>


{/* BUTTONS */}

<div className="flex gap-4 mt-10">

<button
onClick={()=>navigate("/basic-info")}
className="
px-8
h-12
rounded-xl
border
hover:bg-gray-50
"
>

Edit Profile

</button>


<button
onClick={handleFinish}
className="
px-8
h-12
rounded-xl
bg-gradient-to-r
from-purple-600
to-indigo-600
text-white
hover:scale-[1.02]
transition
"
>

Finish

</button>


<button
onClick={handleLogout}
className="
px-8
h-12
rounded-xl
border
border-red-300
text-red-500
flex
items-center
gap-2
hover:bg-red-50
"
>

<LogOut size={18}/>

Logout

</button>

</div>

</div>

</div>

</div>

</div>

</div>

)

}

export default ProfilePreview;