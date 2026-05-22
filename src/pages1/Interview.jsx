import Webcam from "react-webcam";

import questionsData from "../data1/questions";

import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

function Interview() {

  const navigate = useNavigate();

  const candidate =
    JSON.parse(localStorage.getItem("candidate"));

  const role =
    candidate?.role?.toLowerCase() || "default";

  let questions =
    questionsData[role];

  if (!questions) {
    questions = questionsData.default;
  }

  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const [answer, setAnswer] = useState("");

  const [allAnswers, setAllAnswers] = useState([]);

  const question = questions[currentQuestion];

  useEffect(() => {

    if (question) {
      speakQuestion(question);
    }

  }, [currentQuestion]);

  const speakQuestion = (text) => {

    window.speechSynthesis.cancel();

    const speech =
      new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";

    speech.rate = 1;

    speech.volume = 1;

    window.speechSynthesis.speak(speech);
  };

  const calculateScore = (answers) => {

    let totalScore = 0;

    answers.forEach((item) => {

      const answerLength =
        item.answer.length;

      if (answerLength > 150) {
        totalScore += 20;
      }
      else if (answerLength > 80) {
        totalScore += 15;
      }
      else {
        totalScore += 8;
      }

    });

    return totalScore;
  };

  const handleNext = () => {

    if (!answer.trim()) {
      alert("Please answer the question");
      return;
    }

    const updatedAnswers = [
      ...allAnswers,
      {
        question,
        answer,
      },
    ];

    setAllAnswers(updatedAnswers);

    if (currentQuestion < questions.length - 1) {

      setCurrentQuestion(currentQuestion + 1);

      setAnswer("");

    } else {

      const finalScore =
        calculateScore(updatedAnswers);

      localStorage.setItem(
        "answers",
        JSON.stringify(updatedAnswers)
      );

      localStorage.setItem(
        "score",
        finalScore
      );

      navigate("/report");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold">
            AI Interview
          </h1>

          <p className="text-gray-400 mt-2 capitalize">
            {role} Interview
          </p>

          <p className="text-gray-400 mt-1">
            Question {currentQuestion + 1}
            / {questions.length}
          </p>

        </div>

        <button
          className="bg-red-500 px-5 py-3 rounded-2xl"
        >
          Live Recording
        </button>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <div className="bg-zinc-900 rounded-3xl p-8">

          <h2 className="text-3xl font-semibold mb-8 text-white">
            Interview Question
          </h2>

          <div className="bg-zinc-800 p-6 rounded-2xl">

            <p className="text-2xl leading-10 text-white">
              {question}
            </p>

          </div>

          <textarea
            rows="10"
            value={answer}
            onChange={(e) =>
              setAnswer(e.target.value)
            }
            placeholder="Type your answer here..."
            className="w-full mt-8 bg-zinc-800 p-5 rounded-2xl outline-none resize-none text-white"
          />

          <button
            onClick={handleNext}
            className="w-full mt-6 bg-white text-black py-4 rounded-2xl font-semibold"
          >
            Submit & Next Question
          </button>

        </div>

        <div className="bg-zinc-900 rounded-3xl p-8">

          <h2 className="text-3xl font-semibold mb-6">
            Camera Feed
          </h2>

          <div className="overflow-hidden rounded-2xl">

            <Webcam
              audio={false}
              mirrored={true}
              className="w-full h-[600px] object-cover"
            />

          </div>

        </div>

      </div>
    </div>
  );
}

export default Interview;