import  { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
// Typelar
   const levels: Level[] = [
  {
    name: "Beginner",
    questions: [
      {
        question: "HTML ning to‘liq nomi nima?",
        options: [
          "Hyper Text Markup Language",
          "High Text Markup Language",
          "Hyperlink and Text Markup Language",
        ],
        answer: 0,
      },
      {
        question: "CSS nima uchun ishlatiladi?",
        options: [
          "Ma'lumot saqlash",
          "Web sahifani bezash",
          "Serverni boshqarish",
        ],
        answer: 1,
      },
      {
        question: "HTMlda style berish usullarni nech hil ?",
        options: ["4", "2", "3"],
        answer: 2,
      },
    ],
  },
  {
    name: "Intermediate",
    questions: [
      {
        question: "React nima?",
        options: ["JavaScript kutubxonasi", "Server tili", "Database"],
        answer: 0,
      },
      {
        question: "useState hook nima qiladi?",
        options: ["API chaqiradi", "State boshqaradi", "Routing qiladi"],
        answer: 1,
      },
      {
        question: "useRef hook nma qiladi?",
        options: [
          "API chaqiradi",
          "State boshqaradi",
          "DOM elementiga yoki qiymatga murojaat qilish uchun",
        ],
        answer: 2,
      },
    ],
  },
  {
    name: "Pro",
    questions: [
      {
        question: "Virtual DOM nima uchun kerak?",
        options: [
          "Virtual DOMda: faqat o‘zgargan joygina yangilanadi → tezroq.",
          "CSS qo‘shish",
          "API chaqirish",
        ],
        answer: 0,
      },
      {
        question: "Reactda portal nima uchun ishlatiladi?",
        options: ["Modal yaratish", "API bilan ishlash", "Router sozlash"],
        answer: 0,
      },
      {
        question: "useEffect hook nma qiladi?",
        options: [
          "Modal yaratish",
          "API bilan ishlash",
          "side-effect (API chaqirish, timer, event listener) boshqarish uchun",
        ],
        answer: 2,
      },
    ],
  },
];


type Question = {
  question: string;
  options: string[];
  answer: number;
};

type Level = {
  name: string;
  questions: Question[];
};



export default function QuizGame() {
  const [gameStarted, setGameStarted] = useState(false);
  const [level, setLevel] = useState<number>(0);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [isFinished, setIsFinished] = useState(false);

const currentLevel: Level | null = levels[level] ?? null;
const currentQuestion: Question | null =
  currentLevel?.questions?.[questionIndex] ?? null;





const correctSound = useMemo(() => new Audio("/sounds/correct.mp3"), []);
const wrongSound = useMemo(() => new Audio("/sounds/wrong.mp3"), []);
const finishSound = useMemo(() => new Audio("/sounds/finish.mp3"), []);

  useEffect(() => {
    if (gameStarted && timeLeft > 0 && !isFinished) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      handleNext();
    }
  }, [timeLeft, gameStarted, isFinished]);

  const handleAnswer = (index:number) => {
    if (index === currentQuestion.answer) {
      setScore(score + 1);
      correctSound.play();
    } else {
      wrongSound.play();
    }
    handleNext();
  };

  const handleNext = () => {
    if (questionIndex < currentLevel.questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
      setTimeLeft(30);
    } else {
      setIsFinished(true);
      finishSound.play();
    }
  };

  const handleRestart = () => {
    setGameStarted(false);
    setLevel(0);
    setQuestionIndex(0);
    setScore(0);
    setTimeLeft(30);
    setIsFinished(false);
  };

  const handleStartGame = (selectedLevel:number) => {
    setLevel(selectedLevel);
    setGameStarted(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-400 to-purple-900 text-white p-6 relative">
      {!gameStarted ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <h1 className="text-5xl font-extrabold mb-8">
            🎮 HTML/CSS/JS Quiz O‘yini
          </h1>
          <p className="text-lg mb-6">Darajani tanlang va boshlang!</p>
          <div className="grid gap-4">
            {levels.map((lvl, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleStartGame(index)}
                className="px-6   py-3 bg-white text-indigo-700 font-bold rounded-lg shadow-lg hover:bg-indigo-100 transition"
              >
                {lvl.name}
              </motion.button>
            ))}
          </div>
        </motion.div>
      ) : !isFinished ? (
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="w-full max-w-xl bg-white text-black rounded-2xl shadow-lg p-6"
        >
          <h2 className="text-2xl font-bold mb-4 text-center">
            Level: {currentLevel?.name ?? "Unknown" }
          </h2>

          <div className="h-3 bg-gray-300 rounded-full mb-4">
            <div
              className="h-3 bg-indigo-500 rounded-full"
              style={{
                width: `${
                  ((questionIndex + 1) / currentLevel.questions.length) * 100
                }%`,
              }}
            ></div>
          </div>

          <div className="text-right text-red-500 font-bold mb-2">
            ⏳ {timeLeft}s
          </div>

          <h3 className="text-md font-semibold mb-4">
            {currentQuestion?.question ?? "SAvol topilmadi"}
          </h3>

          <div className="grid gap-3">
            {currentQuestion?.options?.map((option: string, index:number) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAnswer(index)}
                className="w-full bg-indigo-100 text-indigo-800 font-semibold py-2 rounded-lg hover:bg-indigo-200 transition"
              >
                {option}
              </motion.button>
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold mb-4">🎉 O‘yin Tugadi!</h2>
          <p className="text-xl mb-2">Umumiy ball: {score}</p>
          <p className="text-lg mb-6">Daraja: {currentLevel.name}</p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRestart}
            className="px-6 py-3 bg-white text-indigo-700 font-bold rounded-lg shadow-lg hover:bg-indigo-100 transition"
          >
            🔄 Qayta boshlash
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
