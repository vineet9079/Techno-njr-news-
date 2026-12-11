import React, { useState } from 'react';
import { Gamepad2, CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import { INITIAL_GAMES_DATA } from '../data/seedData';
import { useAppStore } from '../hooks/useAppStore';

export default function GamesZonePage() {
  const { recordGameScore, quizScores } = useAppStore();
  const [mode, setMode] = useState('quiz'); // quiz | scramble | riddles

  // Quiz state
  const [qIdx, setQIdx] = useState(0);
  const [qSelected, setQSelected] = useState(null);
  const [qScore, setQScore] = useState(0);
  const [qDone, setQDone] = useState(false);

  // Scramble state
  const [sIdx, setSIdx] = useState(0);
  const [sInput, setSInput] = useState('');
  const [sFeedback, setSFeedback] = useState(null);
  const [sScore, setSScore] = useState(0);
  const [sDone, setSDone] = useState(false);

  // Riddles state
  const [rIdx, setRIdx] = useState(0);
  const [rInput, setRInput] = useState('');
  const [rFeedback, setRFeedback] = useState(null);
  const [rScore, setRScore] = useState(0);
  const [rDone, setRDone] = useState(false);

  const quizList = INITIAL_GAMES_DATA.quiz;
  const scrambles = INITIAL_GAMES_DATA.scrambles;
  const riddles = INITIAL_GAMES_DATA.riddles;

  const handleQuizPick = (optIdx) => {
    if (qSelected !== null) return;
    setQSelected(optIdx);
    if (optIdx === quizList[qIdx].correctIndex) {
      setQScore((s) => s + 1);
    }
  };

  const nextQuiz = () => {
    if (qIdx + 1 >= quizList.length) {
      setQDone(true);
      recordGameScore('News Quiz', qScore, quizList.length);
    } else {
      setQIdx((i) => i + 1);
      setQSelected(null);
    }
  };

  const resetQuiz = () => {
    setQIdx(0);
    setQSelected(null);
    setQScore(0);
    setQDone(false);
  };

  const checkScramble = (e) => {
    e.preventDefault();
    const correct = sInput.trim().toUpperCase() === scrambles[sIdx].answer;
    setSFeedback(correct ? 'correct' : 'wrong');
    if (correct) setSScore((s) => s + 1);
  };

  const nextScramble = () => {
    if (sIdx + 1 >= scrambles.length) {
      setSDone(true);
      recordGameScore('Word Scramble', sScore, scrambles.length);
    } else {
      setSIdx((i) => i + 1);
      setSInput('');
      setSFeedback(null);
    }
  };

  const checkRiddle = (e) => {
    e.preventDefault();
    const val = rInput.trim().toLowerCase();
    const ok = riddles[rIdx].accepted.some((a) => val.includes(a));
    setRFeedback(ok ? 'correct' : 'wrong');
    if (ok) setRScore((s) => s + 1);
  };

  const nextRiddle = () => {
    if (rIdx + 1 >= riddles.length) {
      setRDone(true);
      recordGameScore('Campus Riddles', rScore, riddles.length);
    } else {
      setRIdx((i) => i + 1);
      setRInput('');
      setRFeedback(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-navy/15 pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta inline-flex items-center gap-1.5">
            <Gamepad2 className="w-4 h-4" /> Campus Interactive Desk
          </span>
          <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Games Zone</h1>
          <p className="text-sm text-ink/70 mt-1">
            News quizzes, campus word scrambles, and tech riddles with instant feedback and leaderboard points.
          </p>
        </div>

        <div className="flex gap-1.5 bg-sand p-1 rounded border border-navy/15 text-xs">
          {[
            ['quiz', 'News Quiz'],
            ['scramble', 'Word Scramble'],
            ['riddles', 'Campus Riddles'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`px-3 py-1.5 rounded font-semibold ${
                mode === id ? 'bg-navy text-ivory' : 'text-ink/75'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* NEWS QUIZ */}
      {mode === 'quiz' && (
        <div className="max-w-2xl bg-ivory border border-navy/15 rounded p-6 shadow-editorial space-y-4">
          {qDone ? (
            <div className="text-center space-y-4 py-4">
              <Award className="w-12 h-12 text-gold mx-auto" />
              <h2 className="font-editorial text-2xl font-bold text-navy">Quiz Complete!</h2>
              <p className="text-lg font-bold text-terracotta">
                Final Score: {qScore} / {quizList.length}
              </p>
              <p className="text-xs text-ink/70">+{qScore * 5} points added to your contributor profile.</p>
              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-1.5 bg-navy text-ivory text-xs font-semibold px-4 py-2 rounded"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Play Again
              </button>
            </div>
          ) : (
            <>
              <div className="flex justify-between text-xs text-ink/60">
                <span>Question {qIdx + 1} of {quizList.length}</span>
                <span className="font-semibold text-navy">Score: {qScore}</span>
              </div>
              <h2 className="font-editorial text-xl font-bold text-navy">{quizList[qIdx].question}</h2>
              <div className="space-y-2">
                {quizList[qIdx].options.map((opt, idx) => {
                  const isPicked = qSelected === idx;
                  const isCorrect = idx === quizList[qIdx].correctIndex;
                  let cls = 'bg-sand/60 border-navy/15 hover:bg-sand';
                  if (qSelected !== null) {
                    if (isCorrect) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                    else if (isPicked) cls = 'bg-red-50 border-red-400 text-red-900';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleQuizPick(idx)}
                      className={`w-full text-left p-3 rounded border text-sm transition flex items-center justify-between ${cls}`}
                    >
                      <span>{opt}</span>
                      {qSelected !== null && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                      {qSelected !== null && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-red-500" />}
                    </button>
                  );
                })}
              </div>
              {qSelected !== null && (
                <div className="p-3 rounded bg-sand border border-navy/10 text-xs text-navy flex items-center justify-between gap-3">
                  <span>{quizList[qIdx].explanation}</span>
                  <button
                    type="button"
                    onClick={nextQuiz}
                    className="bg-terracotta text-ivory font-semibold px-3.5 py-1.5 rounded shrink-0"
                  >
                    {qIdx + 1 >= quizList.length ? 'Finish' : 'Next →'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* WORD SCRAMBLE */}
      {mode === 'scramble' && (
        <div className="max-w-2xl bg-ivory border border-navy/15 rounded p-6 shadow-editorial space-y-4">
          {sDone ? (
            <div className="text-center space-y-3 py-4">
              <Award className="w-12 h-12 text-gold mx-auto" />
              <h2 className="font-editorial text-2xl font-bold text-navy">Word Scramble Complete!</h2>
              <p className="text-lg font-bold text-terracotta">Score: {sScore} / {scrambles.length}</p>
              <button
                type="button"
                onClick={() => { setSIdx(0); setSScore(0); setSInput(''); setSFeedback(null); setSDone(false); }}
                className="bg-navy text-ivory text-xs font-semibold px-4 py-2 rounded"
              >
                Play Again
              </button>
            </div>
          ) : (
            <form onSubmit={checkScramble} className="space-y-4">
              <div className="flex justify-between text-xs text-ink/60">
                <span>Word {sIdx + 1} of {scrambles.length}</span>
                <span>Score: {sScore}</span>
              </div>
              <div className="text-center py-4 bg-navy text-ivory rounded font-mono text-3xl tracking-[0.35em] font-bold">
                {scrambles[sIdx].scrambled}
              </div>
              <p className="text-xs text-ink/70"><strong>Hint:</strong> {scrambles[sIdx].hint}</p>
              <div className="flex gap-2">
                <input
                  value={sInput}
                  onChange={(e) => setSInput(e.target.value)}
                  disabled={Boolean(sFeedback)}
                  placeholder="Type unscrambled word..."
                  className="flex-1 bg-sand border border-navy/15 rounded px-3 py-2 text-sm uppercase"
                />
                {!sFeedback ? (
                  <button type="submit" className="bg-terracotta text-ivory text-xs font-semibold px-4 rounded">
                    Check
                  </button>
                ) : (
                  <button type="button" onClick={nextScramble} className="bg-navy text-ivory text-xs font-semibold px-4 rounded">
                    Next →
                  </button>
                )}
              </div>
              {sFeedback && (
                <div className={`text-xs font-semibold ${sFeedback === 'correct' ? 'text-emerald-700' : 'text-red-600'}`}>
                  {sFeedback === 'correct' ? 'Correct!' : `Not quite — the answer is ${scrambles[sIdx].answer}.`}
                </div>
              )}
            </form>
          )}
        </div>
      )}

      {/* RIDDLES */}
      {mode === 'riddles' && (
        <div className="max-w-2xl bg-ivory border border-navy/15 rounded p-6 shadow-editorial space-y-4">
          {rDone ? (
            <div className="text-center space-y-3 py-4">
              <Award className="w-12 h-12 text-gold mx-auto" />
              <h2 className="font-editorial text-2xl font-bold text-navy">Campus Riddles Complete!</h2>
              <p className="text-lg font-bold text-terracotta">Score: {rScore} / {riddles.length}</p>
              <button
                type="button"
                onClick={() => { setRIdx(0); setRScore(0); setRInput(''); setRFeedback(null); setRDone(false); }}
                className="bg-navy text-ivory text-xs font-semibold px-4 py-2 rounded"
              >
                Play Again
              </button>
            </div>
          ) : (
            <form onSubmit={checkRiddle} className="space-y-4">
              <div className="flex justify-between text-xs text-ink/60">
                <span>Riddle {rIdx + 1} of {riddles.length}</span>
                <span>Score: {rScore}</span>
              </div>
              <p className="font-editorial text-xl text-navy leading-relaxed">“{riddles[rIdx].prompt}”</p>
              <p className="text-xs text-ink/60">Hint: {riddles[rIdx].hint}</p>
              <div className="flex gap-2">
                <input
                  value={rInput}
                  onChange={(e) => setRInput(e.target.value)}
                  disabled={Boolean(rFeedback)}
                  placeholder="Your answer..."
                  className="flex-1 bg-sand border border-navy/15 rounded px-3 py-2 text-sm"
                />
                {!rFeedback ? (
                  <button type="submit" className="bg-terracotta text-ivory text-xs font-semibold px-4 rounded">
                    Submit
                  </button>
                ) : (
                  <button type="button" onClick={nextRiddle} className="bg-navy text-ivory text-xs font-semibold px-4 rounded">
                    Next →
                  </button>
                )}
              </div>
              {rFeedback && (
                <div className={`text-xs font-semibold ${rFeedback === 'correct' ? 'text-emerald-700' : 'text-red-600'}`}>
                  {rFeedback === 'correct' ? 'Spot on!' : `Answer: ${riddles[rIdx].answer}`}
                </div>
              )}
            </form>
          )}
        </div>
      )}

      {quizScores.length > 0 && (
        <div className="bg-sand border border-navy/15 rounded p-4 max-w-2xl">
          <h3 className="font-editorial font-bold text-base text-navy mb-2">Recent Game Scores</h3>
          <div className="space-y-1 text-xs">
            {quizScores.slice(0, 5).map((sc) => (
              <div key={sc.id} className="flex justify-between">
                <span>{sc.gameType}</span>
                <span className="font-mono font-bold text-terracotta">{sc.score} / {sc.total}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
