"use client";

import { motion } from "framer-motion";
import { Question, answers, categoryLabels } from "@/lib/quiz-data";

interface QuizQuestionProps {
  question: Question;
  currentAnswer: number | undefined;
  onAnswer: (value: number) => void;
  questionNumber: number;
  totalQuestions: number;
}

export function QuizQuestion({
  question,
  currentAnswer,
  onAnswer,
  questionNumber,
  totalQuestions,
}: QuizQuestionProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'economic': return 'from-amber-500 to-orange-600';
      case 'social': return 'from-emerald-500 to-teal-600';
      case 'authority': return 'from-rose-500 to-red-600';
      case 'foreign': return 'from-blue-500 to-indigo-600';
      case 'technology': return 'from-violet-500 to-purple-600';
      case 'environment': return 'from-green-500 to-lime-600';
      case 'identity': return 'from-cyan-500 to-sky-600';
      case 'justice': return 'from-fuchsia-500 to-pink-600';
      default: return 'from-slate-500 to-slate-600';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full"
    >
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className={`px-4 py-1.5 rounded-full text-sm font-medium text-white bg-gradient-to-r ${getCategoryColor(question.category)}`}>
            {categoryLabels[question.category]}
          </span>
          <span className="text-slate-400 font-mono text-sm">
            {questionNumber} / {totalQuestions}
          </span>
        </div>
        
        <h2 className="text-2xl md:text-3xl font-semibold text-white leading-relaxed">
          {question.text}
        </h2>
      </div>

      <div className="space-y-3">
        {answers.map((answer) => (
          <motion.button
            key={answer.value}
            onClick={() => onAnswer(answer.value)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full p-4 rounded-xl text-left transition-all duration-200 border-2 ${
              currentAnswer === answer.value
                ? 'border-violet-500 bg-violet-500/20 text-white'
                : 'border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-600 hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                currentAnswer === answer.value
                  ? 'border-violet-500 bg-violet-500'
                  : 'border-slate-600'
              }`}>
                {currentAnswer === answer.value && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2 h-2 bg-white rounded-full"
                  />
                )}
              </div>
              <span className="font-medium">{answer.label}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}