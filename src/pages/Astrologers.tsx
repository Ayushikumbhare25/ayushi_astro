
import { useMemo, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import AstrologerCard from "@/components/AstrologerCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Sparkles, Bell, Moon, Star, UserCircle2, Link } from "lucide-react";
import { getAstrologers } from "@/api/auth";
import { initializeSignalR, onAstrologerStatusChanged } from "@/api/signalr";
import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

type Filter = "all" | "online";

const Astrologers = () => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [astrologers, setAstrologers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  /* FETCH */
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAstrologers();
        setAstrologers(data);
        await initializeSignalR();
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  /* REAL TIME */
  useEffect(() => {
    let unsubscribe: (() => void) | null = null;
    const setup = async () => {
      unsubscribe = await onAstrologerStatusChanged((data: any) => {
        setAstrologers((prev) =>
          prev.map((a) =>
            a.id === data.astrologerId
              ? { ...a, status: data.status }
              : a
          )
        );
      });
    };
    setup();
    return () => {
      unsubscribe?.();
    };
  }, []);

  /* FILTER */
  const filtered = useMemo(() => {
    let list = astrologers;
    if (filter === "online") {
      list = list.filter((a) => a.status === "Online");
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((a) =>
        (a.displayName || "").toLowerCase().includes(q)
      );
    }
    return list;
  }, [query, filter, astrologers]);

  const onlineCount = astrologers.filter((a) => a.status === "Online").length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-0 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* HERO */}
          {/* <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/5 via-primary/[0.02] to-background border border-primary/10 p-8 sm:p-12 mb-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5 ring-1 ring-primary/20">
                  <Sparkles className="h-4 w-4" />
                  {onlineCount} Astrologers Online
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-foreground leading-tight tracking-tight">
                  Discover Your<br />
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Cosmic Journey
                  </span>
                </h1>
                <p className="mt-5 text-muted-foreground text-base sm:text-lg max-w-lg leading-relaxed">
                  Get personalized horoscope, birth chart insights, and connect with verified experts.
                </p>
                <div className="mt-8 flex items-center gap-4 justify-center lg:justify-start">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-background flex items-center justify-center">
                        <UserCircle2 className="h-5 w-5 text-primary/60" />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold text-foreground">2,500+</span>
                    <span className="text-muted-foreground ml-1">happy seekers</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="p-3 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300">
                  <Bell className="h-5 w-5 text-muted-foreground" />
                </button>
                <button className="p-3 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300">
                  <Moon className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
            </div>
          </div> */}
         {/* HERO */}
{/* HERO */}
{/* <div
className="
relative
overflow-hidden
rounded-[40px]
h-[620px]
mb-12
shadow-2xl
"
>


<img
src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000"
className="
absolute
w-full
h-full
object-cover
"
/>



<div
className="
absolute
inset-0
bg-gradient-to-r
from-black/70
via-purple-950/40
to-black/60
"
/>

<div
className="
absolute
left-[10%]
top-[10%]
w-[500px]
h-[500px]
bg-purple-500/20
blur-[150px]
rounded-full
"
/>

<div
className="
absolute
right-[5%]
bottom-[10%]
w-[350px]
h-[350px]
bg-blue-500/20
blur-[120px]
rounded-full
"
/>




<div
className="
relative
z-10
h-full
flex
items-center
justify-center
text-center
flex-col
text-white
px-10
"
>

<div
className="
inline-flex
items-center
gap-2
px-5
py-2
rounded-full
bg-white/10
backdrop-blur-md
mb-8
"
>

<Sparkles className="h-4 w-4"/>

{onlineCount} Astrologers Online

</div>


<motion.h1
initial={{opacity:0,y:40}}
animate={{opacity:1,y:0}}
transition={{duration:.8}}
className="
text-6xl
font-bold
leading-tight
"
>

Discover Your

<br/>

<span
className="
bg-gradient-to-r
from-purple-300
to-blue-300
bg-clip-text
text-transparent
"
>

Cosmic Journey

</span>

</motion.h1>


<motion.p
initial={{opacity:0,y:50}}
animate={{opacity:1,y:0}}
transition={{delay:.3}}
className="
mt-8
text-lg
text-gray-300
max-w-2xl
leading-8
"
>

Get personalized horoscope,
birth chart insights and connect
with verified astrologers.

</motion.p>



<div
className="
flex
gap-5
mt-10
"
>

<Button
className="
h-12
px-8
rounded-full
bg-gradient-to-r
from-purple-600
to-indigo-600
"
>

Start Journey

</Button>


<Button
variant="secondary"
className="
h-12
px-8
rounded-full
bg-white
text-black
hover:bg-gray-100
"
>

Explore Experts

</Button>

</div>


<div
className="
flex
items-center
gap-10
mt-10
text-sm
text-gray-300
"
>

<div>

⭐ 2500+ Happy Users

</div>

<div>

🌙 Personalized Guidance

</div>

<div>

✨ AI Powered

</div>

</div>

</div>

</div> */}
<div
className="
relative
overflow-hidden
w-screen
min-h-[650px]
left-1/2
right-1/2
-ml-[50vw]
-mr-[50vw]
mb-12
"
>

{/* Background Image */}

<img
src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2000"
className="
absolute
inset-0
w-full
h-full
object-cover
object-center
scale-125
"
/>




<div
className="
absolute
inset-0
bg-[#EAF6FB]/85
"
/>



<div
className="
absolute
left-[10%]
top-[10%]
w-[500px]
h-[500px]
bg-cyan-200/40
blur-[150px]
rounded-full
"
/>

<div
className="
absolute
right-[5%]
bottom-[10%]
w-[350px]
h-[350px]
bg-blue-200/40
blur-[150px]
rounded-full
"
/>


{/* CONTENT */}

<div
className="
relative
z-10
min-h-[650px]
flex
items-center
justify-center
text-center
flex-col
px-10
"
>

<div
className="
inline-flex
items-center
gap-2
px-5
py-2
rounded-full
bg-white
shadow-sm
text-[#0F8BB8]
mb-8
"
>

<Sparkles className="h-4 w-4"/>

{onlineCount} Astrologers Online

</div>


<motion.h1
initial={{opacity:0,y:40}}
animate={{opacity:1,y:0}}
transition={{duration:.8}}
className="
text-[70px]
font-bold
leading-tight
text-[#062A47]
"
>

Discover Your

<br/>

<span className="text-[#0F8BB8]">

Cosmic Journey

</span>

</motion.h1>


<motion.p
initial={{opacity:0,y:50}}
animate={{opacity:1,y:0}}
transition={{delay:.3}}
className="
mt-8
text-lg
text-[#6C879A]
max-w-2xl
leading-9
"
>

Get personalized horoscope,
birth chart insights and connect
with verified astrologers.

</motion.p>


<div
className="
flex
gap-5
mt-10
"
>

<Button
className="
h-12
px-8
rounded-xl
bg-[#0F8BB8]
hover:bg-[#0C79A0]
"
>

Start Journey

</Button>


<Button
className="
h-12
px-8
rounded-xl
bg-white
text-black
hover:bg-gray-100
"
>

Explore Experts

</Button>

</div>

</div>

</div>
{/* Change frommmmm here */}

{/* HERO */}



{/* This is different card with light theme */}
{/* <div
className="
w-screen
bg-[#DFF1F7]
min-h-[600px]
relative
left-1/2
right-1/2
-ml-[50vw]
-mr-[50vw]
flex
items-center
"
>

<div
className="
max-w-7xl
mx-auto
w-full
px-8
lg:px-20
grid
lg:grid-cols-2
items-center
gap-16
"
>



<motion.div
initial={{opacity:0,x:-40}}
animate={{opacity:1,x:0}}
transition={{duration:.8}}
className="flex justify-center"
>

<img
src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000"
className="
w-[420px]
h-[420px]
object-cover
rounded-full
"
/>

</motion.div>




<div>

<motion.h1
initial={{opacity:0,y:30}}
animate={{opacity:1,y:0}}
transition={{duration:.8}}
className="
text-[68px]
leading-[1.1]
font-bold
text-[#062A47]
"
style={{
fontFamily:"Playfair Display, serif"
}}
>

Astrosky: AI Astrology Chat

</motion.h1>


<motion.p
initial={{opacity:0,y:30}}
animate={{opacity:1,y:0}}
transition={{delay:.3}}
className="
mt-8
text-[20px]
leading-[45px]
text-[#6C879A]
max-w-2xl
"
>

Instantly chat with our advanced AI astrologer
for personalized birth chart analysis, daily
horoscopes, compatibility insights and
spiritual guidance.

</motion.p>


<Button
className="
mt-10
h-14
px-10
bg-[#0F8BB8]
hover:bg-[#0C769C]
rounded-xl
text-white
font-semibold
"
>

Start Your Free Astrology Chat →

</Button>

</div>

</div>

</div> */}
{/* INFO CARDS */}

          {/* INFO CARDS */}
          {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-50/50 to-orange-50/30 dark:from-amber-950/20 dark:to-orange-950/10 border border-amber-200/50 dark:border-amber-800/30 p-6 hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                    <Star className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">Daily Focus</h3>
                    <p className="text-sm text-muted-foreground">Your cosmic energy</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  Open horoscope to see today's guidance and energy summary.
                </p>
                <Button variant="outline" size="sm" className="rounded-xl border-amber-200/60 hover:bg-amber-50 dark:hover:bg-amber-950/20 text-amber-700 dark:text-amber-400">
                  Read Horoscope
                </Button>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-50/50 to-purple-50/30 dark:from-violet-950/20 dark:to-purple-950/10 border border-violet-200/50 dark:border-violet-800/30 p-6 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-200/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400">
                    <Moon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">Birth Chart</h3>
                    <p className="text-sm text-muted-foreground">Your cosmic blueprint</p>
                  </div>
                </div>
                <div className="flex gap-2 mb-5">
                  {["Su", "Mo", "Me", "Ve", "Ma", "Ju"].map((item) => (
                    <span
                      key={item}
                      className="w-8 h-8 rounded-lg bg-violet-100/60 dark:bg-violet-900/20 flex items-center justify-center text-xs font-semibold text-violet-700 dark:text-violet-400 ring-1 ring-violet-200/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="rounded-xl border-violet-200/60 hover:bg-violet-50 dark:hover:bg-violet-950/20 text-violet-700 dark:text-violet-400">
                  Open Birth Chart
                </Button>
              </div>
            </div>
          </div> */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">

{/* Daily Focus */}

{/* <div
className="
relative
overflow-hidden
rounded-[30px]
bg-[#130b2e]
border
border-purple-500/20
p-8
text-white
hover:scale-[1.02]
transition
duration-300
shadow-[0_10px_40px_rgba(124,58,237,.25)]
"
>


<div
className="
absolute
top-0
right-0
w-[250px]
h-[250px]
bg-purple-500/20
rounded-full
blur-[100px]
"
></div>

<div className="relative z-10">

<div className="flex items-center gap-4">

<div
className="
w-14
h-14
rounded-2xl
bg-purple-500/20
backdrop-blur-md
flex
items-center
justify-center
"
>

<Star className="h-7 w-7 text-purple-300"/>

</div>

<div>

<h3 className="text-2xl font-bold">

Daily Focus

</h3>

<p className="text-gray-400">

Your cosmic energy

</p>

</div>

</div>


<p
className="
mt-6
text-gray-300
leading-8
"
>

Open your horoscope and discover today’s
cosmic guidance and energy flow.

</p>


<button
className="
mt-8
px-6
h-11
rounded-full
bg-gradient-to-r
from-purple-600
to-indigo-600
"
>

Read Horoscope

</button>

</div>

</div>






<div
className="
relative
overflow-hidden
rounded-[30px]
bg-[#130b2e]
border
border-indigo-500/20
p-8
text-white
hover:scale-[1.02]
transition
duration-300
shadow-[0_10px_40px_rgba(99,102,241,.25)]
"
>

<div
className="
absolute
bottom-0
left-0
w-[250px]
h-[250px]
bg-blue-500/20
rounded-full
blur-[100px]
"
></div>


<div className="relative z-10">

<div className="flex items-center gap-4">

<div
className="
w-14
h-14
rounded-2xl
bg-indigo-500/20
backdrop-blur-md
flex
items-center
justify-center
"
>

<Moon className="h-7 w-7 text-indigo-300"/>

</div>

<div>

<h3 className="text-2xl font-bold">

Birth Chart

</h3>

<p className="text-gray-400">

Your cosmic blueprint

</p>

</div>

</div>


<div className="flex gap-3 mt-8">

{["Su","Mo","Me","Ve","Ma","Ju"].map((item)=>(
<div
key={item}
className="
w-10
h-10
rounded-full
bg-white/10
backdrop-blur-md
border
border-white/10
flex
items-center
justify-center
text-sm
font-semibold
"
>

{item}

</div>
))}

</div>


<button
className="
mt-8
px-6
h-11
rounded-full
bg-white
text-black
font-medium
hover:bg-gray-200
transition
"
>

Open Birth Chart

</button>

</div>

</div> */}
{/* Daily Focus */}

<div
className="
relative
overflow-hidden
rounded-[30px]
bg-[#F7FCFE]
border
border-[#DDEDF5]
p-8
text-[#062A47]
hover:scale-[1.02]
transition
duration-300
shadow-[0_10px_40px_rgba(15,139,184,.12)]
"
>

<div
className="
absolute
top-0
right-0
w-[250px]
h-[250px]
bg-cyan-100/70
rounded-full
blur-[100px]
"
></div>

<div className="relative z-10">

<div className="flex items-center gap-4">

<div
className="
w-14
h-14
rounded-2xl
bg-[#DDF3FA]
backdrop-blur-md
flex
items-center
justify-center
"
>

<Star className="h-7 w-7 text-[#0F8BB8]"/>

</div>

<div>

<h3 className="text-2xl font-bold">

Daily Focus

</h3>

<p className="text-[#6C879A]">

Your cosmic energy

</p>

</div>

</div>


<p
className="
mt-6
text-[#6C879A]
leading-8
"
>

Open your horoscope and discover today’s
cosmic guidance and energy flow.

</p>


<button
onClick={() => navigate("/horoscope")}
className="
mt-8
px-6
h-11
rounded-full
bg-[#0F8BB8]
text-white
hover:bg-[#0C79A0]
transition
"
>

Read Horoscope

</button>

</div>

</div>




{/* Birth Chart */}

<div
className="
relative
overflow-hidden
rounded-[30px]
bg-[#F7FCFE]
border
border-[#DDEDF5]
p-8
text-[#062A47]
hover:scale-[1.02]
transition
duration-300
shadow-[0_10px_40px_rgba(15,139,184,.12)]
"
>

<div
className="
absolute
bottom-0
left-0
w-[250px]
h-[250px]
bg-cyan-100/70
rounded-full
blur-[100px]
"
></div>


<div className="relative z-10">

<div className="flex items-center gap-4">

<div
className="
w-14
h-14
rounded-2xl
bg-[#DDF3FA]
backdrop-blur-md
flex
items-center
justify-center
"
>

<Moon className="h-7 w-7 text-[#0F8BB8]"/>

</div>

<div>

<h3 className="text-2xl font-bold">

Birth Chart

</h3>

<p className="text-[#6C879A]">

Your cosmic blueprint

</p>

</div>

</div>


<div className="flex gap-3 mt-8">

{["Su","Mo","Me","Ve","Ma","Ju"].map((item)=>(
<div
key={item}
className="
w-10
h-10
rounded-full
bg-[#DDF3FA]
border
border-[#CDEAF5]
flex
items-center
justify-center
text-sm
font-semibold
text-[#0F8BB8]
"
>

{item}

</div>
))}

</div>

<button
  onClick={() => navigate("/birthChart")}
  className="
  mt-8
  px-6
  h-11
  rounded-full
  bg-[#0F8BB8]
  text-white
  font-medium
  hover:bg-[#0C79A0]
  transition
  "
>
  Open Birth Chart
</button>

</div>

</div>

</div>

          {/* SEARCH */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
              <Input
                placeholder="Search by name, expertise or language..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-11 h-12 rounded-2xl border-border/60 bg-card/50 backdrop-blur-sm shadow-sm focus-visible:ring-primary/30 focus-visible:ring-2 text-base transition-all"
              />
            </div>
            <div className="flex gap-2 shrink-0">
              {(["all", "online"] as Filter[]).map((f) => (
                <Button
                  key={f}
                  size="sm"
                  variant={filter === f ? "default" : "outline"}
                  onClick={() => setFilter(f)}
                  className={`capitalize rounded-xl px-5 h-11 font-medium transition-all duration-200 ${
                    filter === f
                      ? "shadow-md shadow-primary/20"
                      : "hover:bg-primary/5 hover:border-primary/30"
                  }`}
                >
                  {f}
                </Button>
              ))}
            </div>
          </div>

          {/* TOP PSYCHICS HEADER */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <Sparkles className="h-4 w-4" />
              </div>
              <h2 className="text-xl font-bold font-heading text-foreground">
                Top Psychics
              </h2>
            </div>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 hover:bg-primary/5 rounded-xl">
              View all
            </Button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
                <p className="text-muted-foreground text-sm">Loading astrologers...</p>
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                <Search className="h-7 w-7 text-muted-foreground/50" />
              </div>
              <p className="text-muted-foreground text-lg">No astrologers found</p>
              <p className="text-muted-foreground/60 text-sm mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((a) => (
                <AstrologerCard key={a.id} astrologer={a} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Astrologers;
