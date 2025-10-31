import type { Question } from "../models/questions";

type QuizResultProps = {
  questions: Question[];
  quizResult: {
    correct: number;
    wrong: number;
    answered: number;
  };
  onRestartQuiz: () => void;
  onLogout: () => void;
};

export const QuizResult = ({
  questions,
  quizResult,
  onRestartQuiz,
  onLogout
}: QuizResultProps) => {

  const unanswered = questions.length - quizResult.answered;

  const scorePercentage = ((quizResult.correct / questions.length) * 100).toFixed(1);

  return (
    <div className='flex items-center justify-center min-h-screen w-full p-5'>
      <div className='bg-[#f3f0f0] border rounded-xl shadow-lg p-8 w-full max-w-md'>
        <h2 className='text-2xl mb-6 text-center'>Hasil Quiz</h2>

        <div className='space-y-4'>
          <div className='flex justify-between border-b pb-2'>
            <span className='font-semibold'>Total Soal:</span>
            <span>{questions.length}</span>
          </div>

          <div className='flex justify-between border-b pb-2'>
            <span className='font-semibold'>Dijawab:</span>
            <span className='text-blue-600'>{quizResult.answered}</span>
          </div>

          <div className='flex justify-between border-b pb-2'>
            <span className='font-semibold'>Jawaban Benar:</span>
            <span className='text-green-600'>{quizResult.correct}</span>
          </div>

          <div className='flex justify-between border-b pb-2'>
            <span className='font-semibold'>Jawaban Salah:</span>
            <span className='text-red-600'>{quizResult.wrong}</span>
          </div>

          <div className='flex justify-between border-b pb-2'>
            <span className='font-semibold'>Tidak Dijawab:</span>
            <span className='text-gray-600'>{unanswered}</span>
          </div>

          <div className='flex justify-between pt-4 text-xl font-bold'>
            <span>Skor:</span>
            <span className='text-blue-600'>{scorePercentage}%</span>
          </div>
        </div>

        <div className='mt-6 space-y-2'>
          <button
            onClick={onRestartQuiz}
            className='w-full bg-blue-500 text-white p-3 rounded-xl hover:bg-blue-600 '
          >
            Mulai Ulang
          </button>

          <button
            onClick={onLogout}
            className='w-full bg-gray-500 text-white p-3 rounded-xl hover:bg-gray-600 '
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};