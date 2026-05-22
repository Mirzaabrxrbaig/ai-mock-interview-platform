function Report() {

  const candidate =
    JSON.parse(localStorage.getItem("candidate"));

  const answers =
    JSON.parse(localStorage.getItem("answers"));

  const score =
    localStorage.getItem("score");

  return (
    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-5xl font-bold mb-8">
        AI Interview Report
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-zinc-900 p-8 rounded-3xl">

          <h2 className="text-2xl font-semibold">
            Final Score
          </h2>

          <p className="text-7xl font-bold text-purple-500 mt-6">
            {score}
          </p>

        </div>

        <div className="bg-zinc-900 p-8 rounded-3xl">

          <h2 className="text-2xl font-semibold">
            Role
          </h2>

          <p className="text-3xl mt-6 text-blue-400">
            {candidate?.role}
          </p>

        </div>

        <div className="bg-zinc-900 p-8 rounded-3xl">

          <h2 className="text-2xl font-semibold">
            Candidate
          </h2>

          <p className="text-3xl mt-6 text-green-400">
            {candidate?.name}
          </p>

        </div>

      </div>

      <div className="bg-zinc-900 p-8 rounded-3xl mb-8">

        <h2 className="text-3xl font-bold mb-5">
          AI Feedback
        </h2>

        <div className="space-y-4">

          <div className="bg-zinc-800 p-5 rounded-2xl">
            Strong technical understanding.
          </div>

          <div className="bg-zinc-800 p-5 rounded-2xl">
            Improve answer depth and clarity.
          </div>

          <div className="bg-zinc-800 p-5 rounded-2xl">
            Practice confidence and communication.
          </div>

        </div>

      </div>

      <div className="space-y-5">

        {answers?.map((item, index) => (

          <div
            key={index}
            className="bg-zinc-900 p-6 rounded-3xl"
          >

            <h2 className="text-2xl font-semibold mb-4">
              Question {index + 1}
            </h2>

            <p className="text-gray-400 mb-4">
              {item.question}
            </p>

            <p>
              {item.answer}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Report;