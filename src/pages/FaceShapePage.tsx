import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Palette,
  RotateCcw,
  Smile,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  FACE_SHAPE_PROFILES,
  FACE_SHAPE_QUESTIONS,
} from '../data/analysisData';
import { evaluateFaceShape } from '../utils/ruleEngine';
import { FaceShapeIllustration } from '../components/Illustrations';
import type { FaceShape } from '../types';

export const FaceShapePage: React.FC = () => {
  const { user, navigate, updateFaceShapeResult } = useApp();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<FaceShape | null>(
    user?.faceShape || null
  );
  const [isQuizMode, setIsQuizMode] = useState<boolean>(!user?.faceShape);

  const currentQuestion = FACE_SHAPE_QUESTIONS[step];
  const totalSteps = FACE_SHAPE_QUESTIONS.length;
  const selectedOption = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
  };

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep((s) => s + 1);
    } else {
      const evaluated = evaluateFaceShape(answers);
      setResult(evaluated.faceShape);
      updateFaceShapeResult(evaluated.faceShape);
      setIsQuizMode(false);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setStep(0);
    setIsQuizMode(true);
  };

  const profile = result ? FACE_SHAPE_PROFILES[result] : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-cocoa">
          Analisis Bentuk Wajah
        </h1>
        <p className="text-sm text-cocoaMuted">
          Jawab 5 pertanyaan singkat untuk mengetahui bentuk wajah dan teknik
          makeup yang paling pas.
        </p>
      </div>

      {isQuizMode ? (
        <div className="bg-white rounded-3xl border border-pastelPink shadow-soft p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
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

          <div className="space-y-1.5">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-cocoa">
              {currentQuestion.question}
            </h2>
            <p className="text-sm text-cocoaMuted">{currentQuestion.subtitle}</p>
          </div>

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
                {step === totalSteps - 1 ? 'Lihat Bentuk Wajah' : 'Lanjut'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        profile && (
          <div className="space-y-6">
            {/* Kartu Visual Hasil */}
            <div className="bg-white rounded-3xl border border-pastelPink shadow-soft p-6 sm:p-8 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
              <div className="md:col-span-1">
                <FaceShapeIllustration shape={profile.shape} />
              </div>

              <div className="md:col-span-3 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pastelPinkLight text-xs font-semibold text-dustyRoseDark">
                      <Smile className="w-3.5 h-3.5" />
                      <span>Hasil Bentuk Wajah</span>
                    </span>
                    <h2 className="font-display text-3xl font-bold text-cocoa mt-1.5">
                      Wajah {profile.shape}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl border border-pastelPink text-sm font-semibold text-cocoa hover:bg-pastelPinkLight"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Ulangi</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('rekomendasi-makeup')}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-2xl bg-dustyRose hover:bg-dustyRoseDark text-white text-sm font-semibold"
                    >
                      <Palette className="w-4 h-4" />
                      <span>Rekomendasi Makeup</span>
                    </button>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-cocoaMuted">
                  {profile.summary}
                </p>

                <div className="bg-beigeLight rounded-2xl p-4">
                  <p className="text-xs font-semibold text-cocoa mb-2">
                    Karakteristik Bentuk Wajah {profile.shape}:
                  </p>
                  <ul className="space-y-1.5">
                    {profile.characteristics.map((char) => (
                      <li
                        key={char}
                        className="flex items-start gap-2 text-sm text-cocoaMuted"
                      >
                        <CheckCircle2 className="w-4 h-4 text-dustyRose shrink-0 mt-0.5" />
                        <span>{char}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Teknik Makeup yang Sesuai */}
            <div className="bg-white rounded-3xl border border-pastelPink p-6 shadow-soft space-y-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-cocoa">
                  Teknik Makeup yang Sesuai untuk Wajah {profile.shape}
                </h3>
                <p className="text-sm text-cocoaMuted mt-0.5">
                  Fokus utama: {profile.makeupGoal}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(profile.techniques).map(([category, tip]) => (
                  <div
                    key={category}
                    className="bg-pastelPinkLight/60 rounded-2xl p-4 border border-pastelPink/60"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-dustyRoseDark mb-1">
                      {category}
                    </p>
                    <p className="text-sm text-cocoa leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};
