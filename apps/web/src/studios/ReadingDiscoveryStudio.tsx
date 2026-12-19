import { useEffect, useMemo, useState } from 'react';
import type { Mistake, Reading } from '@fluentforge/curriculum';
import { api } from '../api/client';
import { useApp } from '../context/AppContext';
import { collocationCloze, countWords, pct, sentenceContaining } from '../lib/format';
import { paragraphs, segmentText, type Mark } from '../lib/highlight';
import { speakParagraphs, speakText, stopSpeech } from '../lib/tts';
import { sfx } from '../audio/procedural-sfx';
import { IconCheck, IconPlay, IconSpark, IconStop, IconVolumeOn } from '../components/Icons';

const DEFAULT_READING: Reading = {
  title: 'Why Quiet Bookshops Are Making a Comeback',
  genre: 'magazine',
  text: [
    'On a rainy Saturday afternoon in Porto, a small wooden bookshop near the river is completely full. Nobody is rushing. Two students sit by the window sharing notes over warm tea, while an older traveler flips slowly through maps and short essays. For years, people predicted that printed books would disappear, yet independent bookshops are quietly opening again across Europe and Asia.',
    'Owners say the secret is not huge discounts or thousands of titles. Instead, a great neighborhood bookshop offers calm attention. When you walk in, you see hand-written cards explaining why a reader loved a particular novel. Those short personal notes save you from endless scrolling and help you discover stories you never knew you wanted.',
    'Many shops now host quiet evening reading clubs, acoustic concerts, and coffee mornings on Sundays. In a world of constant notifications, stepping into a room that smells like paper and fresh espresso feels like taking a deep breath.',
  ].join('\n\n'),
  collocations: ['completely full', 'quietly opening', 'calm attention', 'endless scrolling', 'deep breath'],
  pattern: {
    label: 'Present Simple routines & Present Continuous trends',
    examples: ['Nobody is rushing', 'bookshops are quietly opening', 'a great neighborhood bookshop offers', 'Many shops now host'],
  },
  questions: [
    {
      id: 'default-q1',
      prompt: 'According to bookshop owners, what draws people back into small bookshops?',
      options: [
        'Huge online discounts',
        'Calm attention and personal book recommendations',
        'Fast delivery within an hour',
      ],
      answerIndex: 1,
      explanation: 'Owners say calm attention and hand-written personal notes help readers discover great books.',
      skill: 'comprehension',
    },
    {
      id: 'default-q2',
      prompt: 'What extra activities do many neighborhood bookshops host today?',
      options: [
        'Reading clubs, acoustic concerts, and Sunday coffee mornings',
        'Late-night video game tournaments',
        'Online warehouse auctions',
      ],
      answerIndex: 0,
      explanation: 'The final paragraph mentions quiet reading clubs, acoustic concerts, and Sunday coffee mornings.',
      skill: 'comprehension',
    },
    {
      id: 'default-q3',
      prompt: 'Which sentence describes a current trend happening these days?',
      options: [
        'Independent bookshops are quietly opening again.',
        'Two students sit by the window.',
        'Many shops host reading clubs.',
      ],
      answerIndex: 0,
      explanation: '“are quietly opening” uses Present Continuous for an ongoing modern trend.',
      skill: 'grammar',
    },
  ],
};

