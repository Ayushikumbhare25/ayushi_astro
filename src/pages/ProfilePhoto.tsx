import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProfilePhoto = () => {
  const navigate = useNavigate();

  const [preview, setPreview] = useState("");

  const handleImage = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;

    setPreview(
      URL.createObjectURL(file)
    );
  };

  const handleContinue = () => {

    const existingData = JSON.parse(
      localStorage.getItem("onboarding") || "{}"
    );

    localStorage.setItem(
      "onboarding",
      JSON.stringify({
        ...existingData,
        profilePhoto: preview
      })
    );

    navigate("/profile-preview");
  };

  return (

    <div className="
    min-h-screen
    bg-slate-100
    flex
    justify-center
    items-center
    px-8
    ">

      <div className="w-full max-w-3xl">

        {/* Header */}

        <div className="text-center mb-8">

          <p className="text-purple-600 font-semibold">
            STEP 4/5
          </p>

          <h1 className="
          text-4xl
          font-bold
          mt-2
          ">
            Profile Photo
          </h1>

          <p className="
          text-gray-500
          mt-2
          ">
            Upload a profile picture
          </p>

        </div>

        {/* Card */}

        <div className="
        bg-white
        rounded-3xl
        shadow-lg
        p-8
        ">

          <div className="
          flex
          flex-col
          items-center
          ">

            {/* Profile */}

            <div className="
            w-28
            h-28
            rounded-full
            overflow-hidden
            border-4
            border-purple-100
            shadow
            ">

              <img
                src={
                  preview ||
                  "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                }
                alt="profile"
                className="
                w-full
                h-full
                object-cover
                "
              />

            </div>

            <p className="
            text-gray-500
            text-sm
            mt-5
            ">
              Choose your profile photo
            </p>


            {/* Upload */}

            <label
              className="
              mt-5
              cursor-pointer
              px-5
              h-10
              rounded-xl
              bg-purple-600
              text-white
              flex
              items-center
              justify-center
              text-sm
              "
            >

              Choose Image

              <input
                hidden
                type="file"
                accept="image/*"
                onChange={handleImage}
              />

            </label>

          </div>

        </div>


        {/* Buttons */}

        <div className="
        flex
        gap-3
        mt-6
        ">

          <button
            onClick={handleContinue}
            className="
            flex-1
            h-10
            rounded-xl
            bg-gradient-to-r
            from-purple-600
            to-purple-500
            text-white
            font-medium
            "
          >
            Continue
          </button>

          <button
            onClick={() =>
            navigate("/profile-preview")
            }
            className="
            flex-1
            h-10
            rounded-xl
            border
            bg-white
            font-medium
            "
          >
            Skip
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProfilePhoto;
