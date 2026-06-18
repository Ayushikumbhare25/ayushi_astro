import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

const SkillsSelection = () => {

  const navigate = useNavigate();

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [search, setSearch] = useState("");

  const skills = [
    "Astrology",
    "Tarot",
    "Vedic Astrology",
    "Palmistry",
    "Numerology",
    "Spiritual Healing",
    "Dream Analysis",
    "Life Coaching",
    "Career Guidance",
    "Love Guidance",
    "Relationship Advice",
    "Face Reading",
    "Meditation"
  ];

  const filteredSkills = skills.filter(
    skill =>
      skill.toLowerCase()
      .includes(search.toLowerCase())
  );

  const toggleSkill = (skill:string) => {

    setSelectedSkills(
      selectedSkills.includes(skill)
      ?
      selectedSkills.filter(
        s => s !== skill
      )
      :
      [...selectedSkills, skill]
    );

  };

  const handleContinue=()=>{

    const existingData=JSON.parse(
      localStorage.getItem(
        "psychicOnboarding"
      ) || "{}"
    );

    localStorage.setItem(
      "psychicOnboarding",
      JSON.stringify({
        ...existingData,
        skills:selectedSkills
      })
    );

    navigate("/pricing-setup");

  };

  return (

    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <div className="mb-8">

          <p className="text-purple-600 font-medium">
            STEP 2 / 5
          </p>

          <h1 className="text-5xl font-bold mt-2">
            Skills Selection
          </h1>

          <p className="text-gray-500 mt-3">
            Select your expertise and services
          </p>

        </div>


        {/* Card */}

        <div className="bg-white rounded-[35px] shadow-lg p-8">

          {/* Search */}

          <div className="relative mb-8">

            <Search
              size={18}
              className="absolute left-4 top-3.5 text-gray-400"
            />

            <input
              value={search}
              onChange={(e)=>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search skills..."
              className="w-full h-11 pl-11 px-4 rounded-xl border"
            />

          </div>


          {/* Skills */}

          <div className="flex flex-wrap gap-4">

            {filteredSkills.map(
              (skill)=>(

              <button
                key={skill}
                type="button"
                onClick={()=>
                  toggleSkill(skill)
                }

                className={`
                px-6
                h-11
                rounded-full
                text-sm
                transition-all
                duration-300

                ${
                  selectedSkills.includes(skill)
                  ?
                  "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md"
                  :
                  "bg-gray-100 hover:bg-purple-100"
                }
                `}
              >

                {skill}

              </button>

            ))}

          </div>


          {/* Selected count */}

          <div className="mt-8 text-sm text-gray-500">

            Selected Skills:

            <span className="font-semibold ml-2 text-purple-600">

              {selectedSkills.length}

            </span>

          </div>


          {/* Continue */}

          <button
            onClick={handleContinue}
            className="w-full h-11 mt-10 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium"
          >
            Continue
          </button>

        </div>

      </div>

    </div>

  );

};

export default SkillsSelection;