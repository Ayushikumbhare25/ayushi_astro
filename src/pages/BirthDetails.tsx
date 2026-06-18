import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar } from "lucide-react";

const BirthDetails = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    birthDate: "",
    zodiac: "",
  });

  const zodiacSigns = [
    "Aries ♈",
    "Taurus ♉",
    "Gemini ♊",
    "Cancer ♋",
    "Leo ♌",
    "Virgo ♍",
    "Libra ♎",
    "Scorpio ♏",
    "Sagittarius ♐",
    "Capricorn ♑",
    "Aquarius ♒",
    "Pisces ♓",
  ];

  const handleContinue = () => {
    const existingData = JSON.parse(
      localStorage.getItem("onboarding") || "{}"
    );

    localStorage.setItem(
      "onboarding",
      JSON.stringify({
        ...existingData,
        ...form,
      })
    );

    navigate("/bio");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-8">

      <div className="w-full max-w-3xl">

        {/* Heading */}

        <div className="text-center mb-10">

          <p className="text-purple-600 font-semibold">
            STEP 2/5
          </p>

          <h1 className="text-5xl font-bold mt-3">
            Birth Details
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            This powers your astrology insights
          </p>

        </div>

        {/* Card */}

        <div className="bg-white rounded-[30px] shadow-xl p-8">

          {/* Birth Date */}

          <div className="mb-8">

            <label className="font-medium block mb-2">
              Birth Date
            </label>

            <div className="relative">

              <input
                type="date"
                value={form.birthDate}
                onChange={(e)=>
                  setForm({
                    ...form,
                    birthDate:e.target.value
                  })
                }
                className="w-full h-11 px-4 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-purple-500"
              />

              <Calendar
                size={18}
                className="absolute right-4 top-3 text-gray-400"
              />

            </div>

          </div>

          {/* Zodiac */}

          <div>

            <label className="font-medium block mb-4">
              Zodiac Sign
            </label>

            <div className="grid grid-cols-4 gap-3">

              {zodiacSigns.map((sign)=>(

                <button
                  key={sign}
                  type="button"
                  onClick={()=>
                    setForm({
                      ...form,
                      zodiac:sign
                    })
                  }
                  className={`
                  h-10
                  rounded-full
                  text-sm
                  border
                  transition

                  ${
                    form.zodiac===sign
                    ? "bg-purple-600 text-white"
                    : "bg-gray-50 hover:bg-gray-100"
                  }
                  `}
                >
                  {sign}
                </button>

              ))}

            </div>

          </div>

          <p className="text-gray-500 text-sm mt-6">
            Selected zodiac drives your daily horoscope insights.
          </p>

        </div>

        {/* Continue */}

        <button
          onClick={handleContinue}
          className="w-full mt-8 bg-gradient-to-r from-purple-600 to-purple-500 text-white h-11 rounded-xl font-semibold"
        >
          Continue
        </button>

      </div>

    </div>
  );
};

export default BirthDetails;