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
  const [showOtp, setShowOtp] = useState(false);        //ayushi
const [otp, setOtp] = useState("");                      //ayushi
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

      // navigate("/verify-otp", {
      //   state: {
      //     mobile: form.mobile,
      //     countryCode,
      //     redirectPath,
      //   },
      // });              //ayushi
      setShowOtp(true);   //ayushi
    } catch (error: any) {
      console.error("Login error:", error);
      alert(error.response?.data?.message || "Login failed!");
    }
  };
  const verifyOtp = () => {

if (otp !== "123") {

alert("Invalid OTP");

return;

}

const user = JSON.parse(localStorage.getItem("user") || "{}");

const defaultRedirect =
user?.role === "Astrologer" ||
user?.Role === "Astrologer"
? "/psychic-dashboard"
: "/astrologer";

setShowOtp(false);

navigate(defaultRedirect);

};

 return (

 <>
   <div className="relative min-h-screen overflow-hidden">

<div
className="absolute inset-0 bg-cover bg-center"
style={{
backgroundImage:"url('/images/astrology-bg.jpg')"
}}
/>

<div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />

<div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-sky-300/20 rounded-full blur-[140px]" />

<div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-cyan-300/20 rounded-full blur-[140px]" />
<div className="relative z-10 min-h-screen flex justify-center px-8 pt-12">
<div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-20 items-start">

{/* LEFT */}
<div className="hidden lg:flex items-center justify-center">

<div className="max-w-[560px] w-full">

<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100 text-sky-700">

<Sparkles size={16}/>

AI Powered Astrology

</div>

<h1

className="

text-6xl

font-bold

text-slate-900

leading-tight

mt-5


"

>

Discover Your

<br/>

Cosmic Journey

</h1>

<p

className="

text-lg

text-slate-600

leading-8

mt-5

max-w-xl

"

>

Connect with trusted astrologers,
generate birth charts,
explore horoscopes and
receive personalized guidance.

</p>

<div className="grid grid-cols-3 gap-5 mt-12">

<div className="bg-white/90 rounded-3xl p-6 shadow-lg border">

<h2 className="text-3xl font-bold text-sky-600">

12K+

</h2>

<p className="text-slate-500 mt-2">

Users

</p>

</div>

<div className="bg-white/90 rounded-3xl p-6 shadow-lg border">

<h2 className="text-3xl font-bold text-sky-600">

4.9★

</h2>

<p className="text-slate-500 mt-2">

Rating

</p>

</div>

<div className="bg-white/90 rounded-3xl p-6 shadow-lg border">

<h2 className="text-3xl font-bold text-sky-600">

24/7

</h2>

<p className="text-slate-500 mt-2">

Support

</p>

</div>

</div>

</div>
</div>

{/* LOGIN CARD */}

<div

className="

bg-white/90

backdrop-blur-md

rounded-[36px]

border

border-white

shadow-[0_20px_60px_rgba(15,139,184,.18)]

p-10

"

>

<div className="text-center">

<div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full">

<Sparkles size={16}/>

Welcome Back

</div>

<h1 className="text-5xl font-bold text-slate-900 mt-6">

Login

</h1>

<p className="text-slate-500 mt-5">

Enter your mobile number to continue.

</p>

</div>

<div className="flex justify-center gap-4 mt-8">

{[
{
value:"user",
label:"User"
},
{
value:"astrologer",
label:"Psychic"
}
].map((option)=>(

<button

key={option.value}

type="button"

onClick={()=>setRole(option.value as any)}

className={`

h-11

px-6

rounded-full

border

transition

${
role===option.value

?

"bg-sky-600 text-white border-sky-600"

:

"bg-white border-slate-300"

}

`}

>

{option.label}

</button>

))}

</div>

<form

onSubmit={handleSubmit}

className="space-y-6 mt-4"

><div>

<Label className="mb-3 block text-slate-700 font-medium">

Mobile Number

</Label>

<div
className="
flex
h-14
overflow-hidden
rounded-2xl
border
border-slate-200
bg-slate-50
focus-within:border-sky-500
transition
"
>

<select

value={countryCode}

onChange={(e)=>setCountryCode(e.target.value)}

className="
px-5
bg-transparent
outline-none
border-r
border-slate-200
"

>

<option value="+1">+1 US</option>

<option value="+91">+91 India</option>

<option value="+44">+44 UK</option>

<option value="+61">+61 Australia</option>

<option value="+971">+971 UAE</option>

</select>

<input

name="mobile"

type="tel"

placeholder="Enter Mobile Number"

value={form.mobile}

onChange={handleChange}

required

className="
flex-1
bg-transparent
px-5
outline-none
"

/>

</div>

</div>

<div

className="
rounded-2xl
bg-sky-50
border
border-sky-100
p-5
"

>

<p className="font-semibold text-slate-800">

✨ Secure OTP Login

</p>

<p className="text-sm text-slate-500 mt-2 leading-6">

We'll send a One-Time Password (OTP)
to verify your mobile number securely.

</p>

</div>

<button

type="submit"

className="
w-full
h-14
rounded-2xl
bg-gradient-to-r
from-sky-600
to-cyan-600
text-white
font-semibold
shadow-lg
hover:shadow-xl
hover:-translate-y-1
transition
duration-300
"

>

Send OTP

</button>

<div className="text-center">

<p className="text-slate-500">

Don't have an account?

<a

href="/signup"

className="

ml-2

font-semibold

text-sky-600

hover:text-sky-700

"

>

Sign Up

</a>

</p>

</div>

<div className="grid grid-cols-3 gap-4 mt-">

<div
className="
bg-sky-50
rounded-2xl
p-4
text-center
"
>

<User className="mx-auto text-sky-600"/>

<p className="text-xs mt-3 text-slate-600">

Secure

</p>

</div>

<div
className="
bg-sky-50
rounded-2xl
p-4
text-center
"
>

<Star className="mx-auto text-sky-600"/>

<p className="text-xs mt-3 text-slate-600">

Trusted

</p>

</div>

<div
className="
bg-sky-50
rounded-2xl
p-4
text-center
"
>

<Sparkles className="mx-auto text-sky-600"/>

<p className="text-xs mt-3 text-slate-600">

AI Powered

</p>

</div>

</div></form>
{/* Footer */}

<div className="mt-10 pt-6 border-t border-slate-200">

<div className="flex flex-col sm:flex-row items-center justify-between gap-4">

<p className="text-sm text-slate-500">

© 2026 Astrosky. All Rights Reserved.

</p>

<div className="flex items-center gap-5 text-sm">

<a
href="#"
className="text-slate-500 hover:text-sky-600 transition"
>

Privacy Policy

</a>

<a
href="#"
className="text-slate-500 hover:text-sky-600 transition"
>

Terms

</a>

<a
href="#"
className="text-slate-500 hover:text-sky-600 transition"
>

Support

</a>

</div>

</div>

</div>

</div>

</div>

</div>
</div>
{showOtp && (

<div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">

<div className="w-[340px] rounded-2xl bg-white shadow-2xl overflow-hidden">

{/* Header */}

<div className="px-6 pt-5">

<h2 className="text-lg font-semibold text-slate-900">

OTP Verification

</h2>

<p className="text-sm text-slate-500 mt-1">

Enter OTP sent to

</p>

<p className="text-sky-600 font-semibold text-sm mt-1">

{countryCode} {form.mobile}

</p>

</div>

{/* Body */}

<div className="px-6 py-5">

<input

type="text"

value={otp}

onChange={(e)=>setOtp(e.target.value)}

placeholder="1234"

maxLength={4}

className="
w-full
h-11
rounded-xl
border
border-slate-300
text-center
text-xl
tracking-[12px]
font-semibold
outline-none
focus:border-sky-500
"

/>

<p className="text-xs text-slate-400 mt-3">

Demo OTP : <span className="font-semibold">123</span>

</p>

<div className="flex gap-3 mt-6">

<button

type="button"

onClick={()=>{
setShowOtp(false);
setOtp("");
}}

className="
flex-1
h-10
rounded-lg
border
border-slate-300
hover:bg-slate-50
"

>

Cancel

</button>

<button

type="button"

onClick={verifyOtp}

className="
flex-1
h-10
rounded-lg
bg-sky-600
text-white
hover:bg-sky-700
"

>

Verify

</button>

</div>

</div>

</div>

</div>

)}
 </>  
);
};

export default Login;
