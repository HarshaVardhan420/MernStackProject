import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const FarmerLogin = () => {

    const navigate = useNavigate();

    const [phone, setPhone] = useState("");
    const [showOTPField, setShowOTPField] = useState(false);
    const [enteredOTP, setEnteredOTP] = useState("");
    const [generated, setGenerated] = useState(false);

    const HARD_CODED_OTP = "123456";

    const handleGenerateOTP = (e) => {
        e.preventDefault();
        // Simulate OTP generation
        setShowOTPField(true);
        setGenerated(true);
        alert(`OTP sent successfully to ${phone}.`);

    };

const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (enteredOTP === HARD_CODED_OTP) {
        alert("Login successful!");
        navigate("/farmer-livestock");
    } else {
        alert("Invalid OTP. Please try again.");
    }
};



    return (
        <div className="min-h-screen bg-violet-100 flex items-center justify-center px-4 py-8">
            <div className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full">
                <h2 className="text-2xl font-bold mb-6 text-center text-violet-800">Farmer Login</h2>

                <form onSubmit={showOTPField ? handleVerifyOTP : handleGenerateOTP} className="space-y-4">
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        pattern="[0-9]{10}"
                        title="Enter a 10-digit phone number"
                        required
                        className="w-full p-2 border border-gray-300 rounded-md"
                    />

                    {showOTPField && (
                    <input
                        type="password"
                        name="otp"
                        placeholder="Enter OTP"
                        value={enteredOTP}
                        onChange={(e) => setEnteredOTP(e.target.value)}
                        pattern="\d{6}"
                        title="Enter the 6-digit OTP"
                        required
                        className="w-full p-2 border border-gray-300 rounded-md"
                    />

                    )}

                    <button
                        type="submit"
                        className="w-full bg-violet-500 hover:bg-violet-600 text-white font-semibold py-2 px-4 rounded-md transition-all duration-300"
                    >
                        {showOTPField ? "Verify OTP" : "Generate OTP"}
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Don't have an account?{" "}
                    <Link to="/farmer-signup" className="text-violet-600 underline hover:text-violet-800">
                        Sign up here
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default FarmerLogin;
