import { CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PsychicConfirmation = () => {

const navigate = useNavigate();

const data = JSON.parse(
localStorage.getItem(
"psychicOnboarding"
) || "{}"
);

return (

<div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-100 flex items-center justify-center px-8">

<div className="max-w-5xl w-full bg-white rounded-[40px] shadow-2xl p-10">

<div className="grid grid-cols-2 gap-10 items-center">

{/* LEFT */}

<div>

<div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">

<CheckCircle2
size={45}
className="text-green-600"
/>

</div>

<div className="mt-6">

<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm">

<Sparkles size={15}/>

Profile Completed

</div>

<h1 className="text-5xl font-bold mt-6 leading-tight">

Congratulations 🎉

</h1>

<p className="mt-5 text-gray-500 leading-7 text-lg">

Your psychic profile has been submitted successfully.

You can now start receiving consultation requests and build your audience.

</p>

</div>


{/* Checklist */}

<div className="mt-10 space-y-4">

<div className="flex items-center gap-3">

<CheckCircle2
size={18}
className="text-green-500"
/>

Professional information completed

</div>

<div className="flex items-center gap-3">

<CheckCircle2
size={18}
className="text-green-500"
/>

Skills selected

</div>

<div className="flex items-center gap-3">

<CheckCircle2
size={18}
className="text-green-500"
/>

Pricing configured

</div>

<div className="flex items-center gap-3">

<CheckCircle2
size={18}
className="text-green-500"
/>

Profile uploaded

</div>

</div>

</div>



{/* RIGHT */}

<div className="bg-slate-50 rounded-3xl p-8">

<div className="flex flex-col items-center">

<img
src={
data.profilePhoto ||
"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
}
className="w-32 h-32 rounded-full object-cover border-[6px] border-white shadow-lg"
/>

<h2 className="text-2xl font-bold mt-5">

{data.displayName}

</h2>

<p className="text-gray-500 mt-2">

{data.bio || "Psychic Profile"}

</p>


<div className="flex flex-wrap justify-center gap-2 mt-6">

{(data.skills || [])
.slice(0,4)
.map((skill:string)=>(

<div
key={skill}
className="px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm"
>

{skill}

</div>

))}

</div>

</div>


<div className="mt-8 space-y-4">

<button
onClick={() =>
navigate("/psychic-dashboard")
}
className="w-full h-11 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium flex items-center justify-center gap-2"
>

Go To Dashboard

<ArrowRight size={18}/>

</button>

<button
onClick={() =>
navigate("/professional-info")
}
className="w-full h-11 rounded-xl border font-medium"
>

Edit Profile

</button>

</div>

</div>

</div>

</div>

</div>

);

};

export default PsychicConfirmation;