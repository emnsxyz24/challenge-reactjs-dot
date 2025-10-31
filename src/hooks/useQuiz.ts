import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import type { Question } from '../models/questions';

export const useQuiz = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isQuizDone, setisQuizDone] = useState(false);
  const [quizResult, setQuizResult] = useState({ correct: 0, wrong: 0, answered: 0 });
  const [quizEndTime, setQuizEndTime] = useState<number | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
      navigate('/auth');
      return;
    }
  }, [navigate]);

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) return;

    const userQuizKey = `quiz_${currentUser}`;
    const savedQuiz = localStorage.getItem(userQuizKey);

    if (savedQuiz) {
      const quizData = JSON.parse(savedQuiz);
      console.log('Resume quiz from localStorage');

      const newEndTime = Date.now() + quizData.remainingTime;
      console.log('Remaining time:', quizData.remainingTime, 'ms');
      console.log('New quizEndTime:', newEndTime, new Date(newEndTime));

      setQuestions(quizData.questions);
      setSelectedAnswers(quizData.selectedAnswers || {});
      setCurrentQuestionIndex(quizData.currentQuestionIndex || 0);
      setQuizEndTime(newEndTime);
      setIsLoading(false);
    } else {
      const fetchQuiz = () => {
        fetch('https://opentdb.com/api.php?amount=10&type=multiple')
          .then((response) => {
            if (response.status === 429) {
              console.warn('Too Many Requests, Retrying in 5 seconds');
              setTimeout(fetchQuiz, 5000);
              return null;
            }
            return response.json();
          })
          .then((data) => {
            if (!data) return;
            data.results.map((question: Question) => {
              const options = [question.correct_answer, ...question.incorrect_answers];
              question.options = options.sort(() => Math.random() - 0.5);
            });

            setQuestions(data.results);

            const endTime = Date.now() + 10 * 60 * 1000;
            setQuizEndTime(endTime);

            const quizData = {
              questions: data.results,
              selectedAnswers: {},
              currentQuestionIndex: 0,
              remainingTime: 10 * 60 * 1000,
            };
            localStorage.setItem(userQuizKey, JSON.stringify(quizData));
            setIsLoading(false);
          })
          .catch((error) => {
            console.error('Fetch error:', error);
            setTimeout(fetchQuiz, 5000);
          });
      };

      fetchQuiz();
    }
  }, []);

  useEffect(() => {
    if (questions.length === 0) return;
    if (!quizEndTime) return;
    if (isQuizDone) return;

    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) return;

    const userQuizKey = `quiz_${currentUser}`;

    const saveQuizData = () => {
      const remainingTime = quizEndTime - Date.now();

      const quizData = {
        questions,
        selectedAnswers,
        currentQuestionIndex,
        remainingTime,
      };
      localStorage.setItem(userQuizKey, JSON.stringify(quizData));
    };

    saveQuizData();

    const interval = setInterval(saveQuizData, 1000);

    return () => clearInterval(interval);
  }, [questions, selectedAnswers, currentQuestionIndex, quizEndTime, isQuizDone]);

  const handleAnswerSelect = (answer: string) => {
    const newSelectedAnswers = { ...selectedAnswers, [currentQuestionIndex]: answer };
    setSelectedAnswers(newSelectedAnswers);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz(newSelectedAnswers);
    }

  };

  const handlePrevClick = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleNextClick = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const finishQuiz = (answers: { [key: number]: string }) => {
    let correct = 0;
    let wrong = 0;
    const answered = Object.keys(answers).length;

    questions.forEach((question, index) => {
      const userAnswer = answers[index];
      if (userAnswer) {
        if (userAnswer === question.correct_answer) {
          correct++;
        } else {
          wrong++;
        }
      }
    });

    setQuizResult({ correct, wrong, answered });
    console.log(correct, wrong, answered);
    setisQuizDone(true);

  };

  const handleTimeUp = () => {
    alert('WAKTU HABIS!');
    finishQuiz(selectedAnswers);
  };

  const handleLogout = () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser && questions.length > 0 && quizEndTime) {
      const userQuizKey = `quiz_${currentUser}`;

      const remainingTime = quizEndTime - Date.now();

      const quizData = {
        questions,
        selectedAnswers,
        currentQuestionIndex,
        remainingTime,
      };
      localStorage.setItem(userQuizKey, JSON.stringify(quizData));
      console.log('User logout - sisa waktu:', quizData.remainingTime, 'ms', "|", quizData);
    }

    localStorage.removeItem('currentUser');
    navigate('/auth');
  };

  const handleRestartQuiz = () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      localStorage.removeItem(`quiz_${currentUser}`);
    }

    setQuestions([]);
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setisQuizDone(false);
    setQuizResult({ correct: 0, wrong: 0, answered: 0 });

    window.location.reload();
  };

  return {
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
  };
};
