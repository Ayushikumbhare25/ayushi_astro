import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  BadgeDollarSign,
  Users,
  Star
} from "lucide-react";

const BecomePsychic = () => {

const navigate = useNavigate();

return (

<div className="min-h-screen bg-gradient-to-br from-purple-50 via-slate-50 to-indigo-100 flex items-center justify-center px-8">

<div className="max-w-7xl w-full grid grid-cols-2 gap-12 items-center">

{/* Left */}

<div>

<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-medium">

<Sparkles size={16}/>

Become Premium Psychic

</div>

<h1 className="text-6xl font-bold mt-6 leading-tight">

Turn Your Knowledge Into
<span className="text-purple-600"> Income</span>

</h1>

<p className="mt-6 text-gray-600 text-lg leading-8">

Join our premium psychic network and connect with
high-intent clients in real time.

Build your profile, offer consultations,
and grow your audience.

</p>


<div className="grid grid-cols-3 gap-4 mt-10">

<div className="bg-white p-5 rounded-2xl shadow">

<BadgeDollarSign className="text-purple-600 mb-3"/>

<p className="font-semibold">
Earn
</p>

<p className="text-sm text-gray-500">
Flexible income
</p>

</div>


<div className="bg-white p-5 rounded-2xl shadow">

<Users className="text-purple-600 mb-3"/>

<p className="font-semibold">
Clients
</p>

<p className="text-sm text-gray-500">
Grow audience
</p>

</div>


<div className="bg-white p-5 rounded-2xl shadow">

<Star className="text-purple-600 mb-3"/>

<p className="font-semibold">
Premium
</p>

<p className="text-sm text-gray-500">
Featured profile
</p>

</div>

</div>

</div>


{/* Right */}

<div className="bg-white rounded-[40px] p-10 shadow-2xl">

<img
src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
className="w-72 mx-auto"
/>

<h2 className="text-3xl font-bold text-center mt-6">

Ready to become a Psychic?

</h2>

<p className="text-gray-500 text-center mt-3">

Complete a few steps and publish your profile

</p>


<button
onClick={() =>
navigate("/professional-info")
}
className="w-full h-12 rounded-xl mt-8 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:scale-[1.02] transition"
>

Start Setup

</button>

</div>

</div>

</div>

);

};

export default BecomePsychic;