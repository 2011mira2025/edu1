"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  PencilLine,
  BookOpen,
  Lightbulb,
  ListChecks,
  RefreshCcw,
  ChevronRight,
  ChevronLeft,
  Check,
  Star,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { topicLibrary, Topic } from "@/data/topics";

/* ───── Step definitions ───── */
const STEPS = [
  { label: "Choose a Topic", icon: BookOpen },
  { label: "Mind Web", icon: Lightbulb },
  { label: "Word Bank", icon: Sparkles },
  { label: "Write!", icon: PencilLine },
  { label: "Review", icon: ListChecks },
];

/* ───── Genre colors ───── */
const genreColors: Record<string, string> = {
  opinion: "bg-amber-100 text-amber-700 border-amber-200",
  descriptive: "bg-emerald-100 text-emerald-700 border-emerald-200",
  narrative: "bg-sky-100 text-sky-700 border-sky-200",
  creative: "bg-purple-100 text-purple-700 border-purple-200",
};

/* ───── Animation variants ───── */
const fadeSlide = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export default function WritingGuidePage() {
  const [step, setStep] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [mindWebAnswers, setMindWebAnswers] = useState<Record<string, string>>({});
  const [paragraphDrafts, setParagraphDrafts] = useState<Record<string, string>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  /* ── Progress calculation ── */
  const progressPercent = useMemo(() => {
    if (step === 0) return 0;
    if (step === 4) return 100;
    return ((step) / 4) * 100;
  }, [step]);

  /* ── Helpers ── */
  function selectTopic(topic: Topic) {
    setSelectedTopic(topic);
    setMindWebAnswers({});
    setParagraphDrafts({});
    setCurrentQuestion(0);
    setStep(1);
  }

  function resetAll() {
    setStep(0);
    setSelectedTopic(null);
    setMindWebAnswers({});
    setParagraphDrafts({});
    setCurrentQuestion(0);
  }

  function handleMindWebAnswer(category: string, value: string) {
    setMindWebAnswers((prev) => ({ ...prev, [category]: value }));
  }

  function handleParagraphDraft(name: string, value: string) {
    setParagraphDrafts((prev) => ({ ...prev, [name]: value }));
  }

  const allMindWebDone =
    selectedTopic != null &&
    selectedTopic.mindWebCategories.every((c) => (mindWebAnswers[c] ?? "").trim().length > 0);

  const allParagraphsDone =
    selectedTopic != null &&
    selectedTopic.paragraphPlan.every((p) => (paragraphDrafts[p.name] ?? "").trim().length > 0);

  /* ───────────────────────── Render ───────────────────────── */
  return (
    <div className="min-h-screen pb-16">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <PencilLine className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">English Writing Guide</h1>
              <p className="text-xs text-gray-500">Step-by-step writing for young learners</p>
            </div>
          </div>
          {step > 0 && (
            <button
              onClick={resetAll}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-indigo-600 transition-colors"
            >
              <RefreshCcw className="w-4 h-4" />
              Start Over
            </button>
          )}
        </div>
      </header>

      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto px-4 mt-4">
        <div className="flex items-center gap-2 mb-2">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const active = i === step;
            const done = i < step;
            return (
              <React.Fragment key={s.label}>
                {i > 0 && (
                  <div className={`flex-1 h-0.5 ${done ? "bg-indigo-400" : "bg-gray-200"}`} />
                )}
                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium transition-all ${
                    active
                      ? "bg-indigo-100 text-indigo-700"
                      : done
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {done ? <Check className="w-3 h-3" /> : <Icon className="w-3 h-3" />}
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
              </React.Fragment>
            );
          })}
        </div>
        <Progress value={progressPercent} />
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 mt-8">
        <AnimatePresence mode="wait">
          {/* ── STEP 0: Topic Selection ── */}
          {step === 0 && (
            <motion.div key="step0" {...fadeSlide} transition={{ duration: 0.3 }}>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Writing Topic</h2>
                <p className="text-gray-500">Pick a topic that sounds fun and interesting to you!</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {topicLibrary.map((topic) => (
                  <Card
                    key={topic.id}
                    className="cursor-pointer hover:shadow-lg hover:border-indigo-300 transition-all group"
                    onClick={() => selectTopic(topic)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-base group-hover:text-indigo-600 transition-colors">
                          {topic.title}
                        </CardTitle>
                        <Badge className={genreColors[topic.genre] ?? ""}>
                          {topic.genre}
                        </Badge>
                      </div>
                      <CardDescription>{topic.prompt}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-1 text-indigo-500 text-sm font-medium">
                        Start writing
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── STEP 1: Mind Web ── */}
          {step === 1 && selectedTopic && (
            <motion.div key="step1" {...fadeSlide} transition={{ duration: 0.3 }}>
              <div className="text-center mb-8">
                <Badge className={genreColors[selectedTopic.genre] ?? ""}>
                  {selectedTopic.genre}
                </Badge>
                <h2 className="text-2xl font-bold text-gray-900 mt-2 mb-1">{selectedTopic.title}</h2>
                <p className="text-gray-500">
                  Answer each question to build your mind web. This will help you organize your ideas!
                </p>
              </div>

              {/* Mind Web Visualization */}
              <div className="mb-8">
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  {selectedTopic.mindWebCategories.map((cat, i) => {
                    const answered = (mindWebAnswers[cat] ?? "").trim().length > 0;
                    return (
                      <button
                        key={cat}
                        onClick={() => setCurrentQuestion(i)}
                        className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all ${
                          currentQuestion === i
                            ? "border-indigo-500 bg-indigo-50 text-indigo-700 shadow-md"
                            : answered
                            ? "border-green-300 bg-green-50 text-green-700"
                            : "border-gray-200 bg-white text-gray-500 hover:border-indigo-200"
                        }`}
                      >
                        {answered && <Check className="w-3 h-3 inline mr-1" />}
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* Current Question */}
                <Card className="max-w-xl mx-auto border-2 border-indigo-100">
                  <CardHeader>
                    <div className="flex items-center gap-2 text-indigo-600 mb-1">
                      <Lightbulb className="w-5 h-5" />
                      <span className="text-sm font-medium">
                        Question {currentQuestion + 1} of {selectedTopic.questions.length}
                      </span>
                    </div>
                    <CardTitle className="text-lg">
                      {selectedTopic.questions[currentQuestion]}
                    </CardTitle>
                    <CardDescription>
                      Category: <strong>{selectedTopic.mindWebCategories[currentQuestion]}</strong>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <textarea
                      className="w-full h-24 p-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 resize-none"
                      placeholder="Type your answer here..."
                      value={mindWebAnswers[selectedTopic.mindWebCategories[currentQuestion]] ?? ""}
                      onChange={(e) =>
                        handleMindWebAnswer(
                          selectedTopic.mindWebCategories[currentQuestion],
                          e.target.value
                        )
                      }
                    />
                    <div className="flex justify-between mt-4">
                      <button
                        onClick={() => setCurrentQuestion((q) => Math.max(0, q - 1))}
                        disabled={currentQuestion === 0}
                        className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-500 hover:text-indigo-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                      </button>
                      {currentQuestion < selectedTopic.questions.length - 1 ? (
                        <button
                          onClick={() => setCurrentQuestion((q) => q + 1)}
                          className="flex items-center gap-1 px-4 py-2 bg-indigo-500 text-white text-sm font-medium rounded-lg hover:bg-indigo-600 transition-colors"
                        >
                          Next
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => setStep(2)}
                          disabled={!allMindWebDone}
                          className="flex items-center gap-1 px-4 py-2 bg-indigo-500 text-white text-sm font-medium rounded-lg hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          Continue to Word Bank
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Completed Answers Summary */}
                {Object.keys(mindWebAnswers).filter((k) => mindWebAnswers[k].trim()).length > 0 && (
                  <div className="max-w-xl mx-auto mt-6">
                    <h3 className="text-sm font-semibold text-gray-500 mb-3">Your Mind Web So Far</h3>
                    <div className="grid gap-2">
                      {selectedTopic.mindWebCategories.map((cat) => {
                        const answer = mindWebAnswers[cat];
                        if (!answer?.trim()) return null;
                        return (
                          <div
                            key={cat}
                            className="flex items-start gap-2 p-3 bg-green-50 rounded-lg border border-green-100"
                          >
                            <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                            <div>
                              <span className="text-xs font-semibold text-green-700">{cat}:</span>
                              <p className="text-sm text-green-800">{answer}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ── STEP 2: Word Bank ── */}
          {step === 2 && selectedTopic && (
            <motion.div key="step2" {...fadeSlide} transition={{ duration: 0.3 }}>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Word Bank & Phrases</h2>
                <p className="text-gray-500">
                  Here are some helpful words and phrases to include in your writing!
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
                {/* Words */}
                <Card className="border-2 border-purple-100">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-500" />
                      Useful Words
                    </CardTitle>
                    <CardDescription>Try to use these words in your writing</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {selectedTopic.wordBank.map((word) => (
                        <Badge key={word} variant="secondary" className="text-sm px-3 py-1 bg-purple-50 text-purple-700 border-purple-200">
                          {word}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Phrases */}
                <Card className="border-2 border-sky-100">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-sky-500" />
                      Helpful Phrases
                    </CardTitle>
                    <CardDescription>These phrases can make your writing stronger</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {selectedTopic.phraseBank.map((phrase) => (
                        <div
                          key={phrase}
                          className="flex items-center gap-2 px-3 py-2 bg-sky-50 rounded-lg text-sm text-sky-700 border border-sky-100"
                        >
                          <Star className="w-3 h-3 text-sky-400 shrink-0" />
                          {phrase}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Mind Web Summary */}
              <Card className="max-w-3xl mx-auto mt-6 border-2 border-green-100">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-green-500" />
                    Your Ideas from the Mind Web
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {selectedTopic.mindWebCategories.map((cat) => (
                      <div key={cat} className="p-3 bg-green-50 rounded-lg border border-green-100">
                        <span className="text-xs font-semibold text-green-600">{cat}</span>
                        <p className="text-sm text-green-800 mt-1">{mindWebAnswers[cat]}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-center mt-8 gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-500 hover:text-indigo-600 border border-gray-200 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back to Mind Web
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex items-center gap-1 px-6 py-2 bg-indigo-500 text-white text-sm font-medium rounded-lg hover:bg-indigo-600 transition-colors"
                >
                  Start Writing!
                  <PencilLine className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ── STEP 3: Writing ── */}
          {step === 3 && selectedTopic && (
            <motion.div key="step3" {...fadeSlide} transition={{ duration: 0.3 }}>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Write Your Essay</h2>
                <p className="text-gray-500">
                  Write one paragraph at a time. Use the sentence starters to help you begin!
                </p>
              </div>

              <div className="max-w-3xl mx-auto space-y-6">
                {selectedTopic.paragraphPlan.map((para, idx) => {
                  const starters = selectedTopic.sentenceStarters[para.name] ?? [];
                  return (
                    <Card key={para.name} className="border-2 border-indigo-50 hover:border-indigo-100 transition-colors">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base">
                            <span className="text-indigo-500 mr-2">#{idx + 1}</span>
                            {para.name}
                          </CardTitle>
                          {(paragraphDrafts[para.name] ?? "").trim() && (
                            <Badge className="bg-green-100 text-green-700 border-green-200">
                              <Check className="w-3 h-3 mr-1" />
                              Done
                            </Badge>
                          )}
                        </div>
                        <CardDescription>{para.purpose}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        {/* Sentence Starters */}
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-gray-500 mb-2">
                            Try starting with one of these:
                          </p>
                          <div className="space-y-1">
                            {starters.map((starter) => (
                              <button
                                key={starter}
                                onClick={() => {
                                  const current = paragraphDrafts[para.name] ?? "";
                                  if (!current.includes(starter)) {
                                    handleParagraphDraft(
                                      para.name,
                                      current ? current + " " + starter : starter
                                    );
                                  }
                                }}
                                className="block w-full text-left px-3 py-2 bg-indigo-50 hover:bg-indigo-100 rounded-lg text-sm text-indigo-700 transition-colors"
                              >
                                <span className="text-indigo-400 mr-1">&ldquo;</span>
                                {starter}
                                <span className="text-indigo-400 ml-1">&rdquo;</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <textarea
                          className="w-full h-32 p-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 resize-none"
                          placeholder={`Write your ${para.name.toLowerCase()} here...`}
                          value={paragraphDrafts[para.name] ?? ""}
                          onChange={(e) => handleParagraphDraft(para.name, e.target.value)}
                        />
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Quick reference sidebar */}
              <div className="max-w-3xl mx-auto mt-6">
                <details className="group">
                  <summary className="cursor-pointer text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    Show Word Bank & Mind Web (Quick Reference)
                  </summary>
                  <div className="mt-3 grid gap-4 md:grid-cols-2">
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                      <p className="text-xs font-semibold text-purple-600 mb-2">Words & Phrases</p>
                      <div className="flex flex-wrap gap-1">
                        {[...selectedTopic.wordBank, ...selectedTopic.phraseBank].map((w) => (
                          <span key={w} className="text-xs px-2 py-1 bg-white rounded-full text-purple-600 border border-purple-200">
                            {w}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                      <p className="text-xs font-semibold text-green-600 mb-2">Your Ideas</p>
                      {selectedTopic.mindWebCategories.map((cat) => (
                        <p key={cat} className="text-xs text-green-700 mb-1">
                          <strong>{cat}:</strong> {mindWebAnswers[cat]}
                        </p>
                      ))}
                    </div>
                  </div>
                </details>
              </div>

              <div className="flex justify-center mt-8 gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-500 hover:text-indigo-600 border border-gray-200 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back to Word Bank
                </button>
                <button
                  onClick={() => setStep(4)}
                  disabled={!allParagraphsDone}
                  className="flex items-center gap-1 px-6 py-2 bg-indigo-500 text-white text-sm font-medium rounded-lg hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Review My Essay
                  <ListChecks className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ── STEP 4: Review ── */}
          {step === 4 && selectedTopic && (
            <motion.div key="step4" {...fadeSlide} transition={{ duration: 0.3 }}>
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full text-green-700 text-sm font-medium mb-4">
                  <Check className="w-4 h-4" />
                  Great job! Your essay is complete!
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedTopic.title}</h2>
                <Badge className={genreColors[selectedTopic.genre] ?? ""}>
                  {selectedTopic.genre}
                </Badge>
              </div>

              {/* Final Essay */}
              <Card className="max-w-3xl mx-auto border-2 border-green-100">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-green-600" />
                    Your Final Essay
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    {selectedTopic.paragraphPlan.map((para) => (
                      <div key={para.name} className="mb-6">
                        <p className="text-xs font-semibold text-gray-400 mb-1">{para.name}</p>
                        <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                          {paragraphDrafts[para.name]}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Checklist */}
              <Card className="max-w-3xl mx-auto mt-6 border-2 border-amber-100">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <ListChecks className="w-5 h-5 text-amber-500" />
                    Writing Checklist
                  </CardTitle>
                  <CardDescription>Review your essay with these questions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      "Does my introduction tell the reader what the essay is about?",
                      "Did I use some of the words and phrases from the word bank?",
                      "Do my body paragraphs have details and examples?",
                      "Does my conclusion wrap up my ideas?",
                      "Did I check my spelling and punctuation?",
                    ].map((item) => (
                      <label key={item} className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          className="mt-1 w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-gray-600 group-hover:text-gray-900">{item}</span>
                      </label>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-center mt-8 gap-3">
                <button
                  onClick={() => setStep(3)}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-500 hover:text-indigo-600 border border-gray-200 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Edit My Essay
                </button>
                <button
                  onClick={resetAll}
                  className="flex items-center gap-1 px-6 py-2 bg-indigo-500 text-white text-sm font-medium rounded-lg hover:bg-indigo-600 transition-colors"
                >
                  <RefreshCcw className="w-4 h-4" />
                  Write Another Essay
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
