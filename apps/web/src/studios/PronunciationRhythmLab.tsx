import { useEffect, useRef, useState } from 'react';
import type { AudioEvaluationResult, ContrastKey, Lab, Mistake, WordCard } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { speakText, stopSpeech } from '../lib/tts';
import { createSilentWavBlob } from '../lib/wav';
import { sfx } from '../audio/procedural-sfx';
import { IconCheck, IconMic, IconStop, IconVolumeOn } from '../components/Icons';

type SoundKey = 'ae_e' | 'w_v' | 'th' | 'ih_iy' | 'ng' | 'r';

interface SoundPairSpec {
  key: SoundKey;
  label: string;
  soundA: { title: string; ipa: string; cue: string; words: string[] };
  soundB: { title: string; ipa: string; cue: string; words: string[] };
  tip: string;
}

const SOUND_SPECS: readonly SoundPairSpec[] = [
  {
    key: 'ae_e',
    label: 'plan vs pen (/æ/ vs /e/)',
    soundA: {
      title: 'Wide /æ/ (like "plan")',
      ipa: '/æ/',
      cue: 'Open your jaw wide and keep your tongue low.',
      words: ['plan', 'travel', 'camera', 'man'],
    },
    soundB: {
      title: 'Relaxed /e/ (like "pen")',
      ipa: '/e/',
      cue: 'Keep your jaw relaxed and half-open.',
      words: ['pen', 'friend', 'send', 'men'],
    },
    tip: 'Notice how your chin drops lower on "plan" and "man" than on "pen" and "men".',
  },
  {
    key: 'w_v',
    label: 'watch vs very (/w/ vs /v/)',
    soundA: {
      title: 'Rounded /w/ (like "watch")',
      ipa: '/w/',
      cue: 'Round both lips forward into a small circle — teeth never touch lip.',
      words: ['watch', 'want', 'work', 'weekend'],
    },
    soundB: {
      title: 'Buzzed /v/ (like "very")',
      ipa: '/v/',
      cue: 'Touch your top teeth lightly on your lower lip and let it vibrate.',
      words: ['very', 'visit', 'view', 'evening'],
    },
    tip: 'Keep your lips rounded on watch, want, and weekend so they never drift into a /v/.',
  },
  {
    key: 'th',
    label: 'think & this (/θ/ & /ð/)',
    soundA: {
      title: 'Soft /θ/ (like "think")',
      ipa: '/θ/',
      cue: 'Let your tongue tip touch gently between your teeth and blow soft air.',
      words: ['think', 'month', 'north', 'both'],
    },
    soundB: {
      title: 'Voiced /ð/ (like "this")',
      ipa: '/ð/',
      cue: 'Same tongue position, but turn your voice on gently.',
      words: ['this', 'there', 'weather', 'although'],
    },
    tip: 'Let your tongue peek just past your front teeth instead of tapping like /t/ or /s/.',
  },
  {
    key: 'ih_iy',
    label: 'live vs leave (/ɪ/ vs /iː/)',
    soundA: {
      title: 'Short /ɪ/ (like "live")',
      ipa: '/ɪ/',
      cue: 'Quick, relaxed vowel — lips stay completely neutral.',
      words: ['live', 'city', 'trip', 'fit'],
    },
    soundB: {
      title: 'Long /iː/ (like "leave")',
      ipa: '/iː/',
      cue: 'Stretch the vowel slightly longer with a gentle smile.',
      words: ['leave', 'beach', 'coffee', 'read'],
    },
    tip: 'Holding the vowel slightly longer separates "leave" (/liːv/) from "live" (/lɪv/).',
  },
  {
    key: 'ng',
    label: 'Clean -ing (/ŋ/)',
    soundA: {
      title: 'Smooth /ŋ/ ending',
      ipa: '/ŋ/',
      cue: 'Let the sound finish softly through your nose with no hard "g" click.',
      words: ['reading', 'walking', 'traveling', 'morning'],
    },
    soundB: {
      title: 'Common slip to avoid',
      ipa: '/ŋg/',
      cue: 'Relax the final sound instead of popping a hard "g" at the end.',
      words: ['singing', 'long', 'strong', 'evening'],
    },
    tip: 'Finish -ing words smoothly — think of humming the ending rather than clicking a "g".',
  },
  {
    key: 'r',
    label: 'Smooth American R',
    soundA: {
      title: 'Floating /ɹ/ sound',
      ipa: '/ɹ/',
      cue: 'Pull the tongue slightly back without touching the roof of your mouth.',
      words: ['river', 'travel', 'morning', 'story'],
    },
    soundB: {
      title: 'Mid-word & ending R',
      ipa: '/ər/',
      cue: 'Keep lips gently rounded — avoid rolling or tapping the tongue.',
      words: ['camera', 'weather', 'water', 'summer'],
    },
    tip: 'If your tongue touches the roof of your mouth, pull it back slightly and round your lips.',
  },
];

