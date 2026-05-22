import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {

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

  const handleStart = () => {

    localStorage.setItem(
      "candidate",
      JSON.stringify(formData)
    );

    navigate("/interview");
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center p-6">

      <div className="bg-zinc-900 p-8 rounded-2xl w-full max-w-2xl">

        <h1 className="text-4xl font-bold mb-2">
          AI Mock Interview
        </h1>

        <p className="text-gray-400 mb-8">
          Enter your details to begin
        </p>

        <div className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full bg-zinc-800 p-4 rounded-xl outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full bg-zinc-800 p-4 rounded-xl outline-none"
          />

          <input
            type="text"
            name="role"
            placeholder="Target Role"
            onChange={handleChange}
            className="w-full bg-zinc-800 p-4 rounded-xl outline-none"
          />

          <input
            type="text"
            name="experience"
            placeholder="Experience"
            onChange={handleChange}
            className="w-full bg-zinc-800 p-4 rounded-xl outline-none"
          />

          <button
            onClick={handleStart}
            className="w-full bg-white text-black py-4 rounded-xl font-semibold hover:bg-gray-300 transition"
          >
            Start Interview
          </button>

        </div>
      </div>
    </div>
  );
}

export default Home;