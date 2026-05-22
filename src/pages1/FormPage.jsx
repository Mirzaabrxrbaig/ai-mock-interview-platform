import { useState } from "react";
import { useNavigate } from "react-router-dom";

import SpaceBackground from "../components1/SpaceBackground";

function FormPage() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    experience: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {

    if (
      !formData.name ||
      !formData.email ||
      !formData.role ||
      !formData.experience
    ) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem(
      "candidate",
      JSON.stringify(formData)
    );

    navigate("/interview");
  };

  return (
    <div className="relative min-h-screen flex justify-center items-center p-6 text-white overflow-hidden">

      <SpaceBackground />

      <div className="relative z-10 bg-white/10 backdrop-blur-xl border border-white/10 p-10 rounded-[40px] w-full max-w-2xl shadow-2xl">

        <h1 className="text-6xl font-bold mb-4">
          Candidate Details
        </h1>

        <p className="text-gray-300 mb-10 text-lg">
          Enter your details to begin AI interview
        </p>

        <div className="space-y-6">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-black/30 border border-white/10 p-5 rounded-2xl outline-none text-white"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-black/30 border border-white/10 p-5 rounded-2xl outline-none text-white"
          />

          <input
            type="text"
            name="role"
            placeholder="Enter Any Role (Doctor, HR, AI Engineer...)"
            value={formData.role}
            onChange={handleChange}
            className="w-full bg-black/30 border border-white/10 p-5 rounded-2xl outline-none text-white"
          />

          <input
            type="text"
            name="experience"
            placeholder="Years of Experience"
            value={formData.experience}
            onChange={handleChange}
            className="w-full bg-black/30 border border-white/10 p-5 rounded-2xl outline-none text-white"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-white text-black py-5 rounded-2xl text-xl font-bold hover:scale-[1.02] transition"
          >
            Begin Interview
          </button>

        </div>
      </div>
    </div>
  );
}

export default FormPage;