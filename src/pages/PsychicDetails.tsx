import {
  ArrowLeft,
  Star,
  Languages,
  Wallet,
  MessageCircle,
  Phone,
  Video,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import API from "@/api/axios";
import { getAstrologerById } from "@/api/auth";

const token = localStorage.getItem("token");

const PsychicDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const [astrologer, setAstrologer] = useState<any>(location.state);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (astrologer || !id) return;

    const fetchAstrologer = async () => {
      setLoading(true);
      try {
        const data = await getAstrologerById(id);
        setAstrologer(data);
      } catch (err) {
        console.error("Failed to load astrologer details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAstrologer();
  }, [astrologer, id]);

  if (loading && !astrologer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="rounded-3xl border border-[#E3EDF2] bg-[#0A0717] p-8 shadow-sm text-white">
          Loading psychic details...
        </div>
      </div>
    );
  }

  if (!astrologer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        No details found
      </div>
    );
  }

  const isOnline = astrologer.status === "Online";

  const startChat = async () => {
    try {
      const res = await API.post(
        "/chat",
        { PreferredAstrologerId: astrologer.id },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      navigate(`/chat/${res.data.id}`);
    } catch (err) {
      console.error("Chat create error:", err);
    }
  };

//   return (

//     <div className="min-h-screen bg-[#090314] relative overflow-hidden px-8 py-10">
   

//       <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-500/20 blur-[140px] rounded-full" />

//       <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full" />

//       <div className="max-w-7xl mx-auto relative z-10">

//         <button
//           onClick={() => navigate(-1)}
//           className="
// mb-8
// text-white
// hover:text-purple-400
// transition
// "
//         >
//           <ArrowLeft />
//         </button>

//         <div className="grid grid-cols-[350px_1fr] gap-8">


//           <div
//             className="
// bg-[#130b2e]
// rounded-[35px]
// border
// border-purple-500/20
// overflow-hidden
// shadow-[0_20px_50px_rgba(124,58,237,.25)]
// h-fit
// "
//           >
//             <div className="p-8 flex flex-col items-center">
//               <div className="relative">
//                 <img
//                   src={astrologer.profilePhoto || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
//                   alt={astrologer.displayName}
//                   className="
// w-32
// h-32
// rounded-full
// border-[5px]
// border-purple-500/20
// object-cover
// "
//                 />

//                 <div
//                   className={`
// absolute
// bottom-2
// right-2
// w-4
// h-4
// rounded-full
// border-2
// border-[#130b2e]

// ${isOnline ? "bg-green-500" : "bg-gray-500"}
// `}
//                 />
//               </div>

//               <h1
//                 className="
// text-2xl
// font-bold
// text-white
// mt-5
// "
//               >
//                 {astrologer.displayName}
//               </h1>

//               <p
//                 className="
// text-gray-400
// mt-2
// "
//               >
//                 {astrologer.status}
//               </p>

//               <div
//                 className="
// flex
// items-center
// gap-2
// mt-4
// "
//               >
//                 <Star
//                   className="
// h-4
// w-4
// fill-yellow-500
// text-yellow-500
// "
//                 />

//                 <span className="text-white">{astrologer.rating || 5}</span>
//               </div>

//               <Button
//                 className="
// w-full
// mt-6
// h-11
// rounded-full
// bg-gradient-to-r
// from-purple-600
// to-indigo-600
// "
//                 disabled={!isOnline}
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   startChat();
//                 }}
//               >
//                 <MessageCircle className="mr-2 h-4 w-4" />

//                 {isOnline ? "Start Chat" : "Offline"}
//               </Button>
//             </div>
//           </div>

//           {/* RIGHT */}

//           <div className="space-y-6">
          
//             <div
//               className="
// bg-[#130b2e]
// rounded-[35px]
// border
// border-purple-500/20
// p-8
// "
//             >
//               <h2
//                 className="
// text-2xl
// font-bold
// text-white
// mb-5
// "
//               >
//                 About
//               </h2>

//               <p
//                 className="
// text-gray-300
// leading-8
// "
//               >
//                 {astrologer.bio || "No description available"}
//               </p>
//             </div>



//             <div className="grid grid-cols-2 gap-6">
//               <div
//                 className="
// bg-[#130b2e]
// rounded-[35px]
// border
// border-purple-500/20
// p-6
// "
//               >
//                 <div className="flex gap-3">
//                   <Wallet
//                     className="
// text-purple-400
// "
//                   />

//                   <h2
//                     className="
// text-white
// font-bold
// "
//                   >
//                     Wallet
//                   </h2>
//                 </div>

//                 <div className="space-y-3 mt-5 text-gray-300">
//                   <p>Balance : ₹0</p>

//                   <p>Minimum Recharge : ₹5</p>

//                   <p className="text-orange-400">
//                     Recharge to avoid interruption
//                   </p>
//                 </div>
//               </div>

//               <div
//                 className="
// bg-[#130b2e]
// rounded-[35px]
// border
// border-purple-500/20
// p-6
// "
//               >
//                 <h2
//                   className="
// text-white
// font-bold
// mb-5
// "
//                 >
//                   Stats
//                 </h2>

//                 <div className="space-y-3 text-gray-300">
//                   <p>Experience : 7 years</p>

//                   <p>Reviews : 120+</p>

//                   <p>Success Rate : 95%</p>
//                 </div>
//               </div>
//             </div>

//             {/* Pricing */}

//             <div
//               className="
// bg-[#130b2e]
// rounded-[35px]
// border
// border-purple-500/20
// p-8
// "
//             >
//               <h2
//                 className="
// text-white
// font-bold
// text-xl
// mb-6
// "
//               >
//                 Consultation Pricing
//               </h2>

//               <div className="grid grid-cols-3 gap-5">
//                 {[
//                   {
//                     icon: <MessageCircle />,
//                     title: "Chat",
//                     price: "₹5/min",
//                   },

//                   {
//                     icon: <Phone />,
//                     title: "Audio",
//                     price: "₹15/min",
//                   },

//                   {
//                     icon: <Video />,
//                     title: "Video",
//                     price: "₹25/min",
//                   },
//                 ].map((item) => (
//                   <div
//                     key={item.title}
//                     className="
// bg-purple-500/10
// border
// border-purple-500/20
// rounded-2xl
// p-5
// text-center
// hover:bg-purple-500/20
// transition
// "
//                   >
//                     <div className="text-purple-400 flex justify-center">
//                       {item.icon}
//                     </div>

//                     <p className="text-white mt-3">{item.title}</p>

//                     <p className="text-purple-300 mt-2">{item.price}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Skills */}

//             <div
//               className="
// bg-[#130b2e]
// rounded-[35px]
// border
// border-purple-500/20
// p-8
// "
//             >
//               <h2 className="text-white font-bold mb-5">Skills</h2>

//               <div className="flex flex-wrap gap-3">
//                 {(astrologer.specializations || []).map((skill: string) => (
//                   <div
//                     key={skill}
//                     className="
// px-4
// py-2
// rounded-full
// bg-purple-500/20
// text-purple-300
// "
//                   >
//                     {skill}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Languages */}

//             <div
//               className="
// bg-[#130b2e]
// rounded-[35px]
// border
// border-purple-500/20
// p-8
// "
//             >
//               <h2 className="text-white font-bold mb-5">Languages</h2>

//               <div className="flex flex-wrap gap-3">
//                 {(astrologer.languages || []).map((language: string) => (
//                   <div
//                     key={language}
//                     className="
// px-4
// py-2
// rounded-full
// bg-white/10
// text-gray-300
// "
//                   >
//                     {language}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
return (

<div className="relative min-h-screen overflow-hidden">

{/* Background */}

<div
className="absolute inset-0 bg-cover bg-center"
style={{
backgroundImage:"url('/images/astrology-bg.jpg')"
}}
/>

<div className="absolute inset-0 bg-white/85 backdrop-blur-[2px]" />

<div className="absolute -top-20 -left-20 w-[420px] h-[420px] bg-sky-300/20 rounded-full blur-[140px]" />

<div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-cyan-300/20 rounded-full blur-[140px]" />

<div className="relative z-10 max-w-7xl mx-auto px-8 py-10">

{/* Back Button */}

<button
onClick={()=>navigate(-1)}
className="
mb-8
w-11
h-11
rounded-xl
bg-white
border
border-slate-200
flex
items-center
justify-center
shadow-md
hover:bg-sky-50
transition
"
>

<ArrowLeft className="text-sky-600 h-5 w-5"/>

</button>

<div className="grid lg:grid-cols-[340px_1fr] gap-8">

{/* LEFT PROFILE */}

<div
className="
bg-white/90
backdrop-blur-md
rounded-[32px]
border
border-slate-200
shadow-[0_20px_60px_rgba(15,139,184,.15)]
overflow-hidden
h-fit
sticky
top-8
"
>

{/* Cover */}

<div
className="
h-28
bg-gradient-to-r
from-sky-500
via-cyan-500
to-blue-500
relative
"
>

<div className="absolute inset-0 opacity-20">

<div className="absolute -left-8 -top-8 w-28 h-28 rounded-full bg-white"/>

<div className="absolute right-0 bottom-0 w-32 h-32 rounded-full bg-white"/>

</div>

</div>

<div className="px-8 pb-8 -mt-14 flex flex-col items-center">

<div className="relative">

<img
src={
astrologer.profilePhoto ||
"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
}
alt={astrologer.displayName}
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

<div
className={`
absolute
bottom-2
right-2
w-5
h-5
rounded-full
border-4
border-white
${isOnline ? "bg-green-500" : "bg-gray-400"}
`}
/>

</div>

<h1 className="text-2xl font-bold text-slate-900 mt-6 text-center">

{astrologer.displayName}

</h1>

<p className="text-slate-500 mt-2">

{astrologer.status}

</p>

<div className="flex items-center gap-2 mt-4">

<Star className="h-5 w-5 fill-yellow-400 text-yellow-400"/>

<span className="font-semibold text-slate-800">

{astrologer.rating || 5}

</span>

</div>

<div className="grid grid-cols-2 gap-4 w-full mt-8">

<div className="bg-sky-50 rounded-2xl p-4 text-center">

<p className="text-xs text-slate-500">

Experience

</p>

<h3 className="text-xl font-bold text-sky-700 mt-2">

7+

</h3>

</div>

<div className="bg-sky-50 rounded-2xl p-4 text-center">

<p className="text-xs text-slate-500">

Reviews

</p>

<h3 className="text-xl font-bold text-sky-700 mt-2">

120+

</h3>

</div>

</div>

<Button

className="
w-full
mt-8
h-12
rounded-2xl
bg-gradient-to-r
from-sky-600
to-cyan-600
hover:from-sky-700
hover:to-cyan-700
"

disabled={!isOnline}

onClick={(e)=>{

e.stopPropagation();

startChat();

}}

>

<MessageCircle className="mr-2 h-4 w-4"/>

{isOnline ? "Start Consultation" : "Currently Offline"}

</Button>

</div>

</div>

{/* RIGHT */}

<div className="space-y-6">
  {/* ABOUT */}

<div
className="
bg-white/90
backdrop-blur-md
rounded-[32px]
border
border-slate-200
shadow-[0_20px_60px_rgba(15,139,184,.10)]
p-8
"
>

<div className="flex items-center justify-between">

<div>

<p className="text-sky-600 font-medium">

About Psychic

</p>

<h2 className="text-3xl font-bold text-slate-900 mt-2">

Professional Introduction

</h2>

</div>

<div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center">

<MessageCircle className="text-sky-600"/>

</div>

</div>

<p
className="
mt-8
text-slate-600
leading-8
"
>

{astrologer.bio || "No description available."}

</p>

</div>

{/* Wallet + Performance */}

<div className="grid md:grid-cols-2 gap-6">

{/* Wallet */}

<div
className="
bg-white/90
rounded-[28px]
border
border-slate-200
shadow-md
p-7
"
>

<div className="flex items-center gap-4">

<div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center">

<Wallet className="text-sky-600"/>

</div>

<div>

<h2 className="text-xl font-bold text-slate-900">

Wallet

</h2>

<p className="text-sm text-slate-500">

Consultation Balance

</p>

</div>

</div>

<div className="space-y-4 mt-8">

<div className="flex justify-between">

<span className="text-slate-500">

Current Balance

</span>

<span className="font-semibold text-slate-900">

₹0

</span>

</div>

<div className="flex justify-between">

<span className="text-slate-500">

Minimum Recharge

</span>

<span className="font-semibold text-slate-900">

₹5

</span>

</div>

<div className="rounded-xl bg-orange-50 border border-orange-100 p-4">

<p className="text-sm text-orange-600">

Recharge wallet before starting long consultations.

</p>

</div>

</div>

</div>

{/* Performance */}

<div
className="
bg-white/90
rounded-[28px]
border
border-slate-200
shadow-md
p-7
"
>

<h2 className="text-xl font-bold text-slate-900">

Performance

</h2>

<div className="grid grid-cols-3 gap-5 mt-8">

<div className="text-center">

<p className="text-xs text-slate-400">

Experience

</p>

<h2 className="text-2xl font-bold text-sky-600 mt-2">

7+

</h2>

</div>

<div className="text-center">

<p className="text-xs text-slate-400">

Reviews

</p>

<h2 className="text-2xl font-bold text-sky-600 mt-2">

120+

</h2>

</div>

<div className="text-center">

<p className="text-xs text-slate-400">

Success

</p>

<h2 className="text-2xl font-bold text-sky-600 mt-2">

95%

</h2>

</div>

</div>

<div className="mt-8">

<div className="h-3 rounded-full bg-slate-100 overflow-hidden">

<div className="h-full w-[95%] bg-gradient-to-r from-sky-500 to-cyan-500"/>

</div>

<p className="text-sm text-slate-500 mt-3">

95% client satisfaction rate

</p>

</div>

</div>

</div>
{/* Pricing */}

<div
className="
bg-white/90
backdrop-blur-md
rounded-[32px]
border
border-slate-200
shadow-[0_20px_60px_rgba(15,139,184,.10)]
p-8
"
>

<div className="flex items-center justify-between">

<div>

<p className="text-sky-600 font-medium">

Consultation Charges

</p>

<h2 className="text-3xl font-bold text-slate-900 mt-2">

Pricing Plans

</h2>

</div>

<Wallet className="text-sky-600 h-8 w-8"/>

</div>

<div className="grid md:grid-cols-3 gap-6 mt-8">

{[
{
icon:<MessageCircle className="h-8 w-8"/>,
title:"Chat",
price:"₹5/min",
desc:"Instant messaging consultation"
},
{
icon:<Phone className="h-8 w-8"/>,
title:"Audio Call",
price:"₹15/min",
desc:"Voice consultation"
},
{
icon:<Video className="h-8 w-8"/>,
title:"Video Call",
price:"₹25/min",
desc:"Face to face guidance"
}
].map((item)=>(

<div

key={item.title}

className="
rounded-3xl
border
border-slate-200
bg-gradient-to-b
from-white
to-sky-50
p-7
text-center
hover:-translate-y-2
hover:shadow-xl
transition-all
duration-300
"

>

<div
className="
mx-auto
w-16
h-16
rounded-2xl
bg-sky-100
flex
items-center
justify-center
text-sky-600
"
>

{item.icon}

</div>

<h3
className="
text-xl
font-bold
text-slate-900
mt-5
"
>

{item.title}

</h3>

<p className="text-slate-500 mt-2">

{item.desc}

</p>

<div
className="
mt-6
text-3xl
font-bold
text-sky-600
"
>

{item.price}

</div>

<Button

className="
mt-6
w-full
rounded-xl
bg-gradient-to-r
from-sky-600
to-cyan-600
hover:from-sky-700
hover:to-cyan-700
"

disabled={!isOnline}

onClick={(e)=>{

e.stopPropagation();

startChat();

}}

>

Start Now

</Button>

</div>

))}

</div>

</div>
{/* Skills */}

<div
className="
bg-white/90
backdrop-blur-md
rounded-[32px]
border
border-slate-200
shadow-[0_20px_60px_rgba(15,139,184,.10)]
p-8
"
>

<div className="flex items-center justify-between">

<div>

<p className="text-sky-600 font-medium">

Expertise

</p>

<h2 className="text-3xl font-bold text-slate-900 mt-2">

Specializations

</h2>

</div>

<div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center">

<Star className="text-sky-600"/>

</div>

</div>

<div className="flex flex-wrap gap-4 mt-8">

{(astrologer.specializations || []).length > 0 ? (

(astrologer.specializations || []).map((skill:string)=>(

<div
key={skill}
className="
px-5
py-3
rounded-full
bg-sky-100
text-sky-700
font-medium
hover:bg-sky-600
hover:text-white
transition
"
>

{skill}

</div>

))

) : (

<p className="text-slate-500">

No specializations available.

</p>

)}

</div>

</div>

{/* Languages */}

<div
className="
bg-white/90
backdrop-blur-md
rounded-[32px]
border
border-slate-200
shadow-[0_20px_60px_rgba(15,139,184,.10)]
p-8
"
>

<div className="flex items-center gap-4">

<div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center">

<Languages className="text-sky-600"/>

</div>

<div>

<h2 className="text-3xl font-bold text-slate-900">

Languages

</h2>

<p className="text-slate-500">

Communication Languages

</p>

</div>

</div>

<div className="flex flex-wrap gap-4 mt-8">

{(astrologer.languages || []).length > 0 ? (

(astrologer.languages || []).map((language:string)=>(

<div
key={language}
className="
px-5
py-3
rounded-full
border
border-sky-200
bg-sky-50
text-sky-700
font-medium
"
>

{language}

</div>

))

) : (

<p className="text-slate-500">

No languages added.

</p>

)}

</div>

</div>

{/* Reviews */}

<div
className="
bg-gradient-to-r
from-sky-600
to-cyan-600
rounded-[32px]
overflow-hidden
relative
p-8
text-white
"
>

<div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10"/>

<div className="absolute -left-10 -bottom-10 w-32 h-32 rounded-full bg-white/10"/>

<div className="relative">

<h2 className="text-3xl font-bold">

Why Clients Trust Me?

</h2>

<p className="mt-5 text-sky-100 leading-8">

✔ 7+ Years Experience

<br/>

✔ 120+ Happy Clients

<br/>

✔ 95% Positive Reviews

<br/>

✔ Accurate Astrology Guidance

</p>

<Button

className="
mt-8
bg-white
text-sky-700
hover:bg-slate-100
rounded-xl
"

disabled={!isOnline}

onClick={(e)=>{

e.stopPropagation();

startChat();

}}

>

<MessageCircle className="mr-2 h-4 w-4"/>

Chat Now

</Button>

</div>

</div>
{/* Bottom CTA */}

<div
className="
rounded-[32px]
bg-white/90
backdrop-blur-md
border
border-slate-200
shadow-md
p-8
"
>

<div className="flex flex-col lg:flex-row items-center justify-between gap-6">

<div>

<p className="text-sky-600 font-medium">

Need Guidance?

</p>

<h2 className="text-3xl font-bold text-slate-900 mt-2">

Start Your Spiritual Journey Today

</h2>

<p className="text-slate-500 mt-3 max-w-xl">

Connect instantly with this psychic and receive
accurate guidance for love, career, finance,
marriage and life decisions.

</p>

</div>

<Button

size="lg"

className="
rounded-xl
bg-gradient-to-r
from-sky-600
to-cyan-600
hover:from-sky-700
hover:to-cyan-700
"

disabled={!isOnline}

onClick={(e)=>{

e.stopPropagation();

startChat();

}}

>

<MessageCircle className="mr-2 h-5 w-5"/>

Start Consultation

</Button>

</div>

</div>

</div>
</div>
</div>

</div>

);

};

export default PsychicDetails; 