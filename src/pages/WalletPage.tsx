import { useState } from "react";

import {

Wallet,
ArrowDownLeft,
ArrowUpRight,
Sparkles,
CreditCard,
Gift,
TrendingUp

} from "lucide-react";

import AstrologerNavbar from "./AstrologerNavbar";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

const WalletPage=()=>{

const [amount,setAmount]=useState("");

const [promo,setPromo]=useState("");

return(

<>

<AstrologerNavbar/>

<div className="relative min-h-screen pt-20 pb-17 overflow-hidden">

{/* Background */}

<div

className="absolute inset-0 bg-cover bg-center"

style={{

backgroundImage:"url('/images/astrology-bg.jpg')"

}}

/>

<div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]"/>

<div className="absolute -top-20 -left-20 w-[350px] h-[350px] bg-sky-300/20 rounded-full blur-[120px]"/>

<div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-cyan-300/20 rounded-full blur-[120px]"/>

<div className="relative z-10 max-w-7xl mx-auto px-6">

{/* Hero */}

<div className="text-center">

<div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full">

<Sparkles size={16}/>

Wallet Center

</div>

<h1 className="text-5xl font-bold text-slate-900 mt-6">

Manage Your Wallet

</h1>

<p className="text-slate-500 text-lg mt-5 max-w-3xl mx-auto leading-8">

Track your balance, earnings, payments and transactions
all in one secure place.

</p>

</div>

<div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 mt-16">

{/* Wallet Card */}

<div

className="

rounded-[32px]

bg-gradient-to-r

from-sky-600

to-cyan-600

text-white

p-10

shadow-2xl

relative

overflow-hidden

"

>

<div className="absolute right-0 top-0 w-48 h-48 rounded-full bg-white/10"/>

<div className="absolute -left-10 bottom-0 w-40 h-40 rounded-full bg-white/10"/>

<div className="relative">

<div className="flex justify-between items-center">

<div>

<p className="text-sky-100">

Available Balance

</p>

<h2 className="text-5xl font-bold mt-3">

₹2,540

</h2>

</div>

<div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">

<Wallet className="h-8 w-8"/>

</div>

</div>

<div className="grid grid-cols-3 gap-5 mt-10">

<div>

<p className="text-sky-100 text-sm">

Income

</p>

<h3 className="text-2xl font-semibold mt-2">

₹4,250

</h3>

</div>

<div>

<p className="text-sky-100 text-sm">

Spent

</p>

<h3 className="text-2xl font-semibold mt-2">

₹1,710

</h3>

</div>

<div>

<p className="text-sky-100 text-sm">

Growth

</p>

<div className="flex items-center gap-2 mt-2">

<TrendingUp size={18}/>

<span className="text-xl font-semibold">

+12%

</span>

</div>

</div>

</div>

</div>

</div>

{/* Quick Actions */}

<div

className="

bg-white/90

backdrop-blur-md

rounded-[32px]

border

border-white

shadow-xl

p-8

"

>

<h2 className="text-2xl font-bold text-slate-900">

Quick Recharge

</h2>

<p className="text-slate-500 mt-2">

Add funds instantly.

</p>

<div className="mt-8 space-y-5">

<Input

placeholder="Enter Amount"

value={amount}

onChange={(e)=>setAmount(e.target.value)}

className="h-12 rounded-xl"

/>

<Input

placeholder="Promo Code"

value={promo}

onChange={(e)=>setPromo(e.target.value)}

className="h-12 rounded-xl"

/>

<Button

className="

w-full

h-12

rounded-xl

bg-gradient-to-r

from-sky-600

to-cyan-600

"

>

<CreditCard className="mr-2 h-4 w-4"/>

Add Money

</Button>

<Button

variant="outline"

className="

w-full

h-12

rounded-xl

"

>

<Gift className="mr-2 h-4 w-4"/>

Apply Promo

</Button>

</div>

</div>

</div>
{/* Analytics */}

<div className="mt-16">

  <div className="flex items-center justify-between">

    <div>

      <h2 className="text-3xl font-bold text-slate-900">

        Wallet Overview

      </h2>

      <p className="text-slate-500 mt-2">

        Track your wallet performance and earnings.

      </p>

    </div>

  </div>

  <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

    {[
      {
        title:"Total Balance",
        value:"₹2,540",
        icon:Wallet,
        color:"bg-sky-100 text-sky-600"
      },

      {
        title:"Total Earnings",
        value:"₹8,420",
        icon:TrendingUp,
        color:"bg-green-100 text-green-600"
      },

      {
        title:"Money Spent",
        value:"₹1,710",
        icon:ArrowUpRight,
        color:"bg-red-100 text-red-600"
      },

      {
        title:"Transactions",
        value:"128",
        icon:CreditCard,
        color:"bg-violet-100 text-violet-600"
      }

    ].map((item,index)=>{

      const Icon=item.icon;

      return(

        <div

        key={index}

        className="

        bg-white/90

        backdrop-blur-md

        rounded-3xl

        border

        border-white

        shadow-lg

        p-7

        hover:-translate-y-2

        hover:shadow-xl

        transition

        "

        >

          <div className="flex justify-between">

            <div>

              <p className="text-slate-500">

                {item.title}

              </p>

              <h2 className="text-3xl font-bold text-slate-900 mt-3">

                {item.value}

              </h2>

            </div>

            <div

            className={`

            w-14

            h-14

            rounded-2xl

            flex

            items-center

            justify-center

            ${item.color}

            `}

            >

              <Icon className="h-6 w-6"/>

            </div>

          </div>

        </div>

      )

    })}

  </div>

</div>

{/* Recent Transactions */}

<div className="mt-16">

<div className="flex justify-between items-center">

<div>

<h2 className="text-3xl font-bold text-slate-900">

Recent Transactions

</h2>

<p className="text-slate-500 mt-2">

Latest wallet activity.

</p>

</div>

<Button variant="outline">

View All

</Button>

</div>

<div

className="

bg-white/90

backdrop-blur-md

rounded-[32px]

border

border-white

shadow-xl

mt-8

overflow-hidden

"

>

{[

{

title:"Wallet Recharge",

amount:"+₹500",

time:"Today • 10:30 AM",

status:"Completed",

type:"credit"

},

{

title:"Chat Session",

amount:"-₹120",

time:"Yesterday • 8:10 PM",

status:"Paid",

type:"debit"

},

{

title:"Voice Call",

amount:"-₹80",

time:"Yesterday • 4:20 PM",

status:"Completed",

type:"debit"

},

{

title:"Referral Bonus",

amount:"+₹150",

time:"2 Days Ago",

status:"Received",

type:"credit"

}

].map((item,index)=>(

<div

key={index}

className="

flex

items-center

justify-between

px-8

py-6

border-b

last:border-b-0

border-slate-200

hover:bg-sky-50/60

transition

"

>

<div className="flex items-center gap-5">

<div

className={`

w-14

h-14

rounded-2xl

flex

items-center

justify-center

${

item.type==="credit"

?

"bg-green-100"

:

"bg-red-100"

}

`}

>

{

item.type==="credit"

?

<ArrowDownLeft className="text-green-600"/>

:

<ArrowUpRight className="text-red-600"/>

}

</div>

<div>

<h3 className="font-semibold text-slate-900">

{item.title}

</h3>

<p className="text-sm text-slate-500 mt-1">

{item.time}

</p>

</div>

</div>

<div className="text-right">

<h3

className={`

font-bold

text-lg

${

item.type==="credit"

?

"text-green-600"

:

"text-red-600"

}

`}

>

{item.amount}

</h3>

<span

className="

inline-block

mt-2

px-3

py-1

rounded-full

bg-sky-100

text-sky-700

text-xs

"

>

{item.status}

</span>

</div>

</div>

))}

</div>

</div>
{/* Rewards & Offers */}

<div className="mt-16">

  <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-8">

    {/* Rewards */}

    <div
      className="
      bg-gradient-to-br
      from-sky-600
      to-cyan-600
      rounded-[32px]
      p-8
      text-white
      relative
      overflow-hidden
      "
    >

      <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10" />

      <div className="relative">

        <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">

          <Gift className="h-8 w-8" />

        </div>

        <h2 className="text-3xl font-bold mt-8">

          Rewards

        </h2>

        <p className="mt-4 text-sky-100 leading-7">

          Invite friends and earn bonus wallet credits
          every time they complete their first recharge.

        </p>

        <div className="mt-8">

          <p className="text-sky-100 text-sm">

            Available Rewards

          </p>

          <h2 className="text-5xl font-bold mt-2">

            ₹250

          </h2>

        </div>

      </div>

    </div>

    {/* Payment Methods */}

    <div
      className="
      bg-white/90
      backdrop-blur-md
      rounded-[32px]
      border
      border-white
      shadow-xl
      p-8
      "
    >

      <h2 className="text-3xl font-bold text-slate-900">

        Payment Methods

      </h2>

      <p className="text-slate-500 mt-2">

        Secure payment options supported by Astrosky.

      </p>

      <div className="grid md:grid-cols-2 gap-5 mt-8">

        {[
          "Credit / Debit Card",
          "UPI",
          "Net Banking",
          "Wallet"
        ].map((item)=>(
          <div

            key={item}

            className="
            border
            border-slate-200
            rounded-2xl
            p-6
            hover:border-sky-400
            hover:bg-sky-50
            transition
            "

          >

            <CreditCard className="text-sky-600 h-7 w-7"/>

            <h3 className="font-semibold text-slate-900 mt-5">

              {item}

            </h3>

            <p className="text-sm text-slate-500 mt-2">

              Fast and secure payment.

            </p>

          </div>
        ))}

      </div>

    </div>

  </div>

</div>

{/* CTA */}

<div
className="
mt-20
rounded-[36px]
bg-gradient-to-r
from-sky-600
to-cyan-600
overflow-hidden
relative
"
>

<div className="absolute right-0 top-0 w-60 h-60 rounded-full bg-white/10"/>

<div className="absolute left-0 bottom-0 w-44 h-44 rounded-full bg-white/10"/>

<div className="relative py-16 px-10 text-center">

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

<Wallet className="text-white h-10 w-10"/>

</div>

<h2
className="
text-4xl
font-bold
text-white
mt-8
"
>

Recharge & Continue Your Journey

</h2>

<p
className="
text-sky-100
text-lg
leading-8
max-w-3xl
mx-auto
mt-5
"
>

Keep your wallet funded to enjoy uninterrupted
chat sessions, voice calls and premium astrology
consultations with verified astrologers.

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

<Wallet className="mr-2 h-4 w-4"/>

Recharge Wallet

</Button>

</div>

</div>

</div>

</div>



</>

);

};

export default WalletPage;