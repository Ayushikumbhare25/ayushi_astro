import {
  ArrowLeft,
  Star,
  Languages,
  Wallet,
  MessageCircle,
  Phone,
  Video,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import API from "@/api/axios";
import { getAstrologerById } from "@/api/auth";

const token = localStorage.getItem("token");

const PsychicDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const [astrologer, setAstrologer] = useState<any>(location.state);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (astrologer || !id) return;

    const fetchAstrologer = async () => {
      setLoading(true);
      try {
        const data = await getAstrologerById(id);
        setAstrologer(data);
      } catch (err) {
        console.error("Failed to load astrologer details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAstrologer();
  }, [astrologer, id]);

  if (loading && !astrologer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="rounded-3xl border border-[#E3EDF2] bg-[#0A0717] p-8 shadow-sm text-white">
          Loading psychic details...
        </div>
      </div>
    );
  }

  if (!astrologer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        No details found
      </div>
    );
  }

  const isOnline = astrologer.status === "Online";

  const startChat = async () => {
    try {
      const res = await API.post(
        "/chat",
        { PreferredAstrologerId: astrologer.id },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      navigate(`/chat/${res.data.id}`);
    } catch (err) {
      console.error("Chat create error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#090314] relative overflow-hidden px-8 py-10">
      {/* background glow */}

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-500/20 blur-[140px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Back */}

        <button
          onClick={() => navigate(-1)}
          className="
mb-8
text-white
hover:text-purple-400
transition
"
        >
          <ArrowLeft />
        </button>

        <div className="grid grid-cols-[350px_1fr] gap-8">
          {/* LEFT */}

          <div
            className="
bg-[#130b2e]
rounded-[35px]
border
border-purple-500/20
overflow-hidden
shadow-[0_20px_50px_rgba(124,58,237,.25)]
h-fit
"
          >
            <div className="p-8 flex flex-col items-center">
              <div className="relative">
                <img
                  src={astrologer.profilePhoto || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                  alt={astrologer.displayName}
                  className="
w-32
h-32
rounded-full
border-[5px]
border-purple-500/20
object-cover
"
                />

                <div
                  className={`
absolute
bottom-2
right-2
w-4
h-4
rounded-full
border-2
border-[#130b2e]

${isOnline ? "bg-green-500" : "bg-gray-500"}
`}
                />
              </div>

              <h1
                className="
text-2xl
font-bold
text-white
mt-5
"
              >
                {astrologer.displayName}
              </h1>

              <p
                className="
text-gray-400
mt-2
"
              >
                {astrologer.status}
              </p>

              <div
                className="
flex
items-center
gap-2
mt-4
"
              >
                <Star
                  className="
h-4
w-4
fill-yellow-500
text-yellow-500
"
                />

                <span className="text-white">{astrologer.rating || 5}</span>
              </div>

              <Button
                className="
w-full
mt-6
h-11
rounded-full
bg-gradient-to-r
from-purple-600
to-indigo-600
"
                disabled={!isOnline}
                onClick={(e) => {
                  e.stopPropagation();
                  startChat();
                }}
              >
                <MessageCircle className="mr-2 h-4 w-4" />

                {isOnline ? "Start Chat" : "Offline"}
              </Button>
            </div>
          </div>

          {/* RIGHT */}

          <div className="space-y-6">
            {/* ABOUT */}

            <div
              className="
bg-[#130b2e]
rounded-[35px]
border
border-purple-500/20
p-8
"
            >
              <h2
                className="
text-2xl
font-bold
text-white
mb-5
"
              >
                About
              </h2>

              <p
                className="
text-gray-300
leading-8
"
              >
                {astrologer.bio || "No description available"}
              </p>
            </div>

            {/* STATS */}

            <div className="grid grid-cols-2 gap-6">
              <div
                className="
bg-[#130b2e]
rounded-[35px]
border
border-purple-500/20
p-6
"
              >
                <div className="flex gap-3">
                  <Wallet
                    className="
text-purple-400
"
                  />

                  <h2
                    className="
text-white
font-bold
"
                  >
                    Wallet
                  </h2>
                </div>

                <div className="space-y-3 mt-5 text-gray-300">
                  <p>Balance : ₹0</p>

                  <p>Minimum Recharge : ₹5</p>

                  <p className="text-orange-400">
                    Recharge to avoid interruption
                  </p>
                </div>
              </div>

              <div
                className="
bg-[#130b2e]
rounded-[35px]
border
border-purple-500/20
p-6
"
              >
                <h2
                  className="
text-white
font-bold
mb-5
"
                >
                  Stats
                </h2>

                <div className="space-y-3 text-gray-300">
                  <p>Experience : 7 years</p>

                  <p>Reviews : 120+</p>

                  <p>Success Rate : 95%</p>
                </div>
              </div>
            </div>

            {/* Pricing */}

            <div
              className="
bg-[#130b2e]
rounded-[35px]
border
border-purple-500/20
p-8
"
            >
              <h2
                className="
text-white
font-bold
text-xl
mb-6
"
              >
                Consultation Pricing
              </h2>

              <div className="grid grid-cols-3 gap-5">
                {[
                  {
                    icon: <MessageCircle />,
                    title: "Chat",
                    price: "₹5/min",
                  },

                  {
                    icon: <Phone />,
                    title: "Audio",
                    price: "₹15/min",
                  },

                  {
                    icon: <Video />,
                    title: "Video",
                    price: "₹25/min",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="
bg-purple-500/10
border
border-purple-500/20
rounded-2xl
p-5
text-center
hover:bg-purple-500/20
transition
"
                  >
                    <div className="text-purple-400 flex justify-center">
                      {item.icon}
                    </div>

                    <p className="text-white mt-3">{item.title}</p>

                    <p className="text-purple-300 mt-2">{item.price}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}

            <div
              className="
bg-[#130b2e]
rounded-[35px]
border
border-purple-500/20
p-8
"
            >
              <h2 className="text-white font-bold mb-5">Skills</h2>

              <div className="flex flex-wrap gap-3">
                {(astrologer.specializations || []).map((skill: string) => (
                  <div
                    key={skill}
                    className="
px-4
py-2
rounded-full
bg-purple-500/20
text-purple-300
"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}

            <div
              className="
bg-[#130b2e]
rounded-[35px]
border
border-purple-500/20
p-8
"
            >
              <h2 className="text-white font-bold mb-5">Languages</h2>

              <div className="flex flex-wrap gap-3">
                {(astrologer.languages || []).map((language: string) => (
                  <div
                    key={language}
                    className="
px-4
py-2
rounded-full
bg-white/10
text-gray-300
"
                  >
                    {language}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PsychicDetails;
