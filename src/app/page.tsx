"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, RotateCcw, Share2, Sparkles, Target, Users, Zap, ListChecks, Brain, Shield, Globe, BarChart3 } from "lucide-react";
import { questions, calculateResults, Ideology, Question } from "@/lib/quiz-data";
import { QuizQuestion } from "@/components/QuizQuestion";
import { PoliticalCompass } from "@/components/PoliticalCompass";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

type Screen = "landing" | "question-count" | "quiz" | "results";

const QUESTION_OPTIONS = [
  { value: 20, label: "20 Questions", description: "Quick assessment (~5 min)" },
  { value: 40, label: "40 Questions", description: "Balanced overview (~10 min)" },
  { value: 60, label: "60 Questions", description: "Detailed analysis (~15 min)" },
  { value: 80, label: "All 80 Questions", description: "Complete assessment (~20 min)" },
];

function selectBalancedQuestions(count: number, allQuestions: Question[]): Question[] {
  if (count >= allQuestions.length) return allQuestions;
  
  const categories = ['economic', 'social', 'authority', 'foreign', 'technology', 'environment', 'identity', 'justice'] as const;
  const questionsPerCategory = Math.floor(count / categories.length);
  const remainder = count % categories.length;
  
  const selected: Question[] = [];
  
  categories.forEach((category, index) => {
    const categoryQuestions = allQuestions.filter(q => q.category === category);
    const toSelect = questionsPerCategory + (index < remainder ? 1 : 0);
    const step = categoryQuestions.length / toSelect;
    
    for (let i = 0; i < toSelect; i++) {
      const idx = Math.floor(i * step);
      if (categoryQuestions[idx]) {
        selected.push(categoryQuestions[idx]);
      }
    }
  });
  
  return selected.sort((a, b) => a.id - b.id);
}

