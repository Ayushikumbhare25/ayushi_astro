import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, Globe } from "lucide-react";

const ProfessionalInfo = () => {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    displayName: "",
    bio: "",
    experience: "",
    languages: [] as string[]
  });

  const languages = [
    "English",
    "Hindi",
    "Spanish",
    "French",
    "Marathi",
    "German"
  ];

  const toggleLanguage = (language: string) => {

    setForm({
      ...form,
      languages: form.languages.includes(language)
      ? form.languages.filter((l) => l !== language)
      : [...form.languages, language]
    });

  };

  const handleContinue = () => {

    const existingData = JSON.parse(
      localStorage.getItem("psychicOnboarding") || "{}"
    );

    localStorage.setItem(
      "psychicOnboarding",
      JSON.stringify({
        ...existingData,
        ...form
      })
    );

    navigate("/skills-selection");

  };

  return (

    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-6xl mx-auto">

        {/* Header */}

        <div className="mb-8">

          <p className="text-purple-600 font-medium">
            STEP 1 / 5
          </p>

          <h1 className="text-5xl font-bold mt-2">
            Professional Information
          </h1>

          <p className="text-gray-500 mt-3">
            Create your public psychic profile
          </p>

        </div>


        {/* Main Card */}

        <div className="bg-white rounded-[35px] shadow-lg p-8">

          <div className="grid grid-cols-2 gap-8">

            {/* Left */}

            <div>

              <label className="font-medium">
                Display Name
              </label>

              <div className="relative mt-2">

                <Briefcase
                  size={18}
                  className="absolute left-4 top-3.5 text-gray-400"
                />

                <input
                  value={form.displayName}
                  onChange={(e)=>
                  setForm({
                    ...form,
                    displayName:e.target.value
                  })
                  }
                  placeholder="Enter your Name"
                  className="w-full h-11 pl-11 px-4 rounded-xl border"
                />

              </div>


              <label className="font-medium mt-6 block">
                Experience
              </label>

              <input
                value={form.experience}
                onChange={(e)=>
                setForm({
                  ...form,
                  experience:e.target.value
                })
                }
                placeholder="7 years"
                className="w-full h-11 mt-2 px-4 rounded-xl border"
              />

            </div>


            {/* Right */}

            <div>

              <label className="font-medium">
                Bio
              </label>

              <textarea
                value={form.bio}
                onChange={(e)=>
                setForm({
                  ...form,
                  bio:e.target.value
                })
                }
                placeholder="Write about your expertise..."
                className="w-full h-32 mt-2 p-4 rounded-xl border resize-none"
              />

            </div>

          </div>


          {/* Languages */}

          <div className="mt-10">

            <div className="flex items-center gap-2 mb-4">

              <Globe
                size={18}
                className="text-purple-600"
              />

              <h3 className="font-semibold text-lg">
                Languages
              </h3>

            </div>

            <div className="flex flex-wrap gap-3">

              {languages.map((language)=>(

                <button
                  key={language}
                  type="button"
                  onClick={()=>
                  toggleLanguage(language)
                  }
                  className={`
                  px-5
                  h-10
                  rounded-full
                  transition

                  ${
                    form.languages.includes(language)
                    ?
                    "bg-purple-600 text-white"
                    :
                    "bg-gray-100 hover:bg-purple-100"
                  }
                  `}
                >

                  {language}

                </button>

              ))}

            </div>

          </div>


          {/* Continue */}

          <button
            onClick={handleContinue}
            className="w-full h-11 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium mt-10"
          >
            Continue
          </button>

        </div>

      </div>

    </div>

  );

};

export default ProfessionalInfo;