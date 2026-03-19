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
  Loader2,
  AlertCircle,
  ArrowRight,
  Trophy,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { topicLibrary, Topic } from "@/data/topics";
import { checkGrammar, GrammarIssue } from "@/data/grammar";

/* ───── Step definitions ───── */
const STEPS = [
  { label: "Choose a Topic", icon: BookOpen },
  { label: "Mind Web", icon: Lightbulb },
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

/* ───── AI Review types ───── */
interface GrammarFix {
  original: string;
  corrected: string;
  explanation: string;
  explanationKo: string;
}

interface BetterExpression {
  original: string;
  suggestion: string;
  reason: string;
  reasonKo: string;
}

interface AIReview {
  grammarFixes: GrammarFix[];
  betterExpressions: BetterExpression[];
  overallFeedback: string;
  overallFeedbackKo: string;
  score: number;
}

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
  const [aiReview, setAiReview] = useState<AIReview | null>(null);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [basicReview, setBasicReview] = useState<GrammarIssue[] | null>(null);

  /* ── Progress calculation ── */
  const progressPercent = useMemo(() => {
    if (step === 0) return 0;
    if (step === 3) return 100;
    return ((step) / 3) * 100;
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
    setAiReview(null);
    setReviewError(null);
    setBasicReview(null);
  }

  async function requestAIReview() {
    if (!selectedTopic) return;
    setReviewLoading(true);
    setReviewError(null);
    try {
      const essay = selectedTopic.paragraphPlan
        .map((p) => paragraphDrafts[p.name] ?? "")
        .join("\n\n");
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ essay, topic: selectedTopic.title }),
      });
      if (!res.ok) throw new Error("Failed to get AI review");
      const data: AIReview = await res.json();
      setAiReview(data);
    } catch {
      setReviewError("AI 리뷰를 가져오지 못했습니다. 다시 시도해 주세요.");
    } finally {
      setReviewLoading(false);
    }
  }

  function runBasicReview() {
    if (!selectedTopic) return;
    const essay = selectedTopic.paragraphPlan
      .map((p) => paragraphDrafts[p.name] ?? "")
      .join("\n\n");
    const issues = checkGrammar(essay);
    setBasicReview(issues);
    setAiReview(null);
    setReviewError(null);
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
                          Start Writing!
                          <PencilLine className="w-4 h-4" />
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

          {/* ── STEP 2: Writing (with Word Bank at top) ── */}
          {step === 2 && selectedTopic && (
            <motion.div key="step2" {...fadeSlide} transition={{ duration: 0.3 }}>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Write Your Essay</h2>
                <p className="text-gray-500">
                  Use the words and phrases below to help you write!
                </p>
              </div>

              {/* Word Bank & Phrases at top */}
              <div className="grid gap-4 md:grid-cols-2 max-w-3xl mx-auto mb-8">
                {/* Words */}
                <Card className="border-2 border-purple-100">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-500" />
                      Useful Words
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {selectedTopic.wordBank.map((word) => (
                        <Badge key={word.en} variant="secondary" className="text-sm px-3 py-1 bg-purple-50 text-purple-700 border-purple-200">
                          {word.en}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Phrases */}
                <Card className="border-2 border-sky-100">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Star className="w-5 h-5 text-sky-500" />
                      Helpful Phrases
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {selectedTopic.phraseBank.map((phrase) => (
                        <Badge key={phrase.en} variant="secondary" className="text-sm px-3 py-1 bg-sky-50 text-sky-700 border-sky-200">
                          {phrase.en}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Paragraph Writing */}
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
                  disabled={!allParagraphsDone}
                  className="flex items-center gap-1 px-6 py-2 bg-indigo-500 text-white text-sm font-medium rounded-lg hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Review My Essay
                  <ListChecks className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ── STEP 3: Review ── */}
          {step === 3 && selectedTopic && (
            <motion.div key="step3" {...fadeSlide} transition={{ duration: 0.3 }}>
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

              {/* Review Options */}
              {!aiReview && !basicReview && !reviewLoading && (
                <div className="max-w-3xl mx-auto mt-6 grid gap-4 sm:grid-cols-2">
                  <button
                    onClick={runBasicReview}
                    className="flex flex-col items-center gap-2 p-5 bg-white border-2 border-indigo-200 rounded-xl hover:border-indigo-400 hover:shadow-md transition-all group"
                  >
                    <ListChecks className="w-7 h-7 text-indigo-500 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-semibold text-gray-800">Basic Check</span>
                    <span className="text-xs text-gray-400">기본 문법 검사 (오프라인)</span>
                  </button>
                  <button
                    onClick={requestAIReview}
                    className="flex flex-col items-center gap-2 p-5 bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-xl hover:border-purple-400 hover:shadow-md transition-all group"
                  >
                    <Sparkles className="w-7 h-7 text-purple-500 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-semibold text-gray-800">AI Writing Coach</span>
                    <span className="text-xs text-gray-400">AI 문법 교정 + 표현 제안 (API 필요)</span>
                  </button>
                </div>
              )}

              {/* AI Loading */}
              {reviewLoading && (
                <Card className="max-w-3xl mx-auto mt-6 border-2 border-purple-100">
                  <CardContent className="py-12">
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
                      <p className="text-sm font-medium text-purple-600">AI Writing Coach is reading your essay...</p>
                      <p className="text-xs text-gray-400">AI 라이팅 코치가 에세이를 읽고 있어요...</p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* AI Error */}
              {reviewError && (
                <Card className="max-w-3xl mx-auto mt-6 border-2 border-red-100">
                  <CardContent className="py-6">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                      <p className="text-sm text-red-600">{reviewError}</p>
                      <button
                        onClick={requestAIReview}
                        className="ml-auto px-4 py-1.5 text-xs font-medium bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                      >
                        Retry
                      </button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* AI Review Results */}
              {aiReview && (
                <div className="max-w-3xl mx-auto mt-6 space-y-6">
                  {/* Score */}
                  <Card className="border-2 border-indigo-100">
                    <CardContent className="py-6">
                      <div className="flex items-center gap-6">
                        <div className="relative w-20 h-20 shrink-0">
                          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                            <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                            <circle
                              cx="18" cy="18" r="15.5" fill="none"
                              stroke={aiReview.score >= 80 ? "#22c55e" : aiReview.score >= 60 ? "#f59e0b" : "#ef4444"}
                              strokeWidth="3"
                              strokeDasharray={`${(aiReview.score / 100) * 97.4} 97.4`}
                              strokeLinecap="round"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-xl font-bold text-gray-800">{aiReview.score}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Trophy className="w-5 h-5 text-amber-500" />
                            <h3 className="font-bold text-gray-900">Your Score</h3>
                          </div>
                          <p className="text-sm text-gray-700">{aiReview.overallFeedback}</p>
                          <p className="text-sm text-gray-500 mt-1">{aiReview.overallFeedbackKo}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Grammar Fixes */}
                  {aiReview.grammarFixes.length > 0 && (
                    <Card className="border-2 border-red-100">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <AlertCircle className="w-5 h-5 text-red-500" />
                          Grammar Corrections
                          <Badge className="bg-red-100 text-red-700 border-red-200 ml-1">
                            {aiReview.grammarFixes.length}
                          </Badge>
                        </CardTitle>
                        <CardDescription>Here are some grammar fixes for your essay / 문법 교정 사항이에요</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {aiReview.grammarFixes.map((fix, i) => (
                            <div key={i} className="p-3 bg-red-50 rounded-lg border border-red-100">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-sm line-through text-red-400">{fix.original}</span>
                                <ArrowRight className="w-4 h-4 text-gray-400 shrink-0" />
                                <span className="text-sm font-semibold text-green-700">{fix.corrected}</span>
                              </div>
                              <p className="text-xs text-gray-600">{fix.explanation}</p>
                              <p className="text-xs text-gray-400">{fix.explanationKo}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Better Expressions */}
                  {aiReview.betterExpressions.length > 0 && (
                    <Card className="border-2 border-purple-100">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-purple-500" />
                          Better Expressions
                          <Badge className="bg-purple-100 text-purple-700 border-purple-200 ml-1">
                            {aiReview.betterExpressions.length}
                          </Badge>
                        </CardTitle>
                        <CardDescription>Try these to make your writing even better! / 더 좋은 표현을 써 봐요!</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {aiReview.betterExpressions.map((expr, i) => (
                            <div key={i} className="p-3 bg-purple-50 rounded-lg border border-purple-100">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-sm text-gray-500">{expr.original}</span>
                                <ArrowRight className="w-4 h-4 text-gray-400 shrink-0" />
                                <span className="text-sm font-semibold text-purple-700">{expr.suggestion}</span>
                              </div>
                              <p className="text-xs text-gray-600">{expr.reason}</p>
                              <p className="text-xs text-gray-400">{expr.reasonKo}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* No issues found */}
                  {aiReview.grammarFixes.length === 0 && (
                    <Card className="border-2 border-green-100">
                      <CardContent className="py-6">
                        <div className="flex items-center gap-3">
                          <Check className="w-6 h-6 text-green-500" />
                          <div>
                            <p className="text-sm font-medium text-green-700">No grammar mistakes found! Great job!</p>
                            <p className="text-xs text-green-500">문법 실수가 없어요! 잘했어요!</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Back / Retry buttons */}
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={() => { setAiReview(null); setReviewError(null); }}
                      className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Other Options
                    </button>
                    <button
                      onClick={requestAIReview}
                      className="flex items-center gap-1 text-sm text-purple-500 hover:text-purple-700 transition-colors"
                    >
                      <RefreshCcw className="w-4 h-4" />
                      Review Again
                    </button>
                  </div>
                </div>
              )}

              {/* Basic Review Results */}
              {basicReview && (
                <div className="max-w-3xl mx-auto mt-6 space-y-6">
                  {basicReview.length > 0 ? (
                    <Card className="border-2 border-amber-100">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-500" />
                          Grammar Check Results
                          <Badge className="bg-amber-100 text-amber-700 border-amber-200 ml-1">
                            {basicReview.length}
                          </Badge>
                        </CardTitle>
                        <CardDescription>
                          Basic grammar issues found / 기본 문법 검사 결과예요
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {basicReview.map((issue, i) => (
                            <div key={i} className="p-3 bg-amber-50 rounded-lg border border-amber-100">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-sm line-through text-red-400">{issue.original}</span>
                                <ArrowRight className="w-4 h-4 text-gray-400 shrink-0" />
                                <span className="text-sm font-semibold text-green-700">{issue.suggestion}</span>
                              </div>
                              <p className="text-xs text-gray-600">{issue.rule}</p>
                              <p className="text-xs text-gray-400">{issue.ruleKo}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="border-2 border-green-100">
                      <CardContent className="py-6">
                        <div className="flex items-center gap-3">
                          <Check className="w-6 h-6 text-green-500" />
                          <div>
                            <p className="text-sm font-medium text-green-700">No basic grammar issues found! Great job!</p>
                            <p className="text-xs text-green-500">기본 문법 문제가 없어요! 잘했어요!</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="flex justify-center gap-4">
                    <button
                      onClick={() => setBasicReview(null)}
                      className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Other Options
                    </button>
                    <button
                      onClick={runBasicReview}
                      className="flex items-center gap-1 text-sm text-indigo-500 hover:text-indigo-700 transition-colors"
                    >
                      <RefreshCcw className="w-4 h-4" />
                      Check Again
                    </button>
                  </div>
                </div>
              )}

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
                  onClick={() => setStep(2)}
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
