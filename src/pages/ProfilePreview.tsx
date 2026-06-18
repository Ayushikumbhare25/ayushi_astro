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

// return(

// <div className="min-h-screen bg-slate-100">


// <div
// className="
// h-[320px]
// bg-gradient-to-r
// from-blue-600
// via-indigo-600
// to-purple-600
// relative
// overflow-hidden
// "
// >


// <div className="absolute inset-0 opacity-10">

// <div className="absolute -left-20 -top-20 w-[300px] h-[300px] rounded-full bg-white"></div>

// <div className="absolute top-0 left-[35%] w-[180px] h-[180px] rotate-45 bg-white"></div>

// <div className="absolute right-0 bottom-0 w-[350px] h-[350px] rounded-full bg-white"></div>

// </div>

// <button
// className="
// absolute
// top-8
// right-8
// bg-white/20
// backdrop-blur-md
// text-white
// px-5
// py-3
// rounded-xl
// flex
// items-center
// gap-2
// "
// >

// <Camera size={18}/>

// Change Cover

// </button>

// </div>



// <div className="max-w-[1400px] mx-auto px-10">

// <div className="grid grid-cols-[340px_1fr] gap-10 -mt-28 relative z-10">


// <div
// className="
// bg-white
// rounded-[30px]
// shadow-[0_20px_50px_rgba(0,0,0,0.12)]
// overflow-hidden
// h-fit
// "
// >

// <div className="flex flex-col items-center p-8">

// <img
// src={
// data.profilePhoto ||
// "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
// }
// className="
// w-36
// h-36
// rounded-full
// object-cover
// border-[6px]
// border-white
// shadow-lg
// "
// />

// <h2 className="text-2xl font-bold mt-6">

// {data.fullName || "User"}

// </h2>

// <p className="text-gray-500 mt-2">

// {data.zodiac || "Zodiac Sign"}

// </p>

// </div>


// <div className="border-t p-6 space-y-6">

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


// <div className="p-6">

// <button
// onClick={handleBecomePsychic}
// className="
// w-full
// h-12
// rounded-xl
// bg-gradient-to-r
// from-purple-600
// to-indigo-600
// text-white
// font-medium
// hover:scale-[1.02]
// transition
// "
// >

// Become Psychic ✨

// </button>

// </div>

// </div>

// <div
// className="
// bg-white
// rounded-[30px]
// shadow-[0_20px_50px_rgba(0,0,0,0.12)]
// overflow-hidden
// "
// >

// <div
// className="
// flex
// gap-10
// px-10
// h-16
// border-b
// items-center
// "
// >

// <div className="font-semibold border-b-[3px] border-purple-600 text-purple-600 h-full flex items-center">

// Account Settings

// </div>

// <div className="text-gray-400">

// Profile

// </div>

// <div className="text-gray-400">

// Documents

// </div>

// <div className="text-gray-400">

// Notifications

// </div>

// </div>


// <div className="p-10">

// <div className="grid grid-cols-2 gap-6">

// <div>

// <label className="text-gray-500 text-sm">

// Full Name

// </label>

// <input
// defaultValue={data.fullName}
// className="
// w-full
// mt-2
// h-12
// rounded-xl
// border
// px-4
// outline-none
// focus:ring-2
// focus:ring-purple-400
// "
// />

// </div>


// <div>

// <label className="text-gray-500 text-sm">

// Phone Number

// </label>

// <input
// defaultValue={data.mobile}
// className="
// w-full
// mt-2
// h-12
// rounded-xl
// border
// px-4
// outline-none
// focus:ring-2
// focus:ring-purple-400
// "
// />

// </div>



// <div>

// <label className="text-gray-500 text-sm">

// Gender

// </label>

// <input
// defaultValue={data.gender}
// className="
// w-full
// mt-2
// h-12
// rounded-xl
// border
// px-4
// outline-none
// focus:ring-2
// focus:ring-purple-400
// "
// />

// </div>


// <div>

// <label className="text-gray-500 text-sm">

// Birth Date

// </label>

// <input
// defaultValue={data.birthDate}
// className="
// w-full
// mt-2
// h-12
// rounded-xl
// border
// px-4
// outline-none
// focus:ring-2
// focus:ring-purple-400
// "
// />

// </div>


// <div className="col-span-2">

// <label className="text-gray-500 text-sm">

// Bio

// </label>

// <textarea
// defaultValue={data.bio}
// className="
// w-full
// h-36
// mt-2
// rounded-xl
// border
// p-4
// outline-none
// focus:ring-2
// focus:ring-purple-400
// "
// />

// </div>

// </div>


// <div className="flex gap-4 mt-10">

// <button
// onClick={()=>navigate("/basic-info")}
// className="
// px-8
// h-12
// rounded-xl
// border
// hover:bg-gray-50
// "
// >

// Edit Profile

// </button>


