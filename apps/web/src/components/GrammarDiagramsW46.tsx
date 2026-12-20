import type { ReactNode } from 'react';
import type { LessonDefinition } from '../lessons';

type Visual = LessonDefinition['grammar']['visual'];

const TONE_MAP = {
  blue: { bg: '#EEF3FA', border: '#C6D5EE', accent: '#183B7E' },
  green: { bg: '#EBF6F0', border: '#B8DEC8', accent: '#157A4B' },
  amber: { bg: '#FFFBF5', border: '#EAD8B8', accent: '#9A5B06' },
  red: { bg: '#FDF0EE', border: '#F3C0B9', accent: '#C93B2B' },
} as const;

function WatchOutBox({
  y,
  title,
  items,
}: {
  y: number;
  title: string;
  items: readonly { bad: string; good: string }[];
}) {
  const height = 34 + items.length * 23;
  return (
    <g>
      <rect x="8" y={y} width="684" height={height} rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
      <text x="22" y={y + 20} fill="#9A5B06" fontSize="10.4" fontWeight="800">
        {title}
      </text>
      {items.map((pair, idx) => (
        <text key={pair.bad} x={22} y={y + 42 + idx * 23} fontSize="10.2" fontWeight="600">
          <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
          <tspan fill="#7B8798">   →   </tspan>
          <tspan fill="#157A4B" fontWeight="700">
            ✓ {pair.good}
          </tspan>
        </text>
      ))}
    </g>
  );
}

