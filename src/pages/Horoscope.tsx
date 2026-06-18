import { useState } from "react";

import {

Sparkles,
Sun,
Moon,
Heart,
Briefcase,
Wallet,
Activity

} from "lucide-react";

import Navbar from "@/components/Navbar";

import { Button } from "@/components/ui/button";

const Horoscope=()=>{

const [period,setPeriod]=useState("Daily");

const [selectedSign,setSelectedSign]=useState("Aries");

const zodiac=[

"Aries",
"Taurus",
"Gemini",
"Cancer",

"Leo",
"Virgo",
"Libra",
"Scorpio",

"Sagittarius",
"Capricorn",
"Aquarius",
"Pisces"

];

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

<div className="text-center">

<div

className="

inline-flex

items-center

gap-2

bg-sky-100

text-sky-700

px-4

py-2

rounded-full

"

>

<Sparkles size={16}/>

Daily Horoscope

</div>

<h1

className="

text-5xl

font-bold

text-slate-900

mt-6

"

>

Explore Your Horoscope

</h1>

<p

className="

text-slate-500

text-lg

mt-5

max-w-3xl

mx-auto

leading-8

"

>

Discover personalized Daily, Weekly and Monthly
horoscopes for every zodiac sign with insights
about your love life, career, finances and health.

</p>

</div>

{/* Time Filter */}

<div className="flex justify-center mt-12">

<div

className="

bg-white

rounded-full

border

border-slate-200

p-2

flex

gap-2

"

>

{["Daily","Weekly","Monthly"].map((item)=>(

<button

key={item}

onClick={()=>setPeriod(item)}

className={`

px-8

h-11

rounded-full

font-medium

transition

${
period===item

?

"bg-sky-600 text-white"

:

"text-slate-600 hover:bg-slate-100"

}

`}

>

{item}

</button>

))}

</div>

</div>
{/* Horoscope Preview */}

<div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8 mt-16">

  {/* Left */}

  <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">

    <div className="flex justify-between items-center">

      <div>

        <p className="text-sky-600 font-medium">

          {period} Horoscope

        </p>

        <h2 className="text-3xl font-bold text-slate-900 mt-2">

          {selectedSign}

        </h2>

      </div>

      <div className="w-16 h-16 rounded-2xl bg-sky-100 flex items-center justify-center">

        <Sparkles className="text-sky-600 h-8 w-8"/>

      </div>

    </div>

    <div className="mt-8">

      <p className="text-slate-600 leading-8">

        Today is a wonderful day to embrace new opportunities.
        Stay focused on your goals and trust your intuition.
        Positive energy surrounds your relationships, career,
        and personal growth. Small efforts today can lead to
        remarkable success in the near future.

      </p>

    </div>

    <div className="mt-8 bg-sky-50 rounded-2xl p-6 border border-sky-100">

      <p className="text-slate-700 font-medium">

        ✨ Cosmic Tip

      </p>

      <p className="text-slate-600 mt-3 leading-7">

        Believe in yourself and don't hesitate to start
        something new today. The universe is supporting
        your journey.

      </p>

    </div>

  </div>

  {/* Right */}

  <div className="bg-gradient-to-br from-sky-600 to-cyan-600 rounded-3xl p-8 text-white relative overflow-hidden">

    <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10"/>

    <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white/10"/>

    <div className="relative">

      <h2 className="text-3xl font-bold">

        Horoscope

      </h2>

      <p className="mt-4 text-sky-100 leading-7">

        Your personalized astrology guidance for
        love, career, finance and health.

      </p>

      <Button

      variant="secondary"

      className="mt-8 rounded-xl"

      >

        Read Full Report

      </Button>

    </div>

  </div>

</div>

{/* Zodiac */}

<div className="mt-14">

<h2

className="

text-2xl

font-bold

text-slate-900

"

>

Choose Your Zodiac

</h2>

<p className="text-slate-500 mt-2">

Select your zodiac sign to view personalized horoscope.

</p>

<div

className="

grid

grid-cols-2

md:grid-cols-4

lg:grid-cols-6

gap-4

mt-8

"

>

{zodiac.map((sign)=>(

<button

key={sign}

onClick={()=>setSelectedSign(sign)}

className={`

h-16

rounded-2xl

border

font-semibold

transition

${

selectedSign===sign

?

"bg-sky-600 text-white border-sky-600"

:

"bg-white border-slate-200 hover:border-sky-300 hover:bg-sky-50"

}

`}

>

{sign}

</button>

))}

</div>

</div>

{/* Insights */}

<div className="mt-16">

<h2

className="

text-3xl

font-bold

text-slate-900

"

>

Today's Insights

</h2>

<p className="text-slate-500 mt-2">

Personalized predictions for your zodiac.

</p>

<div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

{[

{

icon:Heart,

title:"Love",

desc:"Positive emotions strengthen your relationships today."

},

{

icon:Briefcase,

title:"Career",

desc:"A great day to showcase your ideas and leadership."

},

{

icon:Wallet,

title:"Finance",

desc:"Avoid impulsive spending and focus on savings."

},

{

icon:Activity,

title:"Health",

desc:"Maintain a balanced routine and stay hydrated."

}

].map((item,index)=>{

const Icon=item.icon;

return(

<div

key={index}

className="

bg-white

rounded-3xl

border

border-slate-200

p-7

shadow-sm

hover:shadow-lg

hover:-translate-y-1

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

<Icon

className="

text-sky-600

h-7

w-7

"

/>

</div>

<h3

className="

mt-6

font-bold

text-xl

text-slate-900

"

>

{item.title}

</h3>

<p

className="

mt-4

text-slate-500

leading-7

"

>

{item.desc}

</p>

</div>

)

})}

</div>

</div>
{/* Lucky Details */}

<div className="mt-16">

  <h2 className="text-3xl font-bold text-slate-900">

    Lucky Details

  </h2>

  <p className="text-slate-500 mt-2">

    Your lucky elements for {selectedSign}

  </p>

  <div className="grid md:grid-cols-3 gap-6 mt-8">

    {[
      {
        title: "Lucky Number",
        value: "7"
      },

      {
        title: "Lucky Color",
        value: "Sky Blue"
      },

      {
        title: "Lucky Gemstone",
        value: "Blue Sapphire"
      }

    ].map((item,index)=>(

      <div

      key={index}

      className="

      bg-white

      border

      border-slate-200

      rounded-3xl

      p-7

      shadow-sm

      hover:shadow-md

      transition

      "

      >

        <p className="text-slate-500">

          {item.title}

        </p>

        <h3 className="text-3xl font-bold text-slate-900 mt-4">

          {item.value}

        </h3>

      </div>

    ))}

  </div>

</div>

{/* Explore All Signs */}

<div className="mt-20">

<h2 className="text-3xl font-bold text-slate-900 text-center">

Explore All Zodiac Signs

</h2>

<p className="text-slate-500 text-center mt-3">

Tap any zodiac sign to view its horoscope.

</p>

<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5 mt-10">

{zodiac.map((sign)=>(

<div

key={sign}

className="

bg-white

rounded-2xl

border

border-slate-200

p-6

text-center

cursor-pointer

hover:border-sky-500

hover:bg-sky-50

hover:-translate-y-1

transition

"

onClick={()=>setSelectedSign(sign)}

>

<div className="w-14 h-14 rounded-full bg-sky-100 flex items-center justify-center mx-auto">

<Sun className="text-sky-600"/>

</div>

<h3 className="font-semibold text-slate-900 mt-5">

{sign}

</h3>

</div>

))}

</div>

</div>

{/* CTA */}

<div

className="

mt-20

rounded-[32px]

bg-gradient-to-r

from-sky-600

to-cyan-600

overflow-hidden

relative

"

>

<div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10"/>

<div className="absolute -left-10 bottom-0 w-40 h-40 rounded-full bg-white/10"/>

<div className="relative py-16 px-10 text-center">

<div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto">

<Moon className="text-white h-10 w-10"/>

</div>

<h2 className="text-4xl font-bold text-white mt-8">

Let The Stars Guide You

</h2>

<p className="text-sky-100 mt-5 max-w-3xl mx-auto leading-8">

Explore your daily, weekly and monthly horoscope,
understand your strengths and prepare for the
opportunities the universe has planned for you.

</p>

<Button

className="

mt-10

bg-white

text-sky-600

hover:bg-slate-100

rounded-xl

px-8

"

>

<Sparkles className="mr-2 h-4 w-4"/>

Read Full Horoscope

</Button>

</div>

</div>

</div>

</div>
</div>

</>

);

};

export default Horoscope;