// <button
// onClick={handleFinish}
// className="
// px-8
// h-12
// rounded-xl
// bg-gradient-to-r
// from-purple-600
// to-indigo-600
// text-white
// hover:scale-[1.02]
// transition
// "
// >

// Finish

// </button>


// <button
// onClick={handleLogout}
// className="
// px-8
// h-12
// rounded-xl
// border
// border-red-300
// text-red-500
// flex
// items-center
// gap-2
// hover:bg-red-50
// "
// >

// <LogOut size={18}/>

// Logout

// </button>

// </div>

// </div>

// </div>

// </div>

// </div>

// </div>

// )
return (

<div className="relative min-h-screen overflow-hidden">

  {/* Background */}

  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('/images/astrology-bg.jpg')",
    }}
  />

  <div className="absolute inset-0 bg-white/85 backdrop-blur-[2px]" />

  {/* Glow */}

  <div className="absolute -top-24 left-0 w-[350px] h-[350px] rounded-full bg-sky-300/20 blur-[130px]" />

  <div className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full bg-cyan-300/20 blur-[130px]" />

  <div className="relative z-10">

    <div className="max-w-7xl mx-auto px-6 py-8">

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100 text-sky-700">

            ✨ User Profile

          </div>

          <h1 className="text-5xl font-bold text-slate-900 mt-5">

            Profile Center

          </h1>

          <p className="text-slate-500 mt-3">

            Manage your personal details, profile and account settings.

          </p>

        </div>

        <button
          className="
          flex
          items-center
          gap-2
          px-5
          py-3
          rounded-xl
          bg-sky-600
          text-white
          hover:bg-sky-700
          transition
          shadow-lg
          "
        >

          <Camera size={18} />

          Change Photo

        </button>

      </div>

      {/* Main Layout */}

      <div className="grid lg:grid-cols-[320px_1fr] gap-8">

        {/* LEFT PROFILE */}

        <div
          className="
          bg-white/90
          backdrop-blur-xl
          rounded-[32px]
          border
          border-white
          shadow-[0_20px_60px_rgba(15,139,184,.15)]
          overflow-hidden
          sticky
          top-6
          "
        >

          {/* Profile */}

          <div className="p-8 text-center">

            <div className="relative w-fit mx-auto">

              <img
                src={
                  data.profilePhoto ||
                  "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                }
                className="
                w-32
                h-32
                rounded-full
                object-cover
                border-[5px]
                border-white
                shadow-xl
                "
              />

              <button
                className="
                absolute
                bottom-1
                right-1
                w-10
                h-10
                rounded-full
                bg-sky-600
                flex
                items-center
                justify-center
                text-white
                shadow-lg
                "
              >

                <Camera size={18} />

              </button>

            </div>

            <h2
              className="
              text-2xl
              font-bold
              text-slate-900
              mt-6
              "
            >

              {data.fullName || "User Name"}

            </h2>

            <p className="text-slate-500 mt-2">

              {data.zodiac || "Your Zodiac Sign"}

            </p>

            <div
              className="
              inline-flex
              items-center
              gap-2
              mt-5
              px-4
              py-2
              rounded-full
              bg-sky-100
              text-sky-700
              text-sm
              font-medium
              "
            >

              ✨ Verified User

            </div>

          </div>

          {/* Stats */}

          <div className="grid grid-cols-3 border-y border-slate-200">

            <div className="py-5 text-center">

              <h3 className="text-xl font-bold text-sky-600">

                18

              </h3>

              <p className="text-xs text-slate-500 mt-1">

                Sessions

              </p>

            </div>

            <div className="py-5 text-center border-x border-slate-200">

              <h3 className="text-xl font-bold text-sky-600">

                4.9★

              </h3>

              <p className="text-xs text-slate-500 mt-1">

                Rating

              </p>

            </div>

            <div className="py-5 text-center">

              <h3 className="text-xl font-bold text-sky-600">

                ₹420

              </h3>

              <p className="text-xs text-slate-500 mt-1">

                Wallet

              </p>

            </div>

          </div>

          {/* Details */}

          <div className="p-6 space-y-5">

            <div className="flex justify-between">

              <span className="text-slate-500">

                📞 Mobile

              </span>

              <span className="font-medium">

                {data.mobile}

              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-slate-500">

                👤 Gender

              </span>

              <span className="font-medium">

                {data.gender}

              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-slate-500">

                🎂 Birth Date

              </span>

              <span className="font-medium">

                {data.birthDate}

              </span>

            </div>

          </div>

          <div className="px-6 pb-6">

            <button
              onClick={handleBecomePsychic}
              className="
              w-full
              h-12
              rounded-xl
              bg-gradient-to-r
              from-sky-600
              to-cyan-600
              text-white
              font-semibold
              hover:shadow-xl
              hover:-translate-y-1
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
          bg-white/90
          backdrop-blur-xl
          rounded-[32px]
          border
          border-white
          shadow-[0_20px_60px_rgba(15,139,184,.15)]
          overflow-hidden
          "
        >

          {/* Header */}

          <div
            className="
            flex
            items-center
            justify-between
            px-8
            py-6
            border-b
            border-slate-200
            "
          >

            <div>

              <h2 className="text-2xl font-bold text-slate-900">

                Account Settings

              </h2>

              <p className="text-slate-500 mt-1">

                Update your profile information.

              </p>

            </div>

            <div
              className="
              px-4
              py-2
              rounded-full
              bg-sky-100
              text-sky-700
              text-sm
              font-medium
              "
            >

              Active

            </div>

          </div>

          {/* Form */}

          <div className="p-8">

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <label className="text-sm font-medium text-slate-600">

                  Full Name

                </label>

                <input
                  defaultValue={data.fullName}
                  className="
                  mt-2
                  w-full
                  h-12
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-4
                  outline-none
                  focus:border-sky-500
                  "
                />

              </div>

              <div>

                <label className="text-sm font-medium text-slate-600">

                  Phone Number

                </label>

                <input
                  defaultValue={data.mobile}
                  className="
                  mt-2
                  w-full
                  h-12
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-4
                  outline-none
                  focus:border-sky-500
                  "
                />

              </div>

              <div>

                <label className="text-sm font-medium text-slate-600">

                  Gender

                </label>

                <input
                  defaultValue={data.gender}
                  className="
                  mt-2
                  w-full
                  h-12
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-4
                  outline-none
                  focus:border-sky-500
                  "
                />

              </div>

              <div>

                <label className="text-sm font-medium text-slate-600">

                  Birth Date

                </label>

                <input
                  defaultValue={data.birthDate}
                  className="
                  mt-2
                  w-full
                  h-12
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-4
                  outline-none
                  focus:border-sky-500
                  "
                />

              </div>

            </div>

            {/* Bio */}

            <div className="mt-6">

              <label className="text-sm font-medium text-slate-600">

                About You

              </label>

              <textarea
                defaultValue={data.bio}
                className="
                mt-2
                w-full
                h-36
                rounded-2xl
                border
                border-slate-200
                bg-slate-50
                p-4
                outline-none
                resize-none
                focus:border-sky-500
                "
              />

            </div>

            {/* Quick Stats */}

            <div className="grid md:grid-cols-3 gap-5 mt-8">

              <div className="bg-sky-50 rounded-2xl p-5">

                <p className="text-sm text-slate-500">

                  Profile Completion

                </p>

                <h3 className="text-3xl font-bold text-sky-600 mt-2">

                  90%

                </h3>

              </div>

              <div className="bg-sky-50 rounded-2xl p-5">

                <p className="text-sm text-slate-500">

                  Birth Chart

                </p>

                <h3 className="text-3xl font-bold text-sky-600 mt-2">

                  Ready

                </h3>

              </div>

              <div className="bg-sky-50 rounded-2xl p-5">

                <p className="text-sm text-slate-500">

                  Horoscope

                </p>

                <h3 className="text-3xl font-bold text-sky-600 mt-2">

                  Enabled

                </h3>

              </div>

            </div>
                        {/* ACTION BUTTONS */}

            <div className="flex flex-wrap gap-4 mt-10">

              <button
                onClick={() => navigate("/basic-info")}
                className="
                h-12
                px-6
                rounded-xl
                border
                border-slate-200
                bg-white
                hover:bg-slate-50
                transition
                "
              >

                Edit Profile

              </button>

              <button
                onClick={handleFinish}
                className="
                h-12
                px-6
                rounded-xl
                bg-gradient-to-r
                from-sky-600
                to-cyan-600
                text-white
                font-semibold
                hover:shadow-xl
                hover:-translate-y-1
                transition
                "
              >

                Save Changes

              </button>

             

              <button
                onClick={handleLogout}
                className="
                h-12
                px-6
                rounded-xl
                border
                border-red-200
                text-red-500
                hover:bg-red-50
                transition
                flex
                items-center
                gap-2
                "
              >

                <LogOut size={18} />

                Logout

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Card */}

      <div
        className="
        mt-8
        rounded-[28px]
        bg-white/90
        backdrop-blur-xl
        border
        border-white
        shadow-[0_15px_40px_rgba(15,139,184,.10)]
        p-6
        "
      >

        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">

          <div>

            <h3 className="text-xl font-bold text-slate-900">

              Astrosky Profile

            </h3>

            <p className="text-slate-500 mt-1">

              Keep your profile updated to receive better astrology insights and personalized recommendations.

            </p>

          </div>

          <button
            className="
            px-6
            h-11
            rounded-xl
            bg-sky-600
            text-white
            hover:bg-sky-700
            transition
            "
          >

            View Public Profile

          </button>

        </div>

      </div>

    </div>

  </div>

</div>

);
}

export default ProfilePreview;