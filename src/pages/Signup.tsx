import { useState } from "react";
import { registerUser } from "../api/auth";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Sparkles, User, Star } from "lucide-react";

const Signup = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<"user" | "astrologer">("user");
  const [countryCode, setCountryCode] = useState("+1");
  const [otp, setOtp] = useState("");
  const [form, setForm] = useState({
    name: "",
    // email: "",
    // password: "",
    // confirmPassword: "",
    mobile:"",
    otp: "",
  });

  const countryNameMap: Record<string, string> = {
    "+1": "United States",
    "+91": "India",
    "+44": "United Kingdom",
    "+61": "Australia",
    "+971": "UAE",
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await registerUser({
        username: form.name,
        mobile: form.mobile,
        countryCode: countryCode,
        countryName: countryNameMap[countryCode] || "",
        role: role === "user" ? "User" : "Astrologer",
      });

      console.log("Signup response:", response);

      if (response.accessToken) {
        localStorage.setItem("token", response.accessToken);
      }

      if (response.user) {
        localStorage.setItem("user", JSON.stringify(response.user));
      }

      const redirectPath =
        role === "astrologer"
          ? "/psychic-dashboard"
          : "/astrologer";

      navigate("/verify-otp", {
        state: {
          mobile: form.mobile,
          countryCode,
          redirectPath,
        },
      });
    } catch (error: any) {
      console.error("Signup error:", error);
      alert(error.response?.data?.message || "Signup failed!");
    }
  };

  // return (
  //   <div className="min-h-screen bg-background">
  //     {/* <Navbar /> */}
  //     <div className="pt-24 pb-16 px-4">
  //       <div className="max-w-2xl mx-auto text-center mb-10">
  //         <h1 className="text-3xl md:text-4xl font-bold font-heading text-foreground">
  //           Create Your Account
  //         </h1>
  //         <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
  //           Start with your basic details
  //         </p>
  //       </div>

  //       <form
  //         onSubmit={handleSubmit}
  //         className="max-w-2xl mx-auto bg-card rounded-2xl shadow-lg p-8 space-y-6"
  //       >

  //         <div className="space-y-2">
  //           <Label htmlFor="name">Full Name</Label>
  //           <Input
  //             id="name"
  //             name="name"
  //             placeholder="Your full name"
  //             required
  //             value={form.name}
  //             onChange={handleChange}
  //           />
  //         </div>

  //         <div className="space-y-2">
  //           <Label htmlFor="countryCode">Country Code</Label>
  //           <select
  //             value={countryCode}
  //             onChange={(e) => setCountryCode(e.target.value)}
  //             className="w-full mt-2 px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-purple-500"
  //           >
  //             <option value="+1">United States (+1)</option>
  //             <option value="+91">India (+91)</option>
  //             <option value="+44">United Kingdom (+44)</option>
  //             <option value="+61">Australia (+61)</option>
  //             <option value="+971">UAE (+971)</option>
  //             <option value="+86">China (+86)</option>
  //             <option value="+81">Japan (+81)</option>
  //             <option value="+82">South Korea (+82)</option>
  //             <option value="+49">Germany (+49)</option>
  //             <option value="+33">France (+33)</option>
  //             <option value="+39">Italy (+39)</option>
  //             <option value="+7">Russia (+7)</option>
  //             <option value="+55">Brazil (+55)</option>
  //             <option value="+27">South Africa (+27)</option>
  //             <option value="+92">Pakistan (+92)</option>
  //             <option value="+880">Bangladesh (+880)</option>
  //             <option value="+94">Sri Lanka (+94)</option>
  //             <option value="+977">Nepal (+977)</option>
  //             <option value="+93">Afghanistan (+93)</option>
  //             <option value="+65">Singapore (+65)</option>
  //             <option value="+60">Malaysia (+60)</option>
  //             <option value="+66">Thailand (+66)</option>
  //             <option value="+62">Indonesia (+62)</option>
  //             <option value="+64">New Zealand (+64)</option>
  //             <option value="+1">Canada (+1)</option>
  //           </select>
  //         </div>

  //         <div>
  //           <div className="space-y-2">
  //             <Label htmlFor="mobileNumber">Mobile Number</Label>
  //             <Input
  //               id="mobileNumber"
  //               name="mobile"
  //               type="tel"
  //               placeholder="Enter your mobile number"
  //               required
  //               minLength={10}
  //               value={form.mobile}
  //               // value={form.password}
  //               onChange={handleChange}
  //             />
  //           </div>
           
  //         </div>

       
  //         <Button
  //           type="submit"
  //           size="lg"
  //           className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white py-4 rounded-full font-semibold mt-2 hover:opacity-90"
  //         >
  //           {/* <Sparkles className="h-5 w-5" />{" "} */}
  //           {role === "user"
  //             ? "Create Account & Send OTP"
  //             : "Sign Up as Astrologer"}
  //         </Button>

  //         <p className="text-center text-purple-600 mt-5 text-sm cursor-pointer">
  //           Already have an account?{" "}
  //           <a
  //             href="/login"
  //             className="text-center text-purple-600 mt-5 text-sm cursor-pointer"
  //           >
  //             Login
  //           </a>
  //         </p>
  //       </form>
  //     </div>
  //   </div>
  // );
