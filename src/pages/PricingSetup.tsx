import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageCircle,
  Phone,
  Video
} from "lucide-react";

const PricingSetup = () => {

const navigate = useNavigate();

const [pricing,setPricing] = useState({

chatPrice:"",
voicePrice:"",
videoPrice:""

});

const handleContinue=()=>{

const existingData=JSON.parse(
localStorage.getItem(
"psychicOnboarding"
)||"{}"
);

localStorage.setItem(

"psychicOnboarding",

JSON.stringify({

...existingData,
...pricing

})

);

navigate("/profile-photo-upload");

};

return(

<div className="min-h-screen bg-slate-100 p-8">

<div className="max-w-6xl mx-auto">

{/* Header */}

<div className="mb-8">

<p className="text-purple-600 font-medium">

STEP 3 / 5

</p>

<h1 className="text-5xl font-bold mt-2">

Pricing Setup

</h1>

<p className="text-gray-500 mt-3">

Set consultation pricing for your services

</p>

</div>



{/* Card */}

<div className="bg-white rounded-[35px] shadow-lg p-8">

<div className="grid grid-cols-3 gap-6">

{/* Chat */}

<div className="border rounded-3xl p-6">

<div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mb-5">

<MessageCircle className="text-purple-600"/>

</div>

<p className="font-semibold text-lg">

Chat Price

</p>

<p className="text-gray-500 text-sm mt-1">

Per minute

</p>

<input
type="number"
placeholder="₹10"
value={pricing.chatPrice}
onChange={(e)=>
setPricing({

...pricing,
chatPrice:e.target.value

})
}
className="w-full h-10 mt-5 px-4 rounded-xl border"
/>

</div>



{/* Voice */}

<div className="border rounded-3xl p-6">

<div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-5">

<Phone className="text-blue-600"/>

</div>

<p className="font-semibold text-lg">

Voice Price

</p>

<p className="text-gray-500 text-sm mt-1">

Per minute

</p>

<input
type="number"
placeholder="₹20"
value={pricing.voicePrice}
onChange={(e)=>
setPricing({

...pricing,
voicePrice:e.target.value

})
}
className="w-full h-10 mt-5 px-4 rounded-xl border"
/>

</div>



{/* Video */}

<div className="border rounded-3xl p-6">

<div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center mb-5">

<Video className="text-pink-600"/>

</div>

<p className="font-semibold text-lg">

Video Price

</p>

<p className="text-gray-500 text-sm mt-1">

Per minute

</p>

<input
type="number"
placeholder="₹30"
value={pricing.videoPrice}
onChange={(e)=>
setPricing({

...pricing,
videoPrice:e.target.value

})
}
className="w-full h-10 mt-5 px-4 rounded-xl border"
/>

</div>

</div>



<div className="mt-10">

<button
onClick={handleContinue}
className="w-full h-11 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium"
>

Continue

</button>

</div>

</div>

</div>

</div>

)

}

export default PricingSetup;