function ReportPage() {

  const candidate =
    JSON.parse(localStorage.getItem("candidate"));

  const answers =
    JSON.parse(localStorage.getItem("answers"));

  return (
    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-4xl font-bold mb-4">
        Interview Report
      </h1>

      <div className="bg-zinc-900 p-6 rounded-2xl mb-6">

        <h2 className="text-2xl font-semibold mb-4">
          Candidate Information
        </h2>

        <p>Name: {candidate?.name}</p>
        <p>Email: {candidate?.email}</p>
        <p>Role: {candidate?.role}</p>
        <p>Experience: {candidate?.experience}</p>

      </div>

      <div className="space-y-5">

        {answers?.map((item, index) => (
          <div
            key={index}
            className="bg-zinc-900 p-5 rounded-2xl"
          >
            <h3 className="text-xl font-semibold mb-3">
              Question {index + 1}
            </h3>

            <p className="text-gray-300 mb-3">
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

export default ReportPage;