export function renderGrammarVisualW46(visual: Visual): ReactNode {
  // Day 22 — Past Perfect Timeline (Earlier Past vs. Later Past)
  if (visual.kind === 'past_perfect_timeline') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="past-perfect-timeline-diagram">
        <svg viewBox="0 0 700 340" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Past Perfect earlier past before Past Simple timeline">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Two Past Events: Past Perfect (1st) happened BEFORE Past Simple (2nd)
          </text>
          {/* Timeline */}
          <line x1="28" y1="74" x2="664" y2="74" stroke="#B5C4DC" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="660,68 674,74 660,80" fill="#B5C4DC" />
          <line x1="110" y1="74" x2="385" y2="74" stroke="#183B7E" strokeWidth="4" strokeLinecap="round" />
          <circle cx="155" cy="74" r="9" fill="#183B7E" />
          <circle cx="155" cy="74" r="15" fill="none" stroke="#183B7E" strokeOpacity="0.24" strokeWidth="2" />
          <circle cx="385" cy="74" r="8" fill="#157A4B" />
          <line x1="560" y1="42" x2="560" y2="96" stroke="#C93B2B" strokeWidth="2.2" strokeDasharray="4 3" />
          <circle cx="560" cy="74" r="6" fill="#C93B2B" />

          <text x="155" y="48" textAnchor="middle" fill="#183B7E" fontSize="11" fontWeight="800">
            1st · {visual.earlierLabel}
          </text>
          <text x="385" y="48" textAnchor="middle" fill="#157A4B" fontSize="11" fontWeight="800">
            2nd · {visual.laterLabel}
          </text>
          <text x="560" y="37" textAnchor="middle" fill="#C93B2B" fontSize="11" fontWeight="800">
            NOW
          </text>

          {/* Two contrasting cards */}
          <rect x="8" y="106" width="334" height="86" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="128" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · Earlier Past (had + V3)
          </text>
          <text x="22" y="150" fill="#141B29" fontSize="10.2" fontWeight="700">
            {visual.earlierExample}
          </text>
          <text x="22" y="172" fill="#4E5B70" fontSize="9.4" fontWeight="600">
            Signals: {visual.markers.join(' · ')}
          </text>

          <rect x="358" y="106" width="334" height="86" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="128" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · Later Past Event (Past Simple)
          </text>
          <text x="372" y="150" fill="#141B29" fontSize="10.2" fontWeight="700">
            {visual.laterExample}
          </text>
          <text x="372" y="172" fill="#4E5B70" fontSize="9.4" fontWeight="600">
            Use Past Simple for the main later moment in the story
          </text>

          <WatchOutBox y={206} title="Watch out — classic Past Perfect mix-ups" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 23 — Reported Speech Backshift Table
  if (visual.kind === 'reported_speech_shift') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="reported-speech-shift-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Reported speech tense backshift and requests">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Reported Speech: Step Verbs One Tense Back + Calm Statement Order
          </text>

          <rect x="8" y="34" width="334" height="172" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="11" fontWeight="800">
            Rule A · Tense Backshift (said / told + person)
          </text>
          {visual.shifts.slice(0, 4).map((s, idx) => (
            <g key={s.direct}>
              <rect x="20" y={68 + idx * 32} width="310" height="26" rx="7" fill="#FFFFFF" stroke="#DCE5F2" strokeWidth="1" />
              <text x="32" y={85 + idx * 32} fill="#4E5B70" fontSize="9.8" fontWeight="700">
                {s.direct}
              </text>
              <text x="180" y={85 + idx * 32} fill="#183B7E" fontSize="10" fontWeight="800">
                {s.reported}
              </text>
            </g>
          ))}

          <rect x="358" y="34" width="334" height="172" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="11" fontWeight="800">
            Rule B · Reported Questions &amp; Requests
          </text>
          <rect x="370" y="68" width="310" height="58" rx="8" fill="#FFFFFF" stroke="#CFE7D9" strokeWidth="1" />
          <text x="382" y="88" fill="#157A4B" fontSize="9.6" fontWeight="800">
            Questions: asked + if / wh- + SUBJECT + VERB
          </text>
          <text x="382" y="109" fill="#141B29" fontSize="9.8" fontWeight="600">
            {visual.questionExample}
          </text>

          <rect x="370" y="136" width="310" height="58" rx="8" fill="#FFFFFF" stroke="#CFE7D9" strokeWidth="1" />
          <text x="382" y="156" fill="#157A4B" fontSize="9.6" fontWeight="800">
            Requests / Advice: told / asked + person + (not) to
          </text>
          <text x="382" y="177" fill="#141B29" fontSize="9.8" fontWeight="600">
            {visual.requestExample}
          </text>

          <WatchOutBox y={220} title="Watch out — classic reported speech slips" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 24 — Present Perfect Continuous vs. Present Perfect Simple
  if (visual.kind === 'perf_cont_vs_simple') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="perf-cont-vs-simple-diagram">
        <svg viewBox="0 0 700 330" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Present Perfect Continuous vs Present Perfect Simple contrast">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Ongoing Effort (How Long?) vs. Completed Result (How Many?)
          </text>

          <rect x="8" y="34" width="334" height="146" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="58" fill="#183B7E" fontSize="11.2" fontWeight="800">
            Rule A · {visual.contLabel}
          </text>
          <rect x="20" y="68" width="310" height="28" rx="7" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="32" y="86" fill="#183B7E" fontSize="10.2" fontWeight="800">
            {visual.contFormula}
          </text>
          <text x="22" y="120" fill="#141B29" fontSize="10.2" fontWeight="700">
            {visual.contExample}
          </text>
          <text x="22" y="144" fill="#4E5B70" fontSize="9.5" fontWeight="600">
            Focus: process, duration, &amp; visible signs right now
          </text>
          <text x="22" y="164" fill="#4E5B70" fontSize="9.5" fontWeight="600">
            Questions: How long have you been …?
          </text>

          <rect x="358" y="34" width="334" height="146" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="58" fill="#157A4B" fontSize="11.2" fontWeight="800">
            Rule B · {visual.simpleLabel}
          </text>
          <rect x="370" y="68" width="310" height="28" rx="7" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="86" fill="#157A4B" fontSize="10.2" fontWeight="800">
            {visual.simpleFormula}
          </text>
          <text x="372" y="120" fill="#141B29" fontSize="10.2" fontWeight="700">
            {visual.simpleExample}
          </text>
          <text x="372" y="144" fill="#4E5B70" fontSize="9.5" fontWeight="600">
            Focus: finished count, milestone, &amp; state verbs (know/own)
          </text>
          <text x="372" y="164" fill="#4E5B70" fontSize="9.5" fontWeight="600">
            Questions: How many / How much have you …?
          </text>

          <WatchOutBox y={194} title="Watch out — process vs. count & state verbs" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 25 — Separable vs. Inseparable Phrasal Verbs
  if (visual.kind === 'phrasal_verbs_split') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="phrasal-verbs-split-diagram">
        <svg viewBox="0 0 700 344" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Separable vs inseparable phrasal verbs pronoun placement">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Phrasal Verb Word Order: When Pronouns Split the Verb
          </text>

          <rect x="8" y="34" width="334" height="160" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="11" fontWeight="800">
            Rule A · Separable (Pronoun MUST Go Inside!)
          </text>
          {visual.separableExamples.slice(0, 3).map((ex, idx) => (
            <text key={ex} x="22" y={82 + idx * 24} fill="#141B29" fontSize="10" fontWeight="700">
              • {ex}
            </text>
          ))}
          <rect x="20" y="152" width="310" height="30" rx="7" fill="#FFFFFF" stroke="#C6D5EE" />
          <text x="30" y="171" fill="#183B7E" fontSize="9.5" fontWeight="800">
            {visual.pronounRule}
          </text>

          <rect x="358" y="34" width="334" height="160" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="11" fontWeight="800">
            Rule B · Inseparable &amp; 3-Word (Never Split!)
          </text>
          {visual.inseparableExamples.slice(0, 3).map((ex, idx) => (
            <text key={ex} x="372" y={82 + idx * 24} fill="#141B29" fontSize="10" fontWeight="700">
              • {ex}
            </text>
          ))}
          <rect x="370" y="152" width="310" height="30" rx="7" fill="#FFFFFF" stroke="#B8DEC8" />
          <text x="380" y="171" fill="#157A4B" fontSize="9.5" fontWeight="800">
            Keep verb + particle(s) glued together before nouns &amp; pronouns
          </text>

          <WatchOutBox y={208} title="Watch out — pronoun placement traps" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 26 — -ed vs. -ing Adjectives & Modifiers
  if (visual.kind === 'ed_ing_modifiers') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="ed-ing-modifiers-diagram">
        <svg viewBox="0 0 700 350" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="-ed vs -ing adjectives and gradable vs extreme modifiers">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            -ed (How You Feel) vs. -ing (What Causes It) + Modifiers
          </text>

          <rect x="8" y="34" width="334" height="166" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="11" fontWeight="800">
            Rule A · Feeling (-ed) vs. Cause (-ing)
          </text>
          {visual.pairs.slice(0, 4).map(([ed, ing], idx) => (
            <g key={ed}>
              <rect x="20" y={66 + idx * 31} width="310" height="25" rx="7" fill="#FFFFFF" stroke="#DCE5F2" />
              <text x="34" y={83 + idx * 31} fill="#183B7E" fontSize="10" fontWeight="800">
                I felt {ed}
              </text>
              <text x="168" y={83 + idx * 31} fill="#4E5B70" fontSize="10" fontWeight="600">
                ←
              </text>
              <text x="190" y={83 + idx * 31} fill="#157A4B" fontSize="10" fontWeight="800">
                It was {ing}
              </text>
            </g>
          ))}

          <rect x="358" y="34" width="334" height="166" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="11" fontWeight="800">
            Rule B · Gradable vs. Extreme Modifiers
          </text>
          <rect x="370" y="68" width="310" height="54" rx="8" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="88" fill="#183B7E" fontSize="9.6" fontWeight="800">
            Normal adjectives: a bit / pretty / quite / very
          </text>
          <text x="382" y="108" fill="#141B29" fontSize="9.6" fontWeight="600">
            {visual.gradableNote}
          </text>
          <rect x="370" y="132" width="310" height="54" rx="8" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="152" fill="#157A4B" fontSize="9.6" fontWeight="800">
            Extreme adjectives: absolutely / completely (NOT very!)
          </text>
          <text x="382" y="172" fill="#141B29" fontSize="9.6" fontWeight="600">
            {visual.extremeNote}
          </text>

          <WatchOutBox y={214} title="Watch out — classic -ed/-ing & modifier traps" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 27 — Ability & Permission Across Time
  if (visual.kind === 'ability_time_matrix') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="ability-time-matrix-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Ability and permission forms across past, present, and future">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Ability &amp; Permission Across Time (General vs. One Specific Success)
          </text>
          {visual.rows.slice(0, 3).map((row, idx) => {
            const t = TONE_MAP[row.tone];
            const y = 34 + idx * 58;
            return (
              <g key={row.time}>
                <rect x="8" y={y} width="684" height="50" rx="10" fill={t.bg} stroke={t.border} strokeWidth="1.2" />
                <text x="22" y={y + 21} fill={t.accent} fontSize="10.8" fontWeight="800">
                  {row.time}
                </text>
                <text x="22" y={y + 39} fill="#141B29" fontSize="9.8" fontWeight="600">
                  {row.general}
                </text>
                <text x="355" y={y + 39} fill="#141B29" fontSize="9.8" fontWeight="700">
                  {row.specific}
                </text>
              </g>
            );
          })}
          <WatchOutBox y={218} title="Watch out — could vs. was able to / managed to" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 28 — Upper-B1 Narrative Layers
  if (visual.kind === 'b1_narrative_layers') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="b1-narrative-layers-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Upper-B1 multi-layer narrative structure">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Week 4 Capstone: Layering Your Story Clearly Across Time &amp; Voices
          </text>
          {visual.layers.slice(0, 3).map((layer, idx) => {
            const t = TONE_MAP[layer.tone];
            const y = 34 + idx * 58;
            return (
              <g key={layer.step}>
                <rect x="8" y={y} width="684" height="50" rx="10" fill={t.bg} stroke={t.border} strokeWidth="1.2" />
                <text x="22" y={y + 21} fill={t.accent} fontSize="10.6" fontWeight="800">
                  {layer.step} · {layer.tense}
                </text>
                <text x="22" y={y + 40} fill="#141B29" fontSize="10" fontWeight="600">
                  {layer.example}
                </text>
              </g>
            );
          })}
          <WatchOutBox y={218} title="Watch out — keeping all Week 4 layers clean together" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 29 — Past Deduction & Regret Scale
  if (visual.kind === 'past_modals_scale') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="past-modals-scale-diagram">
        <svg viewBox="0 0 700 374" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Past deduction modals and should have regrets">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Past Modals: Deduction (must/might/can’t have + V3) vs. Regret (should have + V3)
          </text>
          {visual.deductionRows.slice(0, 3).map((row, idx) => {
            const t = TONE_MAP[row.tone];
            const y = 34 + idx * 46;
            return (
              <g key={row.form}>
                <rect x="8" y={y} width="684" height="39" rx="9" fill={t.bg} stroke={t.border} strokeWidth="1.1" />
                <text x="22" y={y + 24} fill={t.accent} fontSize="10.2" fontWeight="800">
                  {row.pct}
                </text>
                <text x="148" y={y + 24} fill={t.accent} fontSize="10.4" fontWeight="800">
                  {row.form}
                </text>
                <text x="322" y={y + 24} fill="#141B29" fontSize="9.8" fontWeight="600">
                  {row.example}
                </text>
              </g>
            );
          })}

          <rect x="8" y="176" width="684" height="48" rx="10" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="196" fill="#183B7E" fontSize="10.6" fontWeight="800">
            Rule B · Hindsight &amp; Regret: should have / shouldn’t have + V3
          </text>
          <text x="22" y="214" fill="#141B29" fontSize="10" fontWeight="600">
            {visual.regretExample}
          </text>

          <WatchOutBox y={236} title="Watch out — must have vs. can’t have & should have" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 30 — Third Conditional Bridge
  if (visual.kind === 'third_conditional_bridge') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="third-conditional-bridge-diagram">
        <svg viewBox="0 0 700 344" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Third Conditional unreal past condition and imagined past result">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Third Conditional: Imagining a Different Past (Cannot Change It Now!)
          </text>

          <rect x="8" y="34" width="320" height="84" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · Unreal Past Condition
          </text>
          <text x="22" y="78" fill="#141B29" fontSize="10.4" fontWeight="700">
            {visual.ifPart}
          </text>
          <text x="22" y="102" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            If + had / hadn’t + V3 (NEVER “would have” here!)
          </text>

          <text x="350" y="82" textAnchor="middle" fill="#183B7E" fontSize="18" fontWeight="800">
            →
          </text>

          <rect x="372" y="34" width="320" height="84" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="386" y="56" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · Imagined Past Result
          </text>
          <text x="386" y="78" fill="#141B29" fontSize="10.4" fontWeight="700">
            {visual.resultPart}
          </text>
          <text x="386" y="102" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            would / wouldn’t / could have + V3
          </text>

          <rect x="8" y="128" width="684" height="66" rx="10" fill="#FFFFFF" stroke="#DCE5F2" strokeWidth="1.1" />
          <text x="22" y="150" fill="#183B7E" fontSize="10.2" fontWeight="700">
            3rd (Past): {visual.fullExample}
          </text>
          <text x="22" y="176" fill="#4E5B70" fontSize="9.8" fontWeight="600">
            2nd (Now): {visual.contrastSecond}
          </text>

          <WatchOutBox y={208} title="Watch out — classic Third Conditional traps" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 31 — Wish & If Only Timeline
  if (visual.kind === 'wish_timeline_map') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="wish-timeline-map-diagram">
        <svg viewBox="0 0 700 344" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Wish and if only for present wishes vs past regrets">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            “I wish …” / “If only …” — One Tense Back for Reality
          </text>

          <rect x="8" y="34" width="334" height="160" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="11" fontWeight="800">
            Rule A · Wishes About NOW (Past Simple / could)
          </text>
          <rect x="20" y="68" width="310" height="50" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="32" y="88" fill="#4E5B70" fontSize="9.3" fontWeight="700">
            State / habit now → Past Simple (or were)
          </text>
          <text x="32" y="108" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.presentWish}
          </text>
          <rect x="20" y="128" width="310" height="50" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="32" y="148" fill="#4E5B70" fontSize="9.3" fontWeight="700">
            Ability now → wish + could + base verb
          </text>
          <text x="32" y="168" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.couldWish}
          </text>

          <rect x="358" y="34" width="334" height="160" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="11" fontWeight="800">
            Rule B · Regrets About PAST (had / hadn’t + V3)
          </text>
          <rect x="370" y="68" width="310" height="50" rx="8" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="88" fill="#4E5B70" fontSize="9.3" fontWeight="700">
            Wish you DID something earlier → had + V3
          </text>
          <text x="382" y="108" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.pastWish}
          </text>
          <rect x="370" y="128" width="310" height="50" rx="8" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="148" fill="#4E5B70" fontSize="9.3" fontWeight="700">
            Wish you DIDN’T do it → hadn’t + V3
          </text>
          <text x="382" y="168" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.pastNegWish}
          </text>

          <WatchOutBox y={208} title="Watch out — present vs. past wish tenses" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 32 — Non-Defining Relative Clauses & Whose
  if (visual.kind === 'non_defining_relatives') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="non-defining-relatives-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Non-defining relative clauses with commas and possessive whose">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Extra Information Between Commas (, who / , which) &amp; Possessive “whose”
          </text>

          <rect x="8" y="34" width="684" height="52" rx="10" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="54" fill="#183B7E" fontSize="10.4" fontWeight="800">
            Rule A · People (, who … ,) — Extra detail, NEVER “that” after a comma!
          </text>
          <text x="22" y="75" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.commaWhoExample}
          </text>

          <rect x="8" y="94" width="684" height="52" rx="10" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="114" fill="#183B7E" fontSize="10.4" fontWeight="800">
            Rule A · Things / Places (, which … ,) — Can even refer to a whole clause!
          </text>
          <text x="22" y="135" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.commaWhichExample}
          </text>

          <rect x="8" y="154" width="684" height="52" rx="10" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="22" y="174" fill="#157A4B" fontSize="10.4" fontWeight="800">
            Rule B · Possession: whose + noun (= his / her / its / their + noun)
          </text>
          <text x="22" y="195" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.whoseExample}
          </text>

          <WatchOutBox y={220} title="Watch out — comma + that & whose vs. who’s" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 33 — Causative vs. Reflexive
  if (visual.kind === 'causative_vs_reflexive') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="causative-vs-reflexive-diagram">
        <svg viewBox="0 0 700 330" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Causative have or get something done vs reflexive pronouns">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Hire a Pro (have / get + object + V3) vs. Do It Yourself (by myself)
          </text>

          <rect x="8" y="34" width="334" height="146" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="11" fontWeight="800">
            Rule A · Someone Else Does It (Causative)
          </text>
          <rect x="20" y="68" width="310" height="28" rx="7" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="32" y="86" fill="#183B7E" fontSize="10.2" fontWeight="800">
            {visual.proFormula}
          </text>
          <text x="22" y="122" fill="#141B29" fontSize="10.2" fontWeight="700">
            {visual.proExample}
          </text>
          <text x="22" y="150" fill="#4E5B70" fontSize="9.4" fontWeight="600">
            Put the OBJECT before the past participle (V3)!
          </text>

          <rect x="358" y="34" width="334" height="146" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="11" fontWeight="800">
            Rule B · You Do It Yourself (Reflexive)
          </text>
          <rect x="370" y="68" width="310" height="28" rx="7" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="86" fill="#157A4B" fontSize="10.2" fontWeight="800">
            {visual.diyFormula}
          </text>
          <text x="372" y="122" fill="#141B29" fontSize="10.2" fontWeight="700">
            {visual.diyExample}
          </text>
          <text x="372" y="150" fill="#4E5B70" fontSize="9.4" fontWeight="600">
            by myself / yourself / ourselves · on my own
          </text>

          <WatchOutBox y={194} title="Watch out — causative word order & reflexives" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 34 — Meaning-Changing Verbs (-ing vs. to)
  if (visual.kind === 'verb_meaning_split') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="verb-meaning-split-diagram">
        <svg viewBox="0 0 700 374" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Remember, forget, stop, and try meaning changes with -ing vs to">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Four Everyday Verbs Whose Meaning Changes with -ing vs. to-Infinitive
          </text>
          {visual.rows.slice(0, 4).map((row, idx) => {
            const y = 34 + idx * 46;
            return (
              <g key={row.verb}>
                <rect x="8" y={y} width="94" height="38" rx="8" fill="#183B7E" />
                <text x="55" y={y + 23} textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="800">
                  {row.verb}
                </text>
                <rect x="110" y={y} width="286" height="38" rx="8" fill="#EEF3FA" stroke="#C6D5EE" />
                <text x="122" y={y + 23} fill="#141B29" fontSize="9.5" fontWeight="600">
                  {row.ingMeaning}
                </text>
                <rect x="404" y={y} width="288" height="38" rx="8" fill="#EBF6F0" stroke="#B8DEC8" />
                <text x="416" y={y + 23} fill="#141B29" fontSize="9.5" fontWeight="600">
                  {row.toMeaning}
                </text>
              </g>
            );
          })}
          <WatchOutBox y={232} title="Watch out — memory/experiment (-ing) vs. task/effort (to)" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 35 — Future Continuous vs. Future Perfect
  if (visual.kind === 'future_cont_vs_perf') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="future-cont-vs-perf-diagram">
        <svg viewBox="0 0 700 344" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Future Continuous in progress vs Future Perfect already completed">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Looking Ahead: In Progress at a Moment vs. Finished Before a Deadline
          </text>

          <line x1="28" y1="68" x2="664" y2="68" stroke="#B5C4DC" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="660,62 674,68 660,74" fill="#B5C4DC" />
          <circle cx="90" cy="68" r="6" fill="#C93B2B" />
          <text x="90" y="50" textAnchor="middle" fill="#C93B2B" fontSize="10.5" fontWeight="800">
            NOW
          </text>
          <rect x="220" y="58" width="160" height="20" rx="10" fill="#EEF3FA" stroke="#183B7E" strokeWidth="1.8" />
          <text x="300" y="72" textAnchor="middle" fill="#183B7E" fontSize="9.5" fontWeight="800">
            will be + -ing
          </text>
          <line x1="535" y1="42" x2="535" y2="90" stroke="#157A4B" strokeWidth="2.4" strokeDasharray="4 3" />
          <circle cx="535" cy="68" r="7" fill="#157A4B" />
          <text x="535" y="38" textAnchor="middle" fill="#157A4B" fontSize="10.2" fontWeight="800">
            BY deadline → will have + V3
          </text>

          <rect x="8" y="102" width="334" height="92" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="124" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · Future Continuous ({visual.contTime})
          </text>
          <text x="22" y="148" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.contExample}
          </text>
          <text x="22" y="172" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            Snapshot in the middle of an action at a future time
          </text>

          <rect x="358" y="102" width="334" height="92" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="124" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · Future Perfect ({visual.perfTime})
          </text>
          <text x="372" y="148" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.perfExample}
          </text>
          <text x="372" y="172" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            Completed BEFORE a deadline (by Friday / by 2030)
          </text>

          <WatchOutBox y={208} title="Watch out — will be + -ing vs. will have + V3" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 36 — Despite / In Spite Of vs. Although + Unless / In Case
  if (visual.kind === 'despite_unless_incase') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="despite-unless-incase-diagram">
        <svg viewBox="0 0 700 348" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Despite and in spite of vs although, plus unless and in case">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Preposition Contrast (despite) &amp; Smart Conditions (unless / in case)
          </text>

          <rect x="8" y="34" width="334" height="164" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · despite / in spite of (+ noun / -ing)
          </text>
          <rect x="20" y="68" width="310" height="52" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="32" y="87" fill="#183B7E" fontSize="9.3" fontWeight="800">
            Preposition + noun / -ing (NO “of” after despite!)
          </text>
          <text x="32" y="108" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.despiteExample}
          </text>
          <rect x="20" y="130" width="310" height="52" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="32" y="149" fill="#4E5B70" fontSize="9.3" fontWeight="700">
            Compare: although + SUBJECT + VERB
          </text>
          <text x="32" y="170" fill="#141B29" fontSize="9.8" fontWeight="600">
            {visual.althoughExample}
          </text>

          <rect x="358" y="34" width="334" height="164" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · unless (= if…not) &amp; in case (precaution)
          </text>
          <rect x="370" y="68" width="310" height="52" rx="8" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="87" fill="#157A4B" fontSize="9.3" fontWeight="800">
            unless + positive verb (never double negative!)
          </text>
          <text x="382" y="108" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.unlessExample}
          </text>
          <rect x="370" y="130" width="310" height="52" rx="8" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="149" fill="#157A4B" fontSize="9.3" fontWeight="800">
            in case + Present Simple (prepare beforehand!)
          </text>
          <text x="382" y="170" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.inCaseExample}
          </text>

          <WatchOutBox y={212} title="Watch out — despite of, unless + not & in case + will" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 37 — Used To Trio (be used to / get used to / used to)
  if (visual.kind === 'used_to_trio') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="used-to-trio-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Be used to, get used to, and past habit used to">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Three “Used To” Patterns — Spot What Follows “to”!
          </text>
          {visual.cards.slice(0, 3).map((card, idx) => {
            const t = TONE_MAP[card.tone];
            const y = 34 + idx * 58;
            return (
              <g key={card.tag}>
                <rect x="8" y={y} width="684" height="50" rx="10" fill={t.bg} stroke={t.border} strokeWidth="1.2" />
                <text x="22" y={y + 21} fill={t.accent} fontSize="10.6" fontWeight="800">
                  {card.tag}  ·  {card.formula}
                </text>
                <text x="22" y={y + 40} fill="#141B29" fontSize="10" fontWeight="600">
                  {card.example}
                </text>
              </g>
            );
          })}
          <WatchOutBox y={218} title="Watch out — preposition “to” (-ing) vs. infinitive “to” (base)" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 38 — So / Such & Too / Enough Result Clauses
  if (visual.kind === 'so_such_result') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="so-such-result-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="So vs such result clauses and too or enough with infinitives">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Emphasis &amp; Results: so + adj vs. such + noun, plus too / enough + to
          </text>

          <rect x="8" y="34" width="334" height="96" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · {visual.soFormula}
          </text>
          <text x="22" y="82" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.soExample}
          </text>
          <text x="22" y="108" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            No noun directly after the adjective!
          </text>

          <rect x="358" y="34" width="334" height="96" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="372" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · {visual.suchFormula}
          </text>
          <text x="372" y="82" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.suchExample}
          </text>
          <text x="372" y="108" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            Always pair “such” with a noun phrase (a/an for singular)!
          </text>

          <rect x="8" y="142" width="684" height="62" rx="10" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="22" y="164" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · too + adj + (for …) + to-verb   ·   adj + enough + (for …) + to-verb
          </text>
          <text x="22" y="188" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.tooEnoughExample}
          </text>

          <WatchOutBox y={218} title="Watch out — so vs. such & too/enough placement" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 39 — Double Comparatives & Equal Comparisons
  if (visual.kind === 'double_comparatives') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="double-comparatives-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Double comparatives and as...as equal comparisons">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Parallel Scaling (The + comp…, the + comp…) &amp; Equal / Big-Gap Comparisons
          </text>

          <rect x="8" y="34" width="684" height="68" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · Double Comparatives: The + comparative …, the + comparative …
          </text>
          <text x="22" y="82" fill="#141B29" fontSize="10.6" fontWeight="700">
            {visual.doubleExample}
          </text>

          <rect x="8" y="114" width="334" height="88" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="22" y="136" fill="#157A4B" fontSize="10.6" fontWeight="800">
            Rule B · (not) as + BASE adj/adv + as
          </text>
          <text x="22" y="160" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.asAsExample}
          </text>
          <text x="22" y="184" fill="#4E5B70" fontSize="9.2" fontWeight="600">
            Keep the base form between as … as!
          </text>

          <rect x="358" y="114" width="334" height="88" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="136" fill="#157A4B" fontSize="10.6" fontWeight="800">
            Rule B · Modifiers: much / far / a bit + comp.
          </text>
          <text x="372" y="160" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.modifierExample}
          </text>
          <text x="372" y="184" fill="#4E5B70" fontSize="9.2" fontWeight="600">
            Use “much / far” (NOT “very”) before comparatives!
          </text>

          <WatchOutBox y={216} title="Watch out — classic advanced comparison traps" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 40 — Had Better vs. Would Rather / Prefer
  if (visual.kind === 'had_better_would_rather') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="had-better-would-rather-diagram">
        <svg viewBox="0 0 700 348" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Had better urgent advice vs would rather and prefer">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Urgent Warning (had better) vs. Personal Choice (would rather / prefer)
          </text>

          <rect x="8" y="34" width="334" height="164" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · had better (’d better) + BASE verb
          </text>
          <rect x="20" y="68" width="310" height="52" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="32" y="87" fill="#183B7E" fontSize="9.3" fontWeight="800">
            Positive warning (present/future, NO “to”!)
          </text>
          <text x="32" y="108" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.betterExample}
          </text>
          <rect x="20" y="130" width="310" height="52" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="32" y="149" fill="#C93B2B" fontSize="9.3" fontWeight="800">
            Negative: had better NOT + base verb
          </text>
          <text x="32" y="170" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.betterNegExample}
          </text>

          <rect x="358" y="34" width="334" height="164" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · would rather (than) vs. prefer (-ing to -ing)
          </text>
          <rect x="370" y="68" width="310" height="52" rx="8" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="87" fill="#157A4B" fontSize="9.3" fontWeight="800">
            would rather + BASE verb + than + BASE verb
          </text>
          <text x="382" y="108" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.ratherExample}
          </text>
          <rect x="370" y="130" width="310" height="52" rx="8" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="149" fill="#157A4B" fontSize="9.3" fontWeight="800">
            prefer + -ing + to + -ing (general preference)
          </text>
          <text x="382" y="170" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.preferExample}
          </text>

          <WatchOutBox y={212} title="Watch out — no “to” after had better / would rather" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 41 — Extended Passive Map
  if (visual.kind === 'extended_passive_map') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="extended-passive-map-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Continuous passive, present perfect passive, and modal passive">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Extended Passive Voice: Keep “be” in the Right Tense + V3
          </text>
          {visual.rows.slice(0, 3).map((row, idx) => {
            const t = TONE_MAP[row.tone];
            const y = 34 + idx * 58;
            return (
              <g key={row.label}>
                <rect x="8" y={y} width="684" height="50" rx="10" fill={t.bg} stroke={t.border} strokeWidth="1.2" />
                <text x="22" y={y + 21} fill={t.accent} fontSize="10.6" fontWeight="800">
                  {row.label}  ·  {row.formula}
                </text>
                <text x="22" y={y + 40} fill="#141B29" fontSize="10" fontWeight="600">
                  {row.example}
                </text>
              </g>
            );
          })}
          <WatchOutBox y={218} title="Watch out — being vs. been & modal + be + V3" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 42 — Cleft Sentences Emphasis Map
  if (visual.kind === 'cleft_emphasis_map') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="cleft-emphasis-map-diagram">
        <svg viewBox="0 0 700 330" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="What-cleft and It-cleft sentences for spoken emphasis">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Natural Spoken Emphasis: Put the Spotlight on What Truly Matters
          </text>

          <rect x="8" y="34" width="334" height="146" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="11" fontWeight="800">
            Rule A · What-Clefts (Spotlight an Idea / Action)
          </text>
          <rect x="20" y="68" width="310" height="28" rx="7" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="32" y="86" fill="#183B7E" fontSize="10" fontWeight="800">
            {visual.whatFormula}
          </text>
          <text x="22" y="122" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.whatExample}
          </text>
          <text x="22" y="150" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            Don’t forget “is / was” linking the What-clause to the focus!
          </text>

          <rect x="358" y="34" width="334" height="146" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="11" fontWeight="800">
            Rule B · It-Clefts (Spotlight a Person / Thing / Time)
          </text>
          <rect x="370" y="68" width="310" height="28" rx="7" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="86" fill="#157A4B" fontSize="10" fontWeight="800">
            {visual.itFormula}
          </text>
          <text x="372" y="122" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.itExample}
          </text>
          <text x="372" y="150" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            Use “It was … who/that …” for past focus, “It is …” for present
          </text>

          <WatchOutBox y={194} title="Watch out — classic cleft sentence slips" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  return null;
}
