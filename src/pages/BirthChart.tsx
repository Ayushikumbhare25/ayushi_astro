import { useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  User,
  Stars,
  Sun,
  Moon,
  Heart,
  Briefcase,
  Activity
} from "lucide-react";

import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const BirthChart = () => {

const [form,setForm]=useState({

name:"",
dob:"",
time:"",
birthPlace:"",
gender:""

});

const handleChange=(e:any)=>{

setForm({

...form,
[e.target.name]:e.target.value

})

};

return(

<>

<Navbar/>

<div className="relative min-h-screen pt-24 pb-14 overflow-hidden">

  {/* Background Image */}

  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2000')"
    }}
  />

  {/* White Overlay */}

  <div className="absolute inset-0 bg-[#EAF6FB]/85 backdrop-blur-[2px]" />

  {/* Content */}

  <div className="relative z-10">

<div className="max-w-7xl mx-auto px-6">

{/* Hero */}

<div className="text-center mb-14">

<div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full">

<Sparkles size={16}/>

Birth Chart Generator

</div>

<h1 className="text-5xl font-bold text-slate-900 mt-6">

Generate Your Personalized Kundli

</h1>

<p className="text-slate-500 text-lg mt-5 max-w-3xl mx-auto">

Generate an accurate Vedic birth chart using your birth
details and receive personalized astrological insights
based on planetary positions and zodiac alignments.

</p>

</div>

<div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10">

{/* LEFT */}

<div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">

<h2 className="text-2xl font-bold text-slate-900">

Your Birth Details

</h2>

<p className="text-slate-500 mt-2">

Fill in your birth information to generate your
personalized Kundli.

</p>

<div className="grid md:grid-cols-2 gap-6 mt-8">

{/* Name */}

<div>

<label className="text-sm font-medium text-slate-700">

Full Name

</label>

<div className="relative mt-2">

<User className="absolute left-4 top-3.5 h-5 w-5 text-slate-400"/>

<Input

name="name"
value={form.name}
onChange={handleChange}
placeholder="Enter your name"

className="pl-12 h-12 rounded-xl"

/>

</div>

</div>

{/* DOB */}

<div>

<label className="text-sm font-medium text-slate-700">

Birth Date

</label>

<div className="relative mt-2">

<Calendar className="absolute left-4 top-3.5 h-5 w-5 text-slate-400"/>

<Input

type="date"
name="dob"
value={form.dob}
onChange={handleChange}

className="pl-12 h-12 rounded-xl"

/>

</div>

</div>

{/* Time */}

<div>

<label className="text-sm font-medium text-slate-700">

Birth Time

</label>

<div className="relative mt-2">

<Clock className="absolute left-4 top-3.5 h-5 w-5 text-slate-400"/>

<Input

type="time"
name="time"
value={form.time}
onChange={handleChange}

className="pl-12 h-12 rounded-xl"

/>

</div>

</div>

{/* Gender */}

<div>

<label className="text-sm font-medium text-slate-700">

Gender

</label>

<select

name="gender"

value={form.gender}

onChange={handleChange}

className="

w-full
mt-2
h-12
rounded-xl
border
border-slate-300
px-4
bg-white
outline-none
focus:border-sky-500

"

>

<option value="">Select</option>

<option>Male</option>

<option>Female</option>

<option>Other</option>

</select>

</div>

{/* Birth Place */}

<div className="md:col-span-2">

<label className="text-sm font-medium text-slate-700">

Birth Place

</label>

<div className="relative mt-2">

<MapPin className="absolute left-4 top-3.5 h-5 w-5 text-slate-400"/>

<Input

name="birthPlace"

value={form.birthPlace}

onChange={handleChange}

placeholder="City, State"

className="pl-12 h-12 rounded-xl"

/>

</div>

</div>

</div>

<Button

className="

w-full
mt-10
h-12
rounded-xl
bg-sky-600
hover:bg-sky-700

"

>

<Sparkles className="mr-2 h-4 w-4"/>

Generate Birth Chart

</Button>

</div>
{/* RIGHT */}

<div className="space-y-6">

  {/* Astrology Preview */}

  <div className="bg-gradient-to-br from-sky-600 to-cyan-600 rounded-3xl p-8 text-white relative overflow-hidden">

    <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10" />

    <div className="absolute -left-12 bottom-0 w-36 h-36 rounded-full bg-white/10" />

    <div className="relative z-10">

      <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">

        <Stars className="h-8 w-8" />

      </div>

      <h2 className="text-3xl font-bold mt-6">

        Personalized Kundli

      </h2>

      <p className="text-sky-100 mt-4 leading-7">

        Generate an accurate Vedic birth chart based on
        your birth details and discover deep insights
        about your personality, career, relationships,
        health and life journey.

      </p>

      <Button
        variant="secondary"
        className="mt-8 rounded-xl"
      >

        View Sample

      </Button>

    </div>

  </div>

  {/* Features */}

  <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7">

    <h2 className="text-2xl font-bold text-slate-900">

      What You'll Get

    </h2>

    <p className="text-slate-500 mt-2">

      Your complete astrology report includes.

    </p>

    <div className="grid grid-cols-2 gap-4 mt-8">

      {[
        {
          icon: Sun,
          title: "Sun Sign"
        },

        {
          icon: Moon,
          title: "Moon Sign"
        },

        {
          icon: Stars,
          title: "Planetary Positions"
        },

        {
          icon: Heart,
          title: "Marriage"
        },

        {
          icon: Briefcase,
          title: "Career"
        },

        {
          icon: Activity,
          title: "Health"
        },

        {
          icon: Sparkles,
          title: "Nakshatra"
        },

        {
          icon: MapPin,
          title: "Birth Chart"
        }

      ].map((item,index)=>{

        const Icon=item.icon;

        return(

          <div

          key={index}

          className="

          flex
          items-center
          gap-4

          p-4

          rounded-2xl

          border

          border-slate-200

          hover:border-sky-300

          hover:bg-sky-50

          transition

          "

          >

            <div

            className="

            w-11

            h-11

            rounded-xl

            bg-sky-100

            flex

            items-center

            justify-center

            "

            >

              <Icon

              className="

              h-5

              w-5

              text-sky-600

              "

              />

            </div>

            <div>

              <p

              className="

              font-semibold

              text-slate-800

              "

              >

                {item.title}

              </p>

            </div>

          </div>

        )

      })}

    </div>

  </div>

