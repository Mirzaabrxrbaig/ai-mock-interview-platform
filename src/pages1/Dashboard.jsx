import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white p-8">

      <div className="flex justify-between items-center mb-10">

        <div>
          <h1 className="text-5xl font-bold">
            Dashboard
          </h1>

          <p className="text-gray-400 mt-2">
            AI Interview Analytics
          </p>
        </div>

        <button
          onClick={() => navigate("/interview")}
          className="bg-white text-black px-6 py-3 rounded-2xl font-semibold"
        >
          Start Mock Interview
        </button>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-zinc-900 rounded-3xl p-6">
          <h2 className="text-2xl font-semibold">
            ATS Score
          </h2>

          <p className="text-6xl font-bold mt-6 text-purple-500">
            82%
          </p>
        </div>

        <div className="bg-zinc-900 rounded-3xl p-6">
          <h2 className="text-2xl font-semibold">
            Interviews
          </h2>

          <p className="text-6xl font-bold mt-6 text-blue-500">
            12
          </p>
        </div>

        <div className="bg-zinc-900 rounded-3xl p-6">
          <h2 className="text-2xl font-semibold">
            Performance
          </h2>

          <p className="text-6xl font-bold mt-6 text-green-500">
            91%
          </p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;