import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, User, Star } from "lucide-react";
import { loginUser } from "../api/auth";

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<"user" | "astrologer">("user");
  const [countryCode, setCountryCode] = useState("+1");
  const [form, setForm] = useState({
    // email: "",
    // password: ""
    mobile: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await loginUser({
        mobile: form.mobile,
        otp: "123",
      });

      console.log("Login response:", response);

      const token = response.accessToken || response.token;
      if (token) {
        localStorage.setItem("token", token);
      }

      if (response.user) {
        localStorage.setItem("user", JSON.stringify(response.user));
      }

      const redirectPath =
        response.user?.role === "Astrologer" ||
        response.user?.Role === "Astrologer"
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
      console.error("Login error:", error);
      alert(error.response?.data?.message || "Login failed!");
    }
  };

 return (

<div className="min-h-screen bg-white">

<div className="grid lg:grid-cols-2 min-h-screen">

{/* LEFT IMAGE SECTION */}

<div className="relative hidden lg:block">

<img
src="https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?q=80&w=1600"
alt="Astrology"
className="w-full h-screen object-cover"
/>

<div className="absolute inset-0 bg-black/25"/>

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

Unlock Your Cosmic Journey ✨

</h2>

<p className="text-gray-200 mt-6 text-lg leading-8">

Discover personalized astrology insights,
daily guidance and connect with experts.

</p>

</div>

</div>


{/* RIGHT LOGIN */}

<div className="flex items-center justify-center p-10">

<div className="w-full max-w-lg">

<div className="mb-10">

<h1 className="text-5xl font-bold">

Welcome Back

</h1>

<p className="text-gray-500 mt-4 text-lg">

Enter your mobile number to continue

</p>

<div className="flex flex-wrap gap-3 mt-6">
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

</div>


<form
onSubmit={handleSubmit}
className="space-y-7"
>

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
placeholder="Mobile Number"
value={form.mobile}
onChange={handleChange}
required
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

Send OTP

</button>



<div className="text-center">

<p className="text-gray-500">

Don't have an account?

<a
href="/signup"
className="ml-2 text-purple-600 font-semibold"
>

Sign up

</a>

</p>

</div>


<div className="mt-10 flex items-center justify-center gap-6 text-gray-400">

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

);
};

export default Login;