</div>

</div>

{/* Benefits */}

<div className="mt-16">

  <h2 className="text-3xl font-bold text-slate-900 text-center">

    Why Generate Your Birth Chart?

  </h2>

  <p className="text-slate-500 text-center mt-3">

    Discover powerful astrological insights to guide
    your life decisions.

  </p>

  <div className="grid md:grid-cols-3 gap-6 mt-10">

    {[
      {
        title:"Personality Analysis",
        desc:"Understand your strengths, weaknesses and hidden potential."
      },

      {
        title:"Career Guidance",
        desc:"Discover career opportunities based on planetary positions."
      },

      {
        title:"Relationship Compatibility",
        desc:"Gain deeper insights into marriage and relationships."
      }

    ].map((item,index)=>(

      <div

      key={index}

      className="

      bg-white

      rounded-2xl

      border

      border-slate-200

      p-7

      hover:shadow-lg

      transition

      "

      >

        <div

        className="

        w-14

        h-14

        rounded-2xl

        bg-sky-100

        flex

        items-center

        justify-center

        "

        >

          <Sparkles className="text-sky-600"/>

        </div>

        <h3

        className="

        mt-6

        text-xl

        font-semibold

        text-slate-900

        "

        >

          {item.title}

        </h3>

        <p

        className="

        mt-3

        text-slate-500

        leading-7

        "

        >

          {item.desc}

        </p>

      </div>

    ))}

  </div>

</div>
{/* FAQ */}

<div className="mt-20">

<h2
className="
text-3xl
font-bold
text-slate-900
text-center
"
>

Frequently Asked Questions

</h2>

<p
className="
text-slate-500
text-center
mt-3
"
>

Everything you need to know before generating your birth chart.

</p>

<div className="max-w-4xl mx-auto mt-10 space-y-5">

{[

{
q:"What is a Birth Chart?",
a:"A Birth Chart or Kundli is a detailed astrological map prepared using your birth date, time and birthplace."
},

{
q:"Why is birth time important?",
a:"Accurate birth time helps determine the Ascendant, planetary houses and planetary positions precisely."
},

{
q:"Can I generate multiple birth charts?",
a:"Yes. You can generate unlimited birth charts using different birth details."
},

{
q:"Is my personal information secure?",
a:"Absolutely. Your birth details remain private and are securely processed."

}

].map((item,index)=>(

<div

key={index}

className="

bg-white

rounded-2xl

border

border-slate-200

p-6

shadow-sm

hover:shadow-md

transition

"

>

<h3

className="

font-semibold

text-slate-900

text-lg

"

>

{item.q}

</h3>

<p

className="

mt-3

text-slate-500

leading-7

"

>

{item.a}

</p>

</div>

))}

</div>

</div>

{/* CTA */}

<div
className="
mt-20
rounded-[30px]
bg-gradient-to-r
from-sky-600
to-cyan-600
overflow-hidden
relative
"
>

<div className="absolute right-0 top-0 w-60 h-60 rounded-full bg-white/10"/>

<div className="absolute left-0 bottom-0 w-40 h-40 rounded-full bg-white/10"/>

<div className="relative z-10 py-16 px-10 text-center">

<div
className="
w-20
h-20
mx-auto
rounded-full
bg-white/20
flex
items-center
justify-center
"
>

<Stars className="h-10 w-10 text-white"/>

</div>

<h2
className="
text-4xl
font-bold
text-white
mt-8
"
>

Ready To Discover Your Destiny?

</h2>

<p
className="
text-sky-100
text-lg
mt-5
max-w-3xl
mx-auto
leading-8
"
>

Unlock personalized astrology insights based on your
birth details and understand your personality,
career, relationships, health and future with a
professionally generated Vedic Kundli.

</p>

<Button

size="lg"

className="

mt-10

bg-white

text-sky-600

hover:bg-slate-100

rounded-xl

px-8

"

>

<Sparkles className="mr-2 h-5 w-5"/>

Generate Birth Chart

</Button>

</div>

</div>

</div>

</div>
</div>

</>

);

};

export default BirthChart;