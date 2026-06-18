import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Phone } from "lucide-react";

const BasicInfo = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    countryCode: "+91",
    mobile: "",
    gender: "",
  });

  const handleContinue = () => {
    localStorage.setItem(
      "onboarding",
      JSON.stringify(form)
    );

    navigate("/birth-details");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center px-8">
      <div className="w-full max-w-3xl">

        {/* Heading */}

        <div className="text-center mb-10">

          <p className="text-purple-600 font-semibold">
            STEP 1/5
          </p>

          <h1 className="text-5xl font-bold mt-3">
            Basic Information
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Tell us about yourself
          </p>

        </div>

        {/* Card */}

        <div className="bg-white rounded-[35px] shadow-xl p-10">

          <div className="space-y-7">

            <div>
              <label className="font-medium">
                Full Name
              </label>

              <div className="relative mt-2">

                <User
                  size={18}
                  className="absolute left-4 top-5 text-gray-400"
                />

                <input
                  placeholder="John Doe"
                  value={form.fullName}
                  onChange={(e)=>
                    setForm({
                      ...form,
                      fullName:e.target.value
                    })
                  }
                  className="w-full p-4 pl-12 rounded-2xl border"
                />

              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">

              <div>

                <label>Country Code</label>

                <select
                  value={form.countryCode}
                  onChange={(e)=>
                    setForm({
                      ...form,
                      countryCode:e.target.value
                    })
                  }
                  className="w-full mt-2 p-4 rounded-2xl border"
                >
                  <option>India (+91)</option>
                  <option>USA (+1)</option>
                  <option>UK (+44)</option>
                </select>

              </div>

              <div>

                <label>Mobile Number</label>

                <div className="relative mt-2">

                  <Phone
                    size={18}
                    className="absolute left-4 top-5 text-gray-400"
                  />

                  <input
                    placeholder="9876543210"
                    value={form.mobile}
                    onChange={(e)=>
                      setForm({
                        ...form,
                        mobile:e.target.value
                      })
                    }
                    className="w-full p-4 pl-12 rounded-2xl border"
                  />

                </div>

              </div>

            </div>

            <div>

              <label>Gender</label>

              <div className="flex gap-4 mt-3">

                {["Male","Female","Other"].map(
                  (gender)=>(
                  <button
                    key={gender}
                    onClick={()=>
                      setForm({
                        ...form,
                        gender
                      })
                    }
                    className={`px-6 py-3 rounded-full
                    ${
                      form.gender===gender
                      ? "bg-purple-600 text-white"
                      :"bg-gray-100"
                    }`}
                  >
                    {gender}
                  </button>
                ))}

              </div>

            </div>

          </div>

        </div>

        <button
          onClick={handleContinue}
          className="w-full mt-8 bg-gradient-to-r from-purple-600 to-purple-500 text-white py-4 rounded-2xl font-semibold text-lg"
        >
          Continue
        </button>

      </div>

    </div>
  );
};

export default BasicInfo;