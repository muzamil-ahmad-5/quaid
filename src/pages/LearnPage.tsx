import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { PageHero, usePageTitle } from '../components/PageHero';
import { SourceBadge } from '../components/SourceBadge';
import { QUIZ_QUESTIONS } from '../data/documents';

const LESSONS = [
  {
    num: '01',
    title: 'Deliberation Before Commitment',
    lesson:
      'In October 1937 at Lucknow, Jinnah urged colleagues to think carefully before choosing a course—and then uphold it collectively without wavering.',
    ref: 'SPEECH-003',
  },
  {
    num: '02',
    title: 'Constitutional Discipline',
    lesson:
      'Trained at Lincoln’s Inn (1893–1896), Jinnah pursued change through legal argument, parliamentary debate, and respect for institutional oaths.',
    ref: 'SPEECH-009',
  },
  {
    num: '03',
    title: 'Scientific & Character Education',
    lesson:
      'His November 1947 Educational Conference message combined scientific and technical training with integrity, honor, and civic responsibility.',
    ref: 'SPEECH-004',
  },
  {
    num: '04',
    title: 'Equal Civic Belonging',
    lesson:
      'On 11 August 1947, he affirmed freedom of worship and equal rights, privileges, and obligations for every citizen of Pakistan.',
    ref: 'SPEECH-001',
  },
];

export function LearnPage() {
  usePageTitle(
    'Learn from the Quaid & Historical Quiz',
    'Student learning hub featuring historical leadership lessons and an interactive source-verified quiz about Quaid-e-Azam Muhammad Ali Jinnah.'
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = QUIZ_QUESTIONS[currentIndex];
  const answered = selectedOption !== null;

  const choose = (idx: number) => {
    if (answered) return;
    setSelectedOption(idx);
    if (idx === current.correctIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (currentIndex + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div>
      <PageHero
        eyebrow="Student Learning Hub"
        title="Learn from the Quaid"
        subtitle="Key historical principles distilled from verified archival records—paired with an interactive knowledge quiz where every answer cites its primary source."
        meta="4 Core Lessons · 8 Verified Quiz Questions"
      />

      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-10">
        {/* LESSONS */}
        <div className="mb-16">
          <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#9B7D42]">
            <BookOpen className="h-4 w-4" />
            <span>Leadership Principles for Students</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {LESSONS.map((l) => (
              <div
                key={l.num}
                className="flex flex-col justify-between rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-6 shadow-sm"
              >
                <div>
                  <span className="font-serif text-2xl text-[#C5A15B]">{l.num}</span>
                  <h2 className="mt-2 font-serif text-xl font-medium text-[#10291F]">
                    {l.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#101813]/78">{l.lesson}</p>
                </div>
                <SourceBadge ids={[l.ref]} className="mt-4" />
              </div>
            ))}
          </div>
        </div>

        {/* INTERACTIVE QUIZ */}
        <div className="rounded-sm border border-[#C5A15B]/45 bg-[#FFFFFF] p-7 shadow-md sm:p-10">
          {finished ? (
            <div className="mx-auto max-w-lg text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#10291F] text-[#D9BE83]">
                <Award className="h-8 w-8" />
              </div>
              <h2 className="mt-5 font-serif text-3xl font-medium text-[#10291F]">
                Quiz Complete
              </h2>
              <p className="mt-3 text-base text-[#101813]/75">
                You scored{' '}
                <span className="font-serif text-2xl font-semibold text-[#9B7D42]">
                  {score} / {QUIZ_QUESTIONS.length}
                </span>{' '}
                ({Math.round((score / QUIZ_QUESTIONS.length) * 100)}%).
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#101813]/70">
                {score === QUIZ_QUESTIONS.length
                  ? 'Outstanding mastery of verified historical facts and founding speeches.'
                  : score >= 5
                  ? 'Strong historical command. Review the biography and speeches to strengthen any missed dates.'
                  : 'Good beginning—explore the Interactive Timeline and Sources Library to deepen your understanding.'}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={restart}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#10291F] px-6 py-3 text-sm font-semibold text-[#F5F1E8] hover:bg-[#173A2C]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Restart Quiz</span>
                </button>
                <Link
                  to="/sources"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#C5A15B] px-6 py-3 text-sm font-semibold text-[#10291F] hover:bg-[#C5A15B]/15"
                >
                  <span>Review Sources</span>
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#10291F]/10 pb-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9B7D42]">
                    Historical Knowledge Quiz · {current.topic}
                  </div>
                  <div className="mt-1 text-xs text-[#101813]/60">
                    Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}
                  </div>
                </div>
                <div className="rounded-sm bg-[#10291F] px-3 py-1.5 text-xs font-semibold text-[#D9BE83]">
                  Score: {score}
                </div>
              </div>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#10291F]/10">
                <div
                  className="h-full bg-[#C5A15B] transition-all duration-300"
                  style={{
                    width: `${((currentIndex + (answered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%`,
                  }}
                />
              </div>

              <h2 className="mt-7 font-serif text-2xl font-medium leading-snug text-[#10291F] sm:text-3xl">
                {current.question}
              </h2>

              <div className="mt-6 grid gap-3">
                {current.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === current.correctIndex;
                  let classes =
                    'border-[#10291F]/18 bg-[#FBF9F4] text-[#101813] hover:border-[#C5A15B]';
                  if (answered) {
                    if (isCorrect) classes = 'border-emerald-700 bg-emerald-50 text-emerald-950';
                    else if (isSelected) classes = 'border-red-700 bg-red-50 text-red-950';
                    else classes = 'border-[#10291F]/10 bg-[#FBF9F4]/60 text-[#101813]/55';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => choose(idx)}
                      disabled={answered}
                      className={`flex items-center justify-between gap-3 rounded-sm border p-4 text-left text-sm font-medium transition-colors ${classes}`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
                      )}
                      {answered && isSelected && !isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-red-700" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="mt-6 rounded-sm border border-[#C5A15B]/40 bg-[#FBF9F4] p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9B7D42]">
                    {selectedOption === current.correctIndex ? 'Correct' : 'Historical Explanation'}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#101813]/82">
                    {current.explanation}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <SourceBadge ids={[current.sourceId]} />
                    <button
                      type="button"
                      onClick={next}
                      className="rounded-sm bg-[#10291F] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F1E8] hover:bg-[#173A2C]"
                    >
                      {currentIndex + 1 >= QUIZ_QUESTIONS.length ? 'View Final Score' : 'Next Question →'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
