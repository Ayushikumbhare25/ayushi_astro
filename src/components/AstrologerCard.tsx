// import { Star, Languages, MessageCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { useNavigate } from "react-router-dom";
// import API from "@/api/axios";

// const AstrologerCard = ({ astrologer }: { astrologer: any }) => {
//   const isOnline = astrologer?.status === "Online";
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const status = {
//     text: isOnline ? "Online" : "Offline",
//     color: isOnline ? "bg-green-500" : "bg-gray-400",
//   };
//   const startChat = async () => {
//     try {
//       const res = await API.post(
//         "/chat",
//         { PreferredAstrologerId: astrologer.id },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       navigate(`/chat/${res.data.id}`);
//     } catch (err) {
//       console.error("Chat create error:", err);
//     }
//   };


//   return (
//     <div className="bg-card border p-5 rounded-2xl shadow-sm hover:shadow-lg transition">
//       {/* TOP */}
//       <div className="flex gap-4 items-center">
//         <div className="relative">
//           <Avatar className="h-14 w-14">
//             <AvatarFallback>
//               {astrologer.displayName?.charAt(0) || "A"}
//             </AvatarFallback>
//           </Avatar>
//           <span
//             className={`absolute bottom-0 right-0 h-3 w-3 rounded-full ${status.color}`}
//           />
//         </div>
//         <div>
//           <h3 className="font-semibold text-lg">
//             {astrologer.displayName || "Astrologer"}
//           </h3>
//           <p className="text-xs text-muted-foreground">{status.text}</p>
//         </div>
//       </div>

//       {/* BIO */}
//       <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
//         {astrologer.bio || "No bio available"}
//       </p>

//       {/* SPECIALIZATION */}
//       <div className="flex flex-wrap gap-1 mt-3">
//         {(astrologer.specializations || []).slice(0, 3).map((s: string) => (
//           <Badge key={s}>{s}</Badge>
//         ))}
//       </div>

//       {/* LANGUAGES */}
//       <div className="flex items-center gap-2 mt-3 text-sm">
//         <Languages className="h-4 w-4" />
//         <span>
//           {astrologer.languages?.length
//             ? astrologer.languages.join(", ")
//             : "N/A"}
//         </span>
//       </div>

//       {/* RATING */}
//       <div className="flex items-center gap-2 mt-2 text-sm">
//         <Star className="h-4 w-4 text-yellow-500" />
//         <span>{astrologer.rating || 5}</span>
//       </div>

//       {/* CHAT BUTTON */}
//       <div className="mt-4">
//         <Button
//           className="w-full"
//           disabled={!isOnline}
//           variant={isOnline ? "default" : "secondary"}
//           onClick={startChat} //  use function instead of Link
//         >
//           <MessageCircle className="h-4 w-4 mr-2" />
//           {isOnline ? "Start Chat" : "Offline"}
//         </Button>
        
//          {/* <Button onClick={startChat}>Start Chat</Button> */}
//       </div>
//     </div>
//   );
// };

// export default AstrologerCard;

import { Star, Languages, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";
import API from "@/api/axios";

const AstrologerCard = ({ astrologer }: { astrologer: any }) => {
  const isOnline = astrologer?.status === "Online";
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const status = {
    text: isOnline ? "Online" : "Offline",
    color: isOnline ? "bg-green-500" : "bg-gray-400",
  };
  
  const startChat = async () => {
    try {
      const res = await API.post(
        "/chat",
        { PreferredAstrologerId: astrologer.id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate(`/chat/${res.data.id}`);
    } catch (err) {
      console.error("Chat create error:", err);
    }
  };


//   return (
//   <div
//     onClick={() =>
//       navigate(
//         `/psychic-details/${astrologer.id}`,
//         {
//           state: astrologer
//         }
//       )
//     }
//     className="bg-card border p-5 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
//   >

//     {/* TOP */}

//     <div className="flex gap-4 items-center">

//       <div className="relative">

//         <Avatar className="h-14 w-14">

//           <AvatarFallback>
//             {astrologer.displayName?.charAt(0) || "A"}
//           </AvatarFallback>

//         </Avatar>

//         <span
//           className={`absolute bottom-0 right-0 h-3 w-3 rounded-full ${status.color}`}
//         />

//       </div>

//       <div>

//         <h3 className="font-semibold text-lg">
//           {astrologer.displayName || "Astrologer"}
//         </h3>

//         <p className="text-xs text-muted-foreground">
//           {status.text}
//         </p>

//       </div>

//     </div>

//     {/* BIO */}

//     <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
//       {astrologer.bio || "No bio available"}
//     </p>

//     {/* SPECIALIZATION */}

//     <div className="flex flex-wrap gap-1 mt-3">

//       {(astrologer.specializations || [])
//       .slice(0,3)
//       .map((s:string)=>(

//         <Badge key={s}>
//           {s}
//         </Badge>

//       ))}

//     </div>

//     {/* LANGUAGES */}

//     <div className="flex items-center gap-2 mt-3 text-sm">

//       <Languages className="h-4 w-4"/>

//       <span>

//         {astrologer.languages?.length
//         ? astrologer.languages.join(", ")
//         : "N/A"}

//       </span>

//     </div>

//     {/* RATING */}

//     <div className="flex items-center gap-2 mt-2 text-sm">

//       <Star className="h-4 w-4 text-yellow-500"/>

//       <span>
//         {astrologer.rating || 5}
//       </span>

//     </div>

//     {/* CHAT BUTTON */}

//     <div className="mt-4">

//       <Button
//         className="w-full"
//         disabled={!isOnline}
//         variant={isOnline ? "default":"secondary"}

//         onClick={(e)=>{

//           e.stopPropagation();
//           startChat();

//         }}

//       >

//         <MessageCircle className="h-4 w-4 mr-2"/>

//         {isOnline
//         ? "Start Chat"
//         : "Offline"}

//       </Button>

//     </div>

//   </div>
// );
// return (

// <div
// onClick={()=>
// navigate(
// `/psychic-details/${astrologer.id}`,
// {
// state:astrologer
// }
// )
// }
// className="
// group
// relative
// overflow-hidden
// rounded-[30px]
// bg-[#130b2e]
// border
// border-purple-500/20
// p-6
// cursor-pointer
// transition-all
// duration-500
// hover:-translate-y-2
// hover:shadow-[0_20px_50px_rgba(124,58,237,.35)]
// "
// >

// {/* glow */}

// <div
// className="
// absolute
// top-0
// right-0
// w-[200px]
// h-[200px]
// bg-purple-500/20
// rounded-full
// blur-[90px]
// "
// ></div>

// <div
// className="
// absolute
// bottom-0
// left-0
// w-[150px]
// h-[150px]
// bg-blue-500/10
// rounded-full
// blur-[80px]
// "
// ></div>


// <div className="relative z-10">

// {/* top */}

// <div className="flex justify-between items-start">

// <div className="flex gap-4 items-center">

// <div className="relative">

// <Avatar className="h-16 w-16 border-2 border-purple-500/30">

// <AvatarFallback
// className="
// bg-gradient-to-br
// from-purple-600
// to-indigo-600
// text-white
// font-bold
// text-lg
// "
// >

// {astrologer.displayName?.charAt(0)||"A"}

// </AvatarFallback>

// </Avatar>

// <span
// className={`
// absolute
// bottom-0
// right-0
// h-4
// w-4
// rounded-full
// border-2
// border-[#130b2e]

// ${status.color}
// `}
// />

// </div>


// <div>

// <h3 className="text-xl font-bold text-white">

// {astrologer.displayName || "Astrologer"}

// </h3>

// <p className="text-sm text-gray-400">

// {status.text}

// </p>

// </div>

// </div>


// <div
// className="
// px-3
// py-1
// rounded-full
// bg-purple-500/20
// text-purple-300
// text-xs
// "
// >

// ⭐ {astrologer.rating || 5}

// </div>

// </div>


// {/* bio */}

// <p
// className="
// mt-5
// text-gray-300
// leading-7
// line-clamp-2
// "
// >

// {astrologer.bio || "Cosmic guide ready to help your journey."}

// </p>


// {/* specialization */}

// <div className="flex flex-wrap gap-2 mt-6">

// {(astrologer.specializations||[])
// .slice(0,3)
// .map((s:string)=>(

// <Badge
// key={s}
// className="
// bg-purple-500/15
// text-purple-200
// border
// border-purple-500/20
// hover:bg-purple-500/30
// "
// >

// {s}

// </Badge>

// ))}

// </div>


// {/* languages */}

// <div
// className="
// flex
// items-center
// gap-2
// mt-5
// text-sm
// text-gray-300
// "
// >

// <Languages
// className="
// h-4
// w-4
// text-purple-400
// "
// />

// <span>

// {astrologer.languages?.length
// ?
// astrologer.languages.join(", ")
// :
// "N/A"}

// </span>

// </div>


// {/* button */}

// <div className="mt-7">

// <Button
// className="
// w-full
// h-11
// rounded-full
// bg-gradient-to-r
// from-purple-600
// to-indigo-600
// hover:from-purple-700
// hover:to-indigo-700
// "
// disabled={!isOnline}
// onClick={(e)=>{

// e.stopPropagation();
// startChat();

// }}
// >

// <MessageCircle className="h-4 w-4 mr-2"/>

// {
// isOnline
// ?
// "Start Chat"
// :
// "Offline"
// }

// </Button>

// </div>

// </div>

// </div>

// );
return (

<div
onClick={()=>
navigate(
`/psychic-details/${astrologer.id}`,
{
state:astrologer
}
)
}
className="
group
relative
overflow-hidden
rounded-[30px]
bg-[#F7FCFE]
border
border-[#DDEDF5]
p-6
cursor-pointer
transition-all
duration-500
hover:-translate-y-2
hover:shadow-[0_20px_50px_rgba(15,139,184,.18)]
"
>

{/* glow */}

<div
className="
absolute
top-0
right-0
w-[200px]
h-[200px]
bg-cyan-100/70
rounded-full
blur-[90px]
"
></div>

<div
className="
absolute
bottom-0
left-0
w-[150px]
h-[150px]
bg-blue-100/60
rounded-full
blur-[80px]
"
></div>


<div className="relative z-10">

{/* top */}

<div className="flex justify-between items-start">

<div className="flex gap-4 items-center">

<div className="relative">

<Avatar className="h-16 w-16 border-2 border-[#B8E7F7]">

<AvatarFallback
className="
bg-gradient-to-br
from-[#0F8BB8]
to-cyan-500
text-white
font-bold
text-lg
"
>

{astrologer.displayName?.charAt(0)||"A"}

</AvatarFallback>

</Avatar>

<span
className={`
absolute
bottom-0
right-0
h-4
w-4
rounded-full
border-2
border-white

${status.color}
`}
/>

</div>


<div>

<h3 className="text-xl font-bold text-[#062A47]">

{astrologer.displayName || "Astrologer"}

</h3>

<p className="text-sm text-[#6C879A]">

{status.text}

</p>

</div>

</div>


<div
className="
px-3
py-1
rounded-full
bg-[#DDF3FA]
text-[#0F8BB8]
text-xs
font-medium
"
>

⭐ {astrologer.rating || 5}

</div>

</div>


{/* bio */}

<p
className="
mt-5
text-[#6C879A]
leading-7
line-clamp-2
"
>

{astrologer.bio || "Cosmic guide ready to help your journey."}

</p>


{/* specialization */}

<div className="flex flex-wrap gap-2 mt-6">

{(astrologer.specializations||[])
.slice(0,3)
.map((s:string)=>(

<Badge
key={s}
className="
bg-[#EAF6FB]
text-[#0F8BB8]
border
border-[#CDEAF5]
hover:bg-[#DDF3FA]
"
>

{s}

</Badge>

))}

</div>


{/* languages */}

<div
className="
flex
items-center
gap-2
mt-5
text-sm
text-[#6C879A]
"
>

<Languages
className="
h-4
w-4
text-[#0F8BB8]
"
/>

<span>

{astrologer.languages?.length
?
astrologer.languages.join(", ")
:
"N/A"}

</span>

</div>


{/* button */}

<div className="mt-7">

<Button
className="
w-full
h-11
rounded-full
bg-[#0F8BB8]
hover:bg-[#0C79A0]
text-white
"
disabled={!isOnline}
onClick={(e)=>{

e.stopPropagation();
startChat();

}}
>

<MessageCircle className="h-4 w-4 mr-2"/>

{
isOnline
?
"Start Chat"
:
"Offline"
}

</Button>

</div>

</div>

</div>

);
};

export default AstrologerCard;
