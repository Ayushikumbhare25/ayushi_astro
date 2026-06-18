import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, ImagePlus } from "lucide-react";

const ProfilePhotoUpload = () => {

const navigate = useNavigate();

const [preview,setPreview]=useState("");

const handleImage=(e:React.ChangeEvent<HTMLInputElement>)=>{
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === "string") {
      setPreview(reader.result);
    }
  };
  reader.readAsDataURL(file);
};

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
profilePhoto:preview

})

);

navigate("/review-submit");

};

return(

<div className="min-h-screen bg-slate-100 p-8">

<div className="max-w-6xl mx-auto">

{/* Header */}

<div className="mb-8">

<p className="text-purple-600 font-medium">
STEP 4 / 5
</p>

<h1 className="text-5xl font-bold mt-2">
Profile Photo
</h1>

<p className="text-gray-500 mt-3">
Upload a professional profile image
</p>

</div>


{/* Main Card */}

<div className="bg-white rounded-[35px] shadow-lg p-10">

<div className="flex flex-col items-center">

{/* Preview */}

<div className="w-36 h-36 rounded-full overflow-hidden border-[6px] border-purple-100 shadow-md">

{preview ? (

<img
src={preview}
className="w-full h-full object-cover"
/>

):(

<div className="w-full h-full flex items-center justify-center bg-gray-100">

<ImagePlus
size={40}
className="text-gray-400"
/>

</div>

)}

</div>


<p className="mt-6 text-gray-500">
Upload a profile image users will see
</p>


{/* Upload Button */}

<label className="mt-8 cursor-pointer">

<div className="h-11 px-8 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white flex items-center gap-3">

<Upload size={18}/>

Upload Image

</div>

<input
hidden
type="file"
accept="image/*"
onChange={handleImage}
/>

</label>


{/* Continue */}

<button
onClick={handleContinue}
className="w-full h-11 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium mt-10"
>

Continue

</button>

</div>

</div>

</div>

</div>

)

}

export default ProfilePhotoUpload;