import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  SKIN_TYPE_DETAILS,
  SKIN_TYPE_QUESTIONS,
} from '../data/analysisData';
import { evaluateSkinType } from '../utils/ruleEngine';
import type { SkinType } from '../types';

export const SkinAnalysisPage: React.FC = () => {
  const { user, navigate, updateSkinTypeResult } = useApp();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<SkinType | null>(user?.skinType || null);
  const [isQuizMode, setIsQuizMode] = useState<boolean>(!user?.skinType);

  const currentQuestion = SKIN_TYPE_QUESTIONS[step];
  const totalSteps = SKIN_TYPE_QUESTIONS.length;
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
  };

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep((s) => s + 1);
    } else {
      const evaluated = evaluateSkinType(answers);
      setResult(evaluated.skinType);
      updateSkinTypeResult(evaluated.skinType);
      setIsQuizMode(false);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setStep(0);
    setIsQuizMode(true);
  };

  const detail = result ? SKIN_TYPE_DETAILS[result] : null;

  return (
    <div className="space-y-6">
      {/* Sub-navigasi Analisis Kulit */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-cocoa">
            Analisis Kulit
          </h1>
          <p className="text-sm text-cocoaMuted">
            Kenali jenis kulitmu dengan kuesioner interaktif berbasis aturan.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-full bg-white border border-pastelPink">
          <button
            type="button"
            onClick={() => navigate('analisis-kulit')}
            className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-pastelPink text-cocoa"
          >
            Jenis Kulit
          </button>
          <button
            type="button"
            onClick={() => navigate('permasalahan-kulit')}
            className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-cocoaMuted hover:text-cocoa"
          >
            Permasalahan Kulit
          </button>
        </div>
      </div>

      {isQuizMode ? (
        <div className="bg-white rounded-3xl border border-pastelPink shadow-soft p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-cocoaMuted">
              <span>
                Pertanyaan {step + 1} dari {totalSteps}
              </span>
              <span>{Math.round(((step + 1) / totalSteps) * 100)}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-pastelPinkLight overflow-hidden">
              <div
                className="h-full bg-dustyRose rounded-full transition-all duration-300"
                style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Pertanyaan */}
          <div className="space-y-1.5">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-cocoa">
              {currentQuestion.question}
            </h2>
            <p className="text-sm text-cocoaMuted">{currentQuestion.subtitle}</p>
          </div>

          {/* Pilihan Jawaban */}
          <div className="grid grid-cols-1 gap-3">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(opt.id)}
                  className={`text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'border-dustyRose bg-pastelPinkLight text-cocoa shadow-sm'
                      : 'border-pastelPink/60 bg-white hover:border-dustyRose/50 hover:bg-beigeLight/50 text-cocoa'
                  }`}
                >
                  <span className="text-sm sm:text-base font-medium">
                    {opt.label}
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'border-dustyRose bg-dustyRose text-white'
                        : 'border-pastelPink'
                    }`}
                  >
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigasi Pertanyaan */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border border-pastelPink text-sm font-medium text-cocoa disabled:opacity-40 hover:bg-beigeLight"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              disabled={!selectedOption}
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-dustyRose hover:bg-dustyRoseDark text-white text-sm font-semibold disabled:opacity-40 transition-colors"
            >
              <span>
                {step === totalSteps - 1 ? 'Lihat Hasil Analisis' : 'Lanjut'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        detail && (
          <div className="space-y-6">
            {/* Hasil Utama */}
            <div className="bg-gradient-to-br from-pastelPink/70 via-white to-beige rounded-3xl border border-pastelPink p-6 sm:p-8 shadow-soft">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-xs font-semibold text-dustyRoseDark">
                    <Droplets className="w-3.5 h-3.5" />
                    <span>Hasil Analisis Jenis Kulit</span>
                  </span>
                  <h2 className="font-display text-3xl font-bold text-cocoa">
                    {detail.type}
                  </h2>
                  <p className="text-sm sm:text-base text-cocoaMuted max-w-2xl">
                    {detail.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-pastelPink text-sm font-semibold text-cocoa hover:bg-pastelPinkLight"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Ulangi Analisis</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('rekomendasi-skincare')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-dustyRose hover:bg-dustyRoseDark text-white text-sm font-semibold"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Lihat Rekomendasi Skincare</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Karakteristik & Kebutuhan */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white rounded-3xl border border-pastelPink/70 p-6 shadow-soft space-y-3">
                <h3 className="font-display text-xl font-semibold text-cocoa">
                  Karakteristik Jenis Kulit
                </h3>
                <ul className="space-y-2.5">
                  {detail.characteristics.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-cocoaMuted"
                    >
                      <CheckCircle2 className="w-4 h-4 text-dustyRose shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl border border-pastelPink/70 p-6 shadow-soft space-y-3">
                <h3 className="font-display text-xl font-semibold text-cocoa">
                  Kebutuhan Perawatan Kulit
                </h3>
                <ul className="space-y-2.5">
                  {detail.careNeeds.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-cocoaMuted"
                    >
                      <Sparkles className="w-4 h-4 text-dustyRose shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Saran Rutinitas Pagi & Malam */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-beigeLight rounded-3xl border border-pastelPink/60 p-6 space-y-3">
                <h3 className="font-display text-xl font-semibold text-cocoa flex items-center gap-2">
                  <Sun className="w-5 h-5 text-amber-500" />
                  <span>Saran Rutinitas Pagi</span>
                </h3>
                <ol className="space-y-2">
                  {detail.morningRoutine.map((stepText, idx) => (
                    <li
                      key={stepText}
                      className="flex items-start gap-3 text-sm text-cocoa"
                    >
                      <span className="w-6 h-6 rounded-full bg-white text-dustyRoseDark font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{stepText}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-pastelPinkLight rounded-3xl border border-pastelPink/60 p-6 space-y-3">
                <h3 className="font-display text-xl font-semibold text-cocoa flex items-center gap-2">
                  <Moon className="w-5 h-5 text-dustyRoseDark" />
                  <span>Saran Rutinitas Malam</span>
                </h3>
                <ol className="space-y-2">
                  {detail.nightRoutine.map((stepText, idx) => (
                    <li
                      key={stepText}
                      className="flex items-start gap-3 text-sm text-cocoa"
                    >
                      <span className="w-6 h-6 rounded-full bg-white text-dustyRoseDark font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{stepText}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};