return (

<div className="min-h-screen bg-white">

<div className="grid lg:grid-cols-2 min-h-screen">

{/* LEFT IMAGE */}

<div className="relative hidden lg:block">

<img
src="https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?q=80&w=1600"
alt="Astrology"
className="w-full h-screen object-cover"
/>

<div className="absolute inset-0 bg-black/30"/>

<div className="absolute top-10 left-10">

<div className="flex items-center gap-3">

<div className="w-14 h-14 rounded-2xl bg-purple-600 flex items-center justify-center">

<Sparkles className="text-white"/>

</div>

<div>

<h1 className="text-4xl font-bold text-white">

Astrosky

</h1>

<p className="text-gray-200">

AI Astrology

</p>

</div>

</div>

</div>


<div className="absolute bottom-20 left-12 max-w-lg">

<h2 className="text-5xl font-bold text-white leading-tight">

Begin Your Cosmic Journey ✨

</h2>

<p className="text-gray-200 mt-6 text-lg leading-8">

Create your account and unlock personalized astrology guidance,
daily insights and expert consultations.

</p>

</div>

</div>



{/* RIGHT FORM */}

<div className="flex items-center justify-center p-10">

<div className="w-full max-w-lg">

<div className="mb-10">

<h1 className="text-5xl font-bold">

Create Account

</h1>

<p className="text-gray-500 mt-4 text-lg">

Start with your basic details

</p>

</div>


<form
onSubmit={handleSubmit}
className="space-y-6"
>

<div className="flex gap-3">
  {[
    { value: "user", label: "User" },
    { value: "astrologer", label: "Psychic" },
  ].map((option) => (
    <button
      key={option.value}
      type="button"
      onClick={() => setRole(option.value as "user" | "astrologer")}
      className={`rounded-full px-4 py-2 border transition ${
        role === option.value
          ? "border-purple-600 bg-purple-50 text-purple-700"
          : "border-gray-300 bg-white text-gray-600"
      }`}
    >
      {option.label}
    </button>
  ))}
</div>

{/* Name */}

<div>

<Label className="mb-2 block">

Full Name

</Label>

<Input
name="name"
placeholder="Your full name"
required
value={form.name}
onChange={handleChange}
className="h-14 rounded-xl"
/>

</div>



{/* Country + Mobile */}

<div>

<Label className="mb-2 block">

Mobile Number

</Label>

<div className="flex border rounded-xl overflow-hidden h-14">

<select
value={countryCode}
onChange={(e)=>
setCountryCode(
e.target.value
)
}
className="
px-5
outline-none
bg-gray-50
border-r
"
>

<option value="+1">
+1 US
</option>

<option value="+91">
+91 India
</option>

<option value="+44">
+44 UK
</option>

<option value="+61">
+61 Australia
</option>

<option value="+971">
+971 UAE
</option>

</select>

<input
name="mobile"
type="tel"
placeholder="Mobile number"
required
value={form.mobile}
onChange={handleChange}
className="
flex-1
px-5
outline-none
"
/>

</div>

</div>



<button
type="submit"
className="
w-full
h-14
rounded-xl
bg-gradient-to-r
from-purple-600
to-indigo-600
text-white
font-semibold
hover:scale-[1.02]
transition
"
>

Create Account & Send OTP

</button>


<div className="text-center">

<p className="text-gray-500">

Already have an account?

<a
href="/login"
className="ml-2 text-purple-600 font-semibold"
>

Login

</a>

</p>

</div>


<div className="mt-10 flex justify-center gap-6 text-gray-400">

<div className="flex items-center gap-2">

<User size={16}/>
<span>Secure</span>

</div>

<div className="flex items-center gap-2">

<Star size={16}/>
<span>Trusted</span>

</div>

<div className="flex items-center gap-2">

<Sparkles size={16}/>
<span>AI Powered</span>

</div>

</div>

</form>

</div>

</div>

</div>

</div>

)
};

export default Signup;
