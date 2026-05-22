import { useState } from "react";

function QuestionSection({ question, handleNext }) {

  const [answer, setAnswer] = useState("");

  const handleSubmit = () => {

    if (!answer.trim()) return;

    handleNext(answer);

    setAnswer("");
  };

  return (
    <div className="bg-zinc-900 rounded-2xl p-5 shadow-lg flex flex-col">

      <h2 className="text-2xl font-semibold mb-6">
        Interview Question
      </h2>

      <div className="bg-zinc-800 p-5 rounded-xl mb-6">

        <p className="text-lg leading-8">
          {question}
        </p>

      </div>

      <textarea
        rows="12"
        placeholder="Type your answer here..."
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="bg-zinc-800 p-4 rounded-xl outline-none resize-none text-white"
      />

      <button
        onClick={handleSubmit}
        className="mt-5 bg-white text-black py-3 rounded-xl hover:bg-gray-300 transition"
      >
        Submit & Next Question
      </button>

    </div>
  );
}

export default QuestionSection;