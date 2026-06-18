import { useNavigate } from "react-router-dom";
import {
  User,
  Briefcase,
  DollarSign,
  Star
} from "lucide-react";
import { updateProfile } from "@/api/auth";

const ReviewSubmit = () => {

const navigate=useNavigate();

const data=JSON.parse(
localStorage.getItem(
"psychicOnboarding"
)||"{}"
);

const handleSubmit=async()=>{
  const token = localStorage.getItem("token");
  const onboardingData = JSON.parse(
    localStorage.getItem("psychicOnboarding") || "{}"
  );

  if (!token) {
    alert("Please log in before submitting your psychic profile.");
    return;
  }

  try {
    const payload = {
      displayName: onboardingData.displayName,
      bio: onboardingData.bio,
      specializations: onboardingData.skills || [],
      languages: onboardingData.languages || [],
      experience: onboardingData.experience,
      chatPrice: onboardingData.chatPrice || 0,
      voicePrice: onboardingData.voicePrice || 0,
      videoPrice: onboardingData.videoPrice || 0,
      profilePhoto: onboardingData.profilePhoto,
    };

    const response = await updateProfile(payload, token);

    const user = JSON.parse(localStorage.getItem("user") || "{}") || {};
    if (response?.astrologer?.id) {
      user.role = "Astrologer";
      user.Role = "Astrologer";
      user.astrologerId = response.astrologer.id;
      user.AstrologerId = response.astrologer.id;
      localStorage.setItem("user", JSON.stringify(user));
    }

    navigate("/psychic-confirmation");
  } catch (err) {
    console.error("Submit error:", err);
    alert("Unable to submit psychic onboarding right now. Please try again.");
  }
};

return(

<div className="min-h-screen bg-slate-100 p-8">

<div className="max-w-6xl mx-auto">

{/* Header */}

<div className="mb-8">

<p className="text-purple-600 font-medium">

STEP 5 / 5

</p>

<h1 className="text-5xl font-bold mt-2">

Review & Submit

</h1>

<p className="text-gray-500 mt-3">

Review all information before publishing

</p>

</div>


<div className="grid grid-cols-3 gap-8">

{/* LEFT */}

<div className="bg-white rounded-[35px] shadow-lg p-8">

<div className="flex flex-col items-center">

<img
src={
data.profilePhoto ||
"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
}
className="w-28 h-28 rounded-full object-cover"
/>

<h2 className="text-2xl font-bold mt-4">

{data.displayName}

</h2>

<p className="text-gray-500 mt-2 text-center">

{data.bio}

</p>

</div>

</div>


{/* RIGHT */}

<div className="col-span-2 space-y-6">

{/* Professional */}

<div className="bg-white rounded-3xl shadow p-6">

<div className="flex items-center gap-3 mb-4">

<User className="text-purple-600"/>

<h3 className="font-bold text-xl">

Professional Info

</h3>

</div>

<p>
Experience: {data.experience}
</p>

<p className="mt-2">

Languages:

{" "}

{data.languages?.join(", ")}

</p>

</div>


{/* Skills */}

<div className="bg-white rounded-3xl shadow p-6">

<div className="flex items-center gap-3 mb-4">

<Briefcase className="text-purple-600"/>

<h3 className="font-bold text-xl">

Skills

</h3>

</div>

<div className="flex flex-wrap gap-3">

{(data.skills || []).map(
(skill:string)=>(

<div
key={skill}
className="px-4 py-2 rounded-full bg-purple-100 text-purple-700"
>

{skill}

</div>

))
}

</div>

</div>


{/* Pricing */}

<div className="bg-white rounded-3xl shadow p-6">

<div className="flex items-center gap-3 mb-4">

<DollarSign className="text-purple-600"/>

<h3 className="font-bold text-xl">

Pricing

</h3>

</div>

<div className="grid grid-cols-3 gap-4">

<div className="border rounded-xl p-4">

<p className="font-medium">

Chat

</p>

<p className="text-purple-600">

₹{data.chatPrice}/min

</p>

</div>

<div className="border rounded-xl p-4">

<p className="font-medium">

Voice

</p>

<p className="text-purple-600">

₹{data.voicePrice}/min

</p>

</div>

<div className="border rounded-xl p-4">

<p className="font-medium">

Video

</p>

<p className="text-purple-600">

₹{data.videoPrice}/min

</p>

</div>

</div>

</div>

</div>

</div>


{/* Submit */}

<button
onClick={handleSubmit}
className="w-full h-11 mt-8 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium"
>

Publish Profile

</button>

</div>

</div>

)

}

export default ReviewSubmit;