export function HomePage() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [selectedQuestionCount, setSelectedQuestionCount] = useState<number>(80);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [results, setResults] = useState<{
    economic: number;
    social: number;
    ideology: Ideology;
  } | null>(null);

  const activeQuestions = useMemo(() => 
    selectBalancedQuestions(selectedQuestionCount, questions),
    [selectedQuestionCount]
  );

  const handleAnswer = (value: number) => {
    setAnswers((prev) => ({
      ...prev,
      [activeQuestions[currentQuestion].id]: value,
    }));
  };

  const handleNext = () => {
    if (currentQuestion < activeQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      const calculatedResults = calculateResults(answers);
      setResults(calculatedResults);
      setScreen("results");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setScreen("landing");
    setCurrentQuestion(0);
    setAnswers({});
    setResults(null);
  };

  const handleStartQuiz = () => {
    setScreen("question-count");
  };

  const handleSelectQuestionCount = (count: number) => {
    setSelectedQuestionCount(count);
    setCurrentQuestion(0);
    setAnswers({});
    setScreen("quiz");
  };

  const progress = ((currentQuestion + 1) / activeQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-background bg-grid-pattern overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-orange-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "-1.5s" }} />
      </div>

      <AnimatePresence mode="wait">
        {screen === "landing" && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col"
          >
            <header className="w-full px-6 py-4">
              <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-display font-bold text-xl text-white">PolitiQuiz</span>
                </div>
              </div>
            </header>

            <main className="flex-1 flex items-center justify-center px-6 py-12">
              <div className="max-w-4xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-8">
                    <Sparkles className="w-4 h-4 text-violet-400" />
                    <span className="text-sm text-violet-300">Up to 80 thought-provoking questions</span>
                  </div>

                  <h1 className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight">
                    Discover Your
                    <br />
                    <span className="text-gradient">Political Identity</span>
                  </h1>

                  <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                    Take the world&apos;s most comprehensive political quiz. Choose how many questions you want to answer and uncover where you stand on the political compass.
                  </p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Button
                      onClick={handleStartQuiz}
                      size="lg"
                      className="h-14 px-8 text-lg font-semibold bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 border-0 glow"
                    >
                      Start the Quiz
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  {[
                    { icon: Target, title: "Multi-Axis Analysis", description: "Economic, social, and authority dimensions" },
                    { icon: Zap, title: "Instant Results", description: "See your position on the political compass" },
                    { icon: Users, title: "Compare Ideologies", description: "Learn about different political philosophies" },
                  ].map((feature, i) => (
                    <div
                      key={i}
                      className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-pink-500/20 flex items-center justify-center mb-4 mx-auto">
                        <feature.icon className="w-6 h-6 text-violet-400" />
                      </div>
                      <h3 className="font-display font-semibold text-white mb-2">{feature.title}</h3>
                      <p className="text-sm text-slate-400">{feature.description}</p>
                    </div>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="mt-24"
                >
                  <div className="text-center mb-12">
                    <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
                      About PolitiQuiz
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                      Understanding your political identity is the first step toward meaningful civic engagement.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 text-left">
                    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0">
                          <Brain className="w-5 h-5 text-violet-400" />
                        </div>
                        <div>
                          <h3 className="font-display font-semibold text-white mb-2">Comprehensive Analysis</h3>
                          <p className="text-sm text-slate-400 leading-relaxed">
                            Our quiz covers 8 key dimensions: economic policy, social issues, authority, foreign relations, technology, environment, identity, and justice. This gives you a complete picture of your political stance.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0">
                          <BarChart3 className="w-5 h-5 text-violet-400" />
                        </div>
                        <div>
                          <h3 className="font-display font-semibold text-white mb-2">Flexible Question Count</h3>
                          <p className="text-sm text-slate-400 leading-relaxed">
                            Choose between 20, 40, 60, or all 80 questions based on your available time. Our algorithm ensures balanced coverage across all dimensions regardless of your choice.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0">
                          <Globe className="w-5 h-5 text-violet-400" />
                        </div>
                        <div>
                          <h3 className="font-display font-semibold text-white mb-2">Political Compass Mapping</h3>
                          <p className="text-sm text-slate-400 leading-relaxed">
                            See exactly where you fall on the two-axis political compass—from economic left to right, and from libertarian to authoritarian. Discover which ideology aligns with your views.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0">
                          <Shield className="w-5 h-5 text-violet-400" />
                        </div>
                        <div>
                          <h3 className="font-display font-semibold text-white mb-2">Private & Educational</h3>
                          <p className="text-sm text-slate-400 leading-relaxed">
                            Your answers stay in your browser—we don&apos;t store or track your responses. This quiz is designed for self-discovery and learning about political philosophy, not data collection.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-violet-500/10 to-pink-500/10 border border-violet-500/20 text-center">
                    <p className="text-slate-300 leading-relaxed">
                      PolitiQuiz helps you understand not just where you stand, but <span className="text-white font-medium">why</span> you hold certain views. 
                      By exploring questions across multiple dimensions, you&apos;ll gain insight into the complexity of political thought and 
                      discover how your beliefs compare to historical and contemporary political philosophies.
                    </p>
                  </div>
                </motion.div>
              </div>
            </main>
          </motion.div>
        )}

        {screen === "question-count" && (
          <motion.div
            key="question-count"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col"
          >
            <header className="w-full px-6 py-4 border-b border-slate-800">
              <div className="max-w-4xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-display font-bold text-white">PolitiQuiz</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleRestart}
                  className="text-slate-400 hover:text-white"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </div>
            </header>

            <main className="flex-1 flex items-center justify-center px-6 py-12">
              <div className="w-full max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mb-10"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-pink-500/20 flex items-center justify-center mx-auto mb-6">
                    <ListChecks className="w-8 h-8 text-violet-400" />
                  </div>
                  <h1 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
                    How many questions would you like to answer?
                  </h1>
                  <p className="text-slate-400">
                    Choose based on how much time you have. More questions = more accurate results.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="grid gap-4"
                >
                  {QUESTION_OPTIONS.map((option, index) => (
                    <motion.button
                      key={option.value}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + index * 0.05 }}
                      onClick={() => handleSelectQuestionCount(option.value)}
                      className="w-full p-5 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm hover:border-violet-500/50 hover:bg-slate-800/50 transition-all duration-300 text-left group"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-display font-semibold text-xl text-white group-hover:text-violet-300 transition-colors">
                            {option.label}
                          </h3>
                          <p className="text-sm text-slate-400 mt-1">{option.description}</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-violet-400 group-hover:translate-x-1 transition-all" />
                      </div>
                    </motion.button>
                  ))}
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-center text-sm text-slate-500 mt-8"
                >
                  Questions are evenly distributed across all 8 dimensions for balanced results.
                </motion.p>
              </div>
            </main>
          </motion.div>
        )}

        {screen === "quiz" && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col"
          >
            <header className="w-full px-6 py-4 border-b border-slate-800">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                      <Target className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-display font-bold text-white">PolitiQuiz</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRestart}
                    className="text-slate-400 hover:text-white"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Restart
                  </Button>
                </div>
                <Progress value={progress} className="h-2 bg-slate-800" />
              </div>
            </header>

            <main className="flex-1 flex items-center justify-center px-6 py-12">
              <div className="w-full max-w-2xl">
                <AnimatePresence mode="wait">
                  <QuizQuestion
                    key={currentQuestion}
                    question={activeQuestions[currentQuestion]}
                    currentAnswer={answers[activeQuestions[currentQuestion].id]}
                    onAnswer={handleAnswer}
                    questionNumber={currentQuestion + 1}
                    totalQuestions={activeQuestions.length}
                  />
                </AnimatePresence>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-4 mt-8"
                >
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentQuestion === 0}
                    className="flex-1 h-12 border-slate-700 bg-slate-800/50 text-white hover:bg-slate-800 disabled:opacity-50"
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={answers[activeQuestions[currentQuestion].id] === undefined}
                    className="flex-1 h-12 bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 border-0 disabled:opacity-50"
                  >
                    {currentQuestion === activeQuestions.length - 1 ? "See Results" : "Next"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              </div>
            </main>
          </motion.div>
        )}

        {screen === "results" && results && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen"
          >
            <header className="w-full px-6 py-4 border-b border-slate-800">
              <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-display font-bold text-white">PolitiQuiz</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-700 bg-slate-800/50 text-white hover:bg-slate-800"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRestart}
                    className="text-slate-400 hover:text-white"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Retake
                  </Button>
                </div>
              </div>
            </header>

            <main className="px-6 py-12">
              <div className="max-w-6xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mb-12"
                >
                  <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4">
                    Your Results
                  </h1>
                  <p className="text-slate-400 text-lg">
                    Based on your responses, here&apos;s where you stand
                  </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm"
                  >
                    <h2 className="font-display font-semibold text-xl text-white mb-6 text-center">
                      Your Political Compass
                    </h2>
                    <PoliticalCompass
                      economic={results.economic}
                      social={results.social}
                    />
                    <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                      <div className="p-4 rounded-xl bg-slate-800/50">
                        <p className="text-sm text-slate-400 mb-1">Economic</p>
                        <p className="font-display font-bold text-2xl text-white">
                          {results.economic > 0 ? "+" : ""}{results.economic.toFixed(1)}%
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          {results.economic > 0 ? "Right-leaning" : "Left-leaning"}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-800/50">
                        <p className="text-sm text-slate-400 mb-1">Social</p>
                        <p className="font-display font-bold text-2xl text-white">
                          {results.social > 0 ? "+" : ""}{results.social.toFixed(1)}%
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          {results.social > 0 ? "Libertarian" : "Authoritarian"}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm"
                  >
                    <div
                      className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center"
                      style={{ backgroundColor: results.ideology.color + "33" }}
                    >
                      <span className="text-4xl font-display font-bold" style={{ color: results.ideology.color }}>
                        {results.ideology.name[0]}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-3xl text-white text-center mb-4">
                      {results.ideology.name}
                    </h2>

                    <p className="text-slate-300 text-center leading-relaxed mb-8">
                      {results.ideology.description}
                    </p>

                    <div className="border-t border-slate-800 pt-6">
                      <p className="text-sm text-slate-400 text-center mb-4">Notable Figures</p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {results.ideology.figures.map((figure, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 rounded-full text-sm bg-slate-800 text-slate-300 border border-slate-700"
                          >
                            {figure}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 p-6 rounded-2xl bg-violet-500/10 border border-violet-500/20 text-center"
                >
                  <p className="text-violet-300 text-sm">
                    This quiz is for educational and entertainment purposes. Political views are nuanced and complex—no single quiz can fully capture your beliefs.
                  </p>
                </motion.div>
              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default HomePage;