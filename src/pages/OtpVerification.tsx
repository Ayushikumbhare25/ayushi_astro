import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const OtpVerification = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { mobile, countryCode, redirectPath } = location.state || {};

  const [otp, setOtp] = useState("");

  const verifyOtp = () => {
    if (otp === "123") {
      alert("OTP Verified");
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const defaultRedirect =
        user?.role === "Astrologer" ||
        user?.Role === "Astrologer"
          ? "/psychic-dashboard"
          : "/astrologer";

      navigate(redirectPath || defaultRedirect);
    } else {
      alert("Wrong OTP");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">
      <div className="bg-white w-[380px] p-6 rounded-3xl shadow-lg">
        <h1 className="text-2xl font-bold text-center">OTP Verification</h1>

        <p className="text-center text-gray-500 mt-2">Enter OTP sent to</p>

        <p className="text-center font-medium mb-6">
          {countryCode ?? ""} {mobile ?? "your mobile number"}
        </p>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border"
        />

        <button
          onClick={verifyOtp}
          className="w-full mt-5 py-3 rounded-full bg-purple-600 text-white"
        >
          Verify OTP
        </button>
        

        <p className="text-center text-gray-500 text-sm mt-4">
          Test OTP: 123
        </p>
      </div>
    </div>
  );
};

export default OtpVerification;