export function ReadingDiscoveryStudio({
  reading = DEFAULT_READING,
  day,
  onQuizComplete,
}: {
  reading?: Reading;
  day?: number;
  onQuizComplete?: (correct: number, total: number, mistakes: Mistake[]) => void;
}) {
  const { refreshVault } = useApp();
  const [spotPattern, setSpotPattern] = useState(false);
  const [savedPhrases, setSavedPhrases] = useState<string[]>([]);
  const [savingPhrase, setSavingPhrase] = useState<string | null>(null);
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState(false);

  // Clean story audio player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);
  const [speed, setSpeed] = useState<'slow' | 'normal' | 'fast'>('normal');
  const playbackRate = speed === 'slow' ? 0.85 : speed === 'fast' ? 1.2 : 1.0;

  const wordsCount = useMemo(() => countWords(reading.text), [reading.text]);
  const paraList = useMemo(() => paragraphs(reading.text), [reading.text]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [reading.title]);

  const marks = useMemo<Mark[]>(() => {
    const list: Mark[] = reading.collocations.map((phrase) => ({
      phrase,
      kind: 'collocation',
      caseSensitive: false,
    }));
    if (spotPattern) {
      for (const ex of reading.pattern.examples) {
        list.push({ phrase: ex, kind: 'pattern', caseSensitive: false });
      }
    }
    return list;
  }, [reading.collocations, reading.pattern.examples, spotPattern]);

  const toggleListenStory = () => {
    if (isPlaying) {
      stopSpeech();
      setIsPlaying(false);
      setPlayingIdx(null);
      return;
    }
    setIsPlaying(true);
    void speakParagraphs(paraList, {
      rate: playbackRate,
      onIndex: (idx) => setPlayingIdx(idx),
      onDone: () => {
        setIsPlaying(false);
        setPlayingIdx(null);
      },
    });
  };

  const listenSingleParagraph = (pIdx: number, text: string) => {
    setIsPlaying(true);
    setPlayingIdx(pIdx);
    void speakText(text, { rate: playbackRate }).finally(() => {
      setIsPlaying(false);
      setPlayingIdx(null);
    });
  };

  const saveCollocation = async (phrase: string) => {
    if (savedPhrases.includes(phrase) || savingPhrase === phrase) return;
    setSavingPhrase(phrase);
    try {
      const ctx = sentenceContaining(reading.text, phrase);
      await api.capture({
        wrong: collocationCloze(phrase),
        right: phrase,
        note: ctx ? `From "${reading.title}": ${ctx}` : `Useful expression from "${reading.title}"`,
        source: 'reading',
      });
      setSavedPhrases((prev) => [...prev, phrase]);
      sfx.correct();
      await refreshVault();
    } catch {
      /* ignore */
    } finally {
      setSavingPhrase(null);
    }
  };

  const checkQuiz = () => {
    setChecked(true);
    let correct = 0;
    const mistakes: Mistake[] = [];
    for (const q of reading.questions) {
      const ans = selected[q.id];
      if (ans === q.answerIndex) {
        correct += 1;
      } else {
        mistakes.push({
          wrong: ans !== undefined ? q.options[ans] ?? 'Skipped' : 'Skipped',
          right: q.options[q.answerIndex] ?? '',
          note: q.explanation,
        });
      }
    }
    if (correct === reading.questions.length) sfx.correct();
    else sfx.click();

    if (day) {
      void api
        .attempt({
          source: 'reading',
          day,
          correct,
          total: reading.questions.length,
          score: pct(correct, reading.questions.length),
          mistakes,
        })
        .catch(() => {});
    }
    onQuizComplete?.(correct, reading.questions.length, mistakes);
  };

  const correctCount = reading.questions.filter((q) => selected[q.id] === q.answerIndex).length;

  return (
    <section className="ff-stack-lg" data-testid="reading-studio">
      {/* Editorial Reading & Listening Card */}
      <article className="ff-card ff-stack" style={{ padding: '28px 32px' }}>
        <div className="ff-row-between" style={{ alignItems: 'flex-start' }}>
          <div>
            <span className="ff-kicker">
              Read &amp; Listen · {reading.genre} · {wordsCount} words
            </span>
            <h2 style={{ fontSize: '1.55rem' }}>{reading.title}</h2>
          </div>

          <button
            type="button"
            className={`ff-btn ff-btn-sm${spotPattern ? ' ff-btn-primary' : ''}`}
            onClick={() => setSpotPattern((s) => !s)}
            data-testid="pattern-spotter-toggle"
          >
            <IconSpark size={15} />
            <span>{spotPattern ? 'Grammar Highlighted' : 'Highlight Grammar'}</span>
          </button>
        </div>

        {/* Clean Audio Player Bar */}
        <div className="ff-audio-bar">
          <button
            type="button"
            className={`ff-btn ff-btn-sm ${isPlaying ? 'ff-btn-danger' : 'ff-btn-primary'}`}
            onClick={toggleListenStory}
            data-testid="reading-listen-btn"
          >
            {isPlaying ? <IconStop size={15} /> : <IconPlay size={15} />}
            <span>{isPlaying ? 'Stop Audio' : 'Listen to Full Story'}</span>
          </button>

          <div className="ff-row" style={{ gap: 6 }}>
            <button
              type="button"
              className={`ff-chip${speed === 'slow' ? ' active' : ''}`}
              style={{ padding: '4px 11px', fontSize: '0.8rem' }}
              onClick={() => setSpeed('slow')}
              data-testid="reading-speed-slow"
            >
              0.85× Slow
            </button>
            <button
              type="button"
              className={`ff-chip${speed === 'normal' ? ' active' : ''}`}
              style={{ padding: '4px 11px', fontSize: '0.8rem' }}
              onClick={() => setSpeed('normal')}
              data-testid="reading-speed-normal"
            >
              1× Normal
            </button>
            <button
              type="button"
              className={`ff-chip${speed === 'fast' ? ' active' : ''}`}
              style={{ padding: '4px 11px', fontSize: '0.8rem' }}
              onClick={() => setSpeed('fast')}
              data-testid="reading-speed-fast"
            >
              1.2× Fast
            </button>
          </div>

          <span className="ff-muted" style={{ fontSize: '0.82rem', marginLeft: 'auto' }}>
            {playingIdx !== null
              ? `Listening to paragraph ${playingIdx + 1} of ${paraList.length}…`
              : 'Tip: click the speaker icon next to any paragraph to hear just that part.'}
          </span>
        </div>

        {spotPattern && (
          <div className="ff-banner ff-banner-info" style={{ fontSize: '0.88rem' }}>
            <strong>Grammar Focus ({reading.pattern.label}):</strong> Highlighted in indigo below.
          </div>
        )}

        {/* Generous, comfortable editorial reading column */}
        <div className="ff-article-body" style={{ maxWidth: '68ch' }}>
          {paraList.map((para, pIdx) => {
            const segs = segmentText(para, marks);
            const activePara = playingIdx === pIdx;
            return (
              <div
                key={pIdx}
                className={`ff-reading-para${activePara ? ' is-playing' : ''}`}
              >
                <p style={{ flex: 1 }}>
                  {segs.map((seg, sIdx) => {
                    if (!seg.mark) return <span key={sIdx}>{seg.text}</span>;
                    if (seg.mark.kind === 'collocation') {
                      const phrase = seg.mark.phrase;
                      const isSaved = savedPhrases.includes(phrase);
                      return (
                        <button
                          key={sIdx}
                          type="button"
                          className={`ff-colloc-btn${isSaved ? ' saved' : ''}`}
                          title={isSaved ? 'Saved to Review Deck' : 'Tap to save phrase to Review Deck'}
                          onClick={() => void saveCollocation(phrase)}
                        >
                          {seg.text}
                        </button>
                      );
                    }
                    return (
                      <mark key={sIdx} className="ff-pattern-mark">
                        {seg.text}
                      </mark>
                    );
                  })}
                </p>
                <button
                  type="button"
                  className="ff-btn ff-btn-ghost ff-btn-sm ff-para-audio-btn"
                  aria-label={`Listen to paragraph ${pIdx + 1}`}
                  title="Listen to this paragraph"
                  onClick={() => listenSingleParagraph(pIdx, para)}
                >
                  <IconVolumeOn size={15} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Useful Phrases to Save */}
        <div className="ff-card-subtle ff-stack-sm">
          <div className="ff-row-between">
            <strong style={{ fontSize: '0.86rem' }}>
              Useful Expressions (tap any to save to your Review Deck)
            </strong>
            <span className="ff-mono ff-muted" style={{ fontSize: '0.78rem' }}>
              {savedPhrases.length}/{reading.collocations.length} saved
            </span>
          </div>
          <div className="ff-row">
            {reading.collocations.map((phrase) => {
              const isSaved = savedPhrases.includes(phrase);
              return (
                <button
                  key={phrase}
                  type="button"
                  className={`ff-chip${isSaved ? ' active' : ''}`}
                  onClick={() => void saveCollocation(phrase)}
                  data-testid="collocation-chip"
                >
                  {isSaved ? <IconCheck size={14} /> : '+'}
                  <span>{phrase}</span>
                </button>
              );
            })}
          </div>
        </div>
      </article>

      {/* Clean Comprehension Check */}
      <div className="ff-card ff-stack">
        <div className="ff-row-between">
          <div>
            <span className="ff-kicker" style={{ marginBottom: 2 }}>
              Quick Check
            </span>
            <h3>Did you catch the main ideas?</h3>
          </div>
          {checked && (
            <span className="ff-badge ff-badge-emerald ff-mono">
              {correctCount}/{reading.questions.length} correct ({pct(correctCount, reading.questions.length)}%)
            </span>
          )}
        </div>

        <div className="ff-stack">
          {reading.questions.map((q, qIdx) => {
            const picked = selected[q.id];
            return (
              <div key={q.id} className="ff-card-subtle ff-stack-sm">
                <strong style={{ fontSize: '0.97rem' }}>
                  {qIdx + 1}. {q.prompt}
                </strong>
                <div className="ff-stack-sm" style={{ gap: 8 }}>
                  {q.options.map((opt, oIdx) => {
                    let cls = 'ff-option-btn';
                    if (checked) {
                      if (oIdx === q.answerIndex) cls += ' correct';
                      else if (picked === oIdx) cls += ' wrong';
                    } else if (picked === oIdx) {
                      cls += ' selected';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        className={cls}
                        onClick={() => {
                          if (!checked) setSelected((prev) => ({ ...prev, [q.id]: oIdx }));
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {checked && (
                  <p className="ff-muted" style={{ fontSize: '0.86rem' }}>
                    <strong style={{ color: picked === q.answerIndex ? 'var(--ff-emerald)' : 'var(--ff-indigo)' }}>
                      {picked === q.answerIndex ? 'Correct — ' : 'Note: '}
                    </strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div>
          <button
            type="button"
            className="ff-btn ff-btn-primary"
            onClick={checkQuiz}
            disabled={checked}
            data-testid="reading-check-btn"
          >
            {checked ? 'Answers Checked' : 'Check Answers'}
          </button>
        </div>
      </div>
    </section>
  );
}
