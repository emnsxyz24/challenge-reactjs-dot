import { Timer } from "./utils/timer";
import { Card } from "./components/card";
import { QuizResult } from "./components/result";
import { useQuiz } from "./hooks/useQuiz";

function App() {
  const {
    questions,
    selectedAnswers,
    currentQuestionIndex,
    isQuizDone,
    quizResult,
    quizEndTime,
    isLoading,
    handleAnswerSelect,
    handlePrevClick,
    handleNextClick,
    finishQuiz,
    handleTimeUp,
    handleLogout,
    handleRestartQuiz,
  } = useQuiz();

  if (isLoading || questions.length === 0) {
    return (
      <div className="h-screen w-full flex justify-center items-center bg-white">
        <div className="w-16 h-16 border-8 border-black border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isQuizDone) {
    return (
      <QuizResult
        questions={questions}
        quizResult={quizResult}
        onRestartQuiz={handleRestartQuiz}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="h-screen w-full flex flex-col">
      <div className="flex justify-between items-center px-5 py-4 border-b shadow-xl">
        <h1 className="text-2xl font-bold">Challange Quiz</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-900"
        >
          Logout
        </button>
      </div>

      <div className="flex justify-center mb-4 px-5 pt-4">
        <Timer onTimeUp={handleTimeUp} quizEndTime={quizEndTime} />
      </div>

      <div className="flex flex-1 flex-col justify-center items-center overflow-auto px-5">
        {questions.length > 0 && (
          <div className="text-left">
            <h2 className="mb-4 text-xl">
              Soal {currentQuestionIndex + 1} dari {questions.length} | Dijawab:{" "}
              {Object.keys(selectedAnswers).length}
            </h2>

            <Card
              key={currentQuestionIndex}
              question={questions[currentQuestionIndex]}
              ids={currentQuestionIndex}
              onAnswerSelect={handleAnswerSelect}
              selectedAnswer={selectedAnswers[currentQuestionIndex]}
            />
          </div>
        )}

        <div className="flex justify-around w-72 mt-4">
          <button
            onClick={handlePrevClick}
            disabled={currentQuestionIndex === 0}
            className="rounded-xl p-2 w-24 cursor-pointer text-white bg-[#2d394b] hover:bg-[#1b232d] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Prev
          </button>

          <button
            onClick={handleNextClick}
            disabled={currentQuestionIndex === questions.length - 1}
            className="rounded-xl p-2 w-24 cursor-pointer text-white bg-[#2d394b] hover:bg-[#1b232d] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>

        <div className="mt-4">
          <button
            onClick={() => finishQuiz(selectedAnswers)}
            className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 cursor-pointer"
          >
            Submit Quiz
          </button>
        </div>
      </div>
    </div>
  );
}


export default App;