const DEFAULT_WORDS: WordCard[] = [
  { word: 'travel', ipa: '/ˈtrævəl/', syllables: ['trav', 'el'], stress: '● ·' },
  { word: 'camera', ipa: '/ˈkæmərə/', syllables: ['cam', 'er', 'a'], stress: '● · ·' },
  { word: 'weekend', ipa: '/ˈwiːkend/', syllables: ['week', 'end'], stress: '● ·' },
  { word: 'evening', ipa: '/ˈiːvnɪŋ/', syllables: ['eve', 'ning'], stress: '● ·' },
];

function mapContrast(contrast?: ContrastKey): SoundKey {
  if (contrast === 'w_v' || contrast === 'ae_e' || contrast === 'th' || contrast === 'ih_iy' || contrast === 'ng' || contrast === 'r') {
    return contrast;
  }
  return 'ae_e';
}

export function PronunciationRhythmLab({
  lab,
  day,
  onDrillProgress,
}: {
  lab?: Lab;
  day?: number;
  onDrillProgress?: (correct: number, total: number, mistakes: Mistake[]) => void;
}) {
  const { refreshQuota } = useApp();
  const [soundKey, setSoundKey] = useState<SoundKey>(() => mapContrast(lab?.contrast));
  const [speed, setSpeed] = useState<'slow' | 'normal' | 'fast'>('normal');

  // Simple optional mic check (no oscilloscope clutter!)
  const [recording, setRecording] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [audioResult, setAudioResult] = useState<AudioEvaluationResult | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);

  // Quick ear/practice check
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const words = lab?.words && lab.words.length > 0 ? lab.words : DEFAULT_WORDS;
  const spec = SOUND_SPECS.find((m) => m.key === soundKey) ?? SOUND_SPECS[0]!;
  const rate = speed === 'slow' ? 0.8 : speed === 'fast' ? 1.2 : 1.0;

  useEffect(() => {
    return () => {
      stopSpeech();
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const startVoiceCheck = async () => {
    setAudioError(null);
    setAudioResult(null);
    chunksRef.current = [];
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mime = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : '';
      const rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      recorderRef.current = rec;
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      rec.start(150);
      setRecording(true);
    } catch (err) {
      setAudioError(errorMessage(err));
    }
  };

  const stopVoiceCheck = async () => {
    const rec = recorderRef.current;
    setRecording(false);
    setAnalyzing(true);
    try {
      let blob: Blob;
      if (rec && rec.state !== 'inactive') {
        blob = await new Promise<Blob>((resolve) => {
          const type = rec.mimeType || 'audio/webm';
          rec.onstop = () => {
            const assembled = new Blob(chunksRef.current, { type });
            resolve(assembled.size >= 16 ? assembled : createSilentWavBlob());
          };
          rec.stop();
        });
      } else {
        blob = createSilentWavBlob();
      }

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }

      const targetPhrase = words.map((w) => w.word).join(', ');
      const evalRes = await api.evaluateAudio(blob, { expected: targetPhrase });
      setAudioResult(evalRes);
      await refreshQuota();
    } catch (err) {
      setAudioError(errorMessage(err));
    } finally {
      setAnalyzing(false);
    }
  };

  const selectDrillOption = (itemId: string, opt: string) => {
    if (!lab) return;
    const next = { ...answers, [itemId]: opt };
    setAnswers(next);

    const item = lab.items.find((x) => x.id === itemId);
    if (item) {
      if (opt === item.answer) sfx.correct();
      else sfx.wrong();
    }

    const answeredItems = lab.items.filter((x) => next[x.id] !== undefined);
    const correct = answeredItems.filter((x) => next[x.id] === x.answer).length;
    const mistakes: Mistake[] = answeredItems
      .filter((x) => next[x.id] !== x.answer)
      .map((x) => ({
        wrong: x.prompt.replace('___', next[x.id] ?? ''),
        right: x.prompt.replace('___', x.answer),
        note: x.explanation,
      }));
    onDrillProgress?.(correct, lab.items.length, mistakes);
  };

  return (
    <section className="ff-stack-lg" data-testid="pronunciation-lab">
      {/* Card 1: Clean Hear & Compare Sound Guide */}
      <div className="ff-card ff-stack">
        <div className="ff-row-between" style={{ alignItems: 'flex-start' }}>
          <div>
            <span className="ff-kicker">Sound Practice {day ? `· Day ${day}` : ''}</span>
            <h2>{lab?.title ?? 'Hear & Practice Everyday English Sounds'}</h2>
            <p className="ff-muted" style={{ marginTop: 4, maxWidth: '64ch' }}>
              {lab?.explanation ?? 'Tap any word below to hear it clearly, then compare the two sounds side by side.'}
            </p>
          </div>

          <div className="ff-row" style={{ gap: 6 }}>
            <button
              type="button"
              className={`ff-chip${speed === 'slow' ? ' active' : ''}`}
              style={{ padding: '4px 11px', fontSize: '0.8rem' }}
              onClick={() => setSpeed('slow')}
              data-testid="lab-speed-slow"
            >
              0.8× Slow
            </button>
            <button
              type="button"
              className={`ff-chip${speed === 'normal' ? ' active' : ''}`}
              style={{ padding: '4px 11px', fontSize: '0.8rem' }}
              onClick={() => setSpeed('normal')}
              data-testid="lab-speed-normal"
            >
              1× Normal
            </button>
            <button
              type="button"
              className={`ff-chip${speed === 'fast' ? ' active' : ''}`}
              style={{ padding: '4px 11px', fontSize: '0.8rem' }}
              onClick={() => setSpeed('fast')}
              data-testid="lab-speed-fast"
            >
              1.2× Fast
            </button>
          </div>
        </div>

        {/* Contrast selector shown only in standalone Studios view */}
        {!lab && (
          <div className="ff-row" style={{ gap: 8 }}>
            {SOUND_SPECS.map((m) => (
              <button
                key={m.key}
                type="button"
                className={`ff-chip${soundKey === m.key ? ' active' : ''}`}
                onClick={() => setSoundKey(m.key)}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}

        {/* Two Side-by-Side Sound Cards */}
        <div className="ff-grid-2">
          <div className="ff-card-subtle ff-stack-sm" style={{ background: 'var(--ff-indigo-soft)', borderColor: 'var(--ff-indigo-border)' }}>
            <div className="ff-row-between">
              <strong style={{ color: 'var(--ff-indigo)' }}>{spec.soundA.title}</strong>
              <span className="ff-badge ff-badge-indigo ff-mono">{spec.soundA.ipa}</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--ff-ink)' }}>{spec.soundA.cue}</p>
            <div className="ff-row" style={{ marginTop: 4 }}>
              {spec.soundA.words.map((w) => (
                <button
                  key={w}
                  type="button"
                  className="ff-btn ff-btn-sm"
                  onClick={() => void speakText(w, { rate })}
                >
                  <IconVolumeOn size={14} />
                  <span>{w}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="ff-card-subtle ff-stack-sm">
            <div className="ff-row-between">
              <strong>{spec.soundB.title}</strong>
              <span className="ff-badge ff-mono">{spec.soundB.ipa}</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--ff-ink)' }}>{spec.soundB.cue}</p>
            <div className="ff-row" style={{ marginTop: 4 }}>
              {spec.soundB.words.map((w) => (
                <button
                  key={w}
                  type="button"
                  className="ff-btn ff-btn-sm"
                  onClick={() => void speakText(w, { rate })}
                >
                  <IconVolumeOn size={14} />
                  <span>{w}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Key Words to Tap & Listen */}
        <div className="ff-stack-sm">
          <span className="ff-label" style={{ marginBottom: 0 }}>
            Tap a word to hear natural pronunciation
          </span>
          <div className="ff-row" style={{ gap: 10 }}>
            {words.map((card) => (
              <button
                key={card.word}
                type="button"
                className="ff-btn"
                onClick={() => void speakText(card.word, { rate })}
                style={{ gap: 10 }}
              >
                <IconVolumeOn size={15} />
                <strong>{card.word}</strong>
                <span className="ff-mono ff-muted" style={{ fontSize: '0.8rem' }}>
                  {card.ipa}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Optional 1-click voice check */}
        <div className="ff-card-subtle ff-row-between" style={{ padding: '14px 18px' }}>
          <div style={{ fontSize: '0.88rem' }}>
            <strong>Want to test your voice?</strong>{' '}
            <span className="ff-muted">Say these words aloud: {words.map((w) => w.word).join(', ')}.</span>
          </div>
          {!recording ? (
            <button
              type="button"
              className="ff-btn ff-btn-sm"
              onClick={() => void startVoiceCheck()}
              disabled={analyzing}
            >
              <IconMic size={15} />
              <span>{analyzing ? 'Checking…' : 'Try Saying Them'}</span>
            </button>
          ) : (
            <button
              type="button"
              className="ff-btn ff-btn-danger ff-btn-sm"
              onClick={() => void stopVoiceCheck()}
            >
              <IconStop size={15} />
              <span>Stop &amp; Check</span>
            </button>
          )}
        </div>

        {audioError && <div className="ff-banner ff-banner-error">{audioError}</div>}
        {audioResult && (
          <div className="ff-banner ff-banner-success ff-stack-sm">
            <div className="ff-row-between">
              <strong>Pronunciation Check</strong>
              <span className="ff-badge ff-badge-emerald">
                Clarity {audioResult.scores.clarity}/5 · Pronunciation {audioResult.scores.pronunciation}/5
              </span>
            </div>
            <p style={{ fontSize: '0.9rem' }}>{audioResult.feedback}</p>
          </div>
        )}
      </div>

      {/* Card 2: Quick Ear & Spelling Check */}
      {lab && lab.items.length > 0 && (
        <div className="ff-card ff-stack">
          <div className="ff-row-between">
            <div>
              <span className="ff-kicker" style={{ marginBottom: 2 }}>
                Quick Check
              </span>
              <h3>Practice Questions</h3>
            </div>
            <span className="ff-badge ff-badge-indigo ff-mono">
              {Object.keys(answers).length}/{lab.items.length} answered
            </span>
          </div>

          <div className="ff-stack">
            {lab.items.map((item, idx) => {
              const chosen = answers[item.id];
              const isCorrect = chosen === item.answer;
              return (
                <div key={item.id} className="ff-card-subtle ff-stack-sm">
                  <p style={{ fontWeight: 600, fontSize: '0.97rem' }}>
                    {idx + 1}. {item.prompt}
                  </p>
                  <div className="ff-row">
                    {item.options.map((opt) => {
                      const isPicked = chosen === opt;
                      const cls = chosen
                        ? opt === item.answer
                          ? 'ff-option-btn correct'
                          : isPicked
                            ? 'ff-option-btn wrong'
                            : 'ff-option-btn'
                        : 'ff-option-btn';
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={cls}
                          style={{ width: 'auto', minWidth: 120 }}
                          onClick={() => selectDrillOption(item.id, opt)}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {chosen && (
                    <p className="ff-muted ff-row" style={{ fontSize: '0.86rem', gap: 6 }}>
                      {isCorrect && <IconCheck size={15} style={{ color: 'var(--ff-emerald)' }} />}
                      <span>
                        <strong style={{ color: isCorrect ? 'var(--ff-emerald)' : 'var(--ff-coral)' }}>
                          {isCorrect ? 'Nice!' : `Answer: ${item.answer} —`}
                        </strong>{' '}
                        {item.explanation}
                      </span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
