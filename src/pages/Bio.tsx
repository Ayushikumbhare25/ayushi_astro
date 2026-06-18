import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PenSquare } from "lucide-react";

const Bio = () => {
  const navigate = useNavigate();

  const [bio, setBio] = useState("");

  const handleContinue = () => {

    const existingData = JSON.parse(
      localStorage.getItem("onboarding") || "{}"
    );

    localStorage.setItem(
      "onboarding",
      JSON.stringify({
        ...existingData,
        bio
      })
    );

    navigate("/profile-photo");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-8">

      <div className="w-full max-w-3xl">

        {/* Heading */}

        <div className="text-center mb-10">

          <p className="text-purple-600 font-semibold">
            STEP 3/5
          </p>

          <h1 className="text-5xl font-bold mt-3">
            Write Bio
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Tell people about yourself
          </p>

        </div>

        {/* Card */}

        <div className="bg-white rounded-[30px] shadow-xl p-8">

          <label className="font-medium block mb-3">
            Bio
          </label>

          <div className="relative">

            <PenSquare
              size={18}
              className="absolute top-4 left-4 text-gray-400"
            />

            <textarea
              value={bio}
              onChange={(e)=>
                setBio(e.target.value)
              }
              placeholder="I am a spiritually curious person interested in astrology, self-growth and cosmic guidance..."
              className="
              w-full
              h-32
              pl-12
              pr-4
              py-3
              rounded-xl
              border
              border-gray-300
              outline-none
              resize-none
              focus:ring-2
              focus:ring-purple-500
              "
            />

          </div>

          <p className="text-sm text-gray-500 mt-4">
            Write a short introduction about yourself.
          </p>

        </div>

        {/* Continue */}

        <button
          onClick={handleContinue}
          className="
          w-full
          h-11
          mt-8
          rounded-xl
          bg-gradient-to-r
          from-purple-600
          to-purple-500
          text-white
          font-semibold
          "
        >
          Continue
        </button>

      </div>

    </div>
  );
};

export default Bio;