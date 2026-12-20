import type { ReactNode } from 'react';
import type { LessonDefinition } from '../lessons';

type Visual = LessonDefinition['grammar']['visual'];

const TONE_MAP = {
  blue: { bg: '#EEF3FA', border: '#C6D5EE', accent: '#183B7E' },
  green: { bg: '#EBF6F0', border: '#B8DEC8', accent: '#157A4B' },
  amber: { bg: '#FFFBF5', border: '#EAD8B8', accent: '#9A5B06' },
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

function ThreeBandCardsDiagram({
  testId,
  ariaLabel,
  heading,
  watchTitle,
  rows,
  watchOut,
}: {
  testId: string;
  ariaLabel: string;
  heading: string;
  watchTitle: string;
  rows: readonly { title: string; subtitle?: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
  watchOut: readonly { bad: string; good: string }[];
}) {
  const bandH = 54;
  const bandGap = 10;
  const listStartY = 34;
  const watchY = listStartY + rows.length * (bandH + bandGap) + 6;
  const totalH = watchY + 34 + watchOut.length * 23 + 12;
  return (
    <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid={testId}>
      <svg viewBox={`0 0 700 ${totalH}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label={ariaLabel}>
        <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
          {heading}
        </text>
        {rows.slice(0, 3).map((row, idx) => {
          const t = TONE_MAP[row.tone];
          const y = listStartY + idx * (bandH + bandGap);
          return (
            <g key={row.title}>
              <rect x="8" y={y} width="684" height={bandH} rx="10" fill={t.bg} stroke={t.border} strokeWidth="1.2" />
              <text x="22" y={y + 21} fill={t.accent} fontSize="10.6" fontWeight="800">
                {row.title}
                {row.subtitle ? `  ·  ${row.subtitle}` : ''}
              </text>
              <text x="22" y={y + 41} fill="#141B29" fontSize="10.1" fontWeight="700">
                {row.example}
              </text>
            </g>
          );
        })}
        <WatchOutBox y={watchY} title={watchTitle} items={watchOut} />
      </svg>
    </div>
  );
}

export function renderGrammarVisualW710(visual: Visual): ReactNode {
  // Day 43 — Future Time Clauses (when / as soon as / until + Present Simple)
  if (visual.kind === 'future_time_clauses') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="future-time-clauses-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Future time clauses with Present Simple and will">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Future Time Clauses: Present Simple After the Time Word + “will” in the Main Clause
          </text>

          {/* Left: Time clause */}
          <rect x="8" y="34" width="318" height="96" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · Time Clause (Present Simple — NO “will”!)
          </text>
          <text x="22" y="79" fill="#141B29" fontSize="10.2" fontWeight="700">
            {visual.timeClauseExample}
          </text>
          <text x="22" y="101" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            Markers: {visual.markers.join(' · ')}
          </text>
          <text x="22" y="118" fill="#C93B2B" fontSize="9.2" fontWeight="700">
            Never put “will” right after when / as soon as / until!
          </text>

          <text x="348" y="86" textAnchor="middle" fill="#183B7E" fontSize="16" fontWeight="800">
            →
          </text>

          {/* Right: Main clause */}
          <rect x="370" y="34" width="322" height="96" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="384" y="56" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · Main Future Result (will / going to / imperative)
          </text>
          <text x="384" y="79" fill="#141B29" fontSize="10.2" fontWeight="700">
            {visual.mainClauseExample}
          </text>
          <text x="384" y="101" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            Can go FIRST or SECOND (add comma if time clause is first)
          </text>
          <text x="384" y="118" fill="#157A4B" fontSize="9.2" fontWeight="700">
            Works with will, won’t, going to, or commands!
          </text>

          {/* Combined banner */}
          <rect x="8" y="142" width="684" height="54" rx="10" fill="#FFFFFF" stroke="#DCE5F2" strokeWidth="1.2" />
          <text x="22" y="164" fill="#183B7E" fontSize="9.8" fontWeight="800">
            Full Future Plan Pattern
          </text>
          <text x="22" y="183" fill="#141B29" fontSize="10.3" fontWeight="700">
            {visual.fullExample}
          </text>

          <WatchOutBox y={210} title="Watch out — classic future time clause slips" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 44 — Indefinite Pronouns Grid
  if (visual.kind === 'indefinite_pronouns_grid') {
    const rows = visual.rows.slice(0, 4);
    const watchY = 34 + rows.length * 36 + 44;
    const totalH = watchY + 34 + visual.watchOut.length * 23 + 12;
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="indefinite-pronouns-grid-diagram">
        <svg viewBox={`0 0 700 ${totalH}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Indefinite pronouns grid for people, things, and places">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Indefinite Pronouns: People, Things &amp; Places (+ Singular Verb!)
          </text>
          {rows.map((r, idx) => {
            const t = TONE_MAP[r.tone];
            const y = 34 + idx * 36;
            return (
              <g key={r.prefix}>
                <rect x="8" y={y} width="104" height="30" rx="8" fill={t.accent} />
                <text x="60" y={y + 19} textAnchor="middle" fill="#FFFFFF" fontSize="10.4" fontWeight="800">
                  {r.prefix}
                </text>
                <rect x="122" y={y} width="184" height="30" rx="8" fill={t.bg} stroke={t.border} />
                <text x="134" y={y + 19} fill="#141B29" fontSize="9.8" fontWeight="700">
                  {r.person}
                </text>
                <rect x="316" y={y} width="184" height="30" rx="8" fill={t.bg} stroke={t.border} />
                <text x="328" y={y + 19} fill="#141B29" fontSize="9.8" fontWeight="700">
                  {r.thing}
                </text>
                <rect x="510" y={y} width="182" height="30" rx="8" fill={t.bg} stroke={t.border} />
                <text x="522" y={y + 19} fill="#141B29" fontSize="9.8" fontWeight="700">
                  {r.place}
                </text>
              </g>
            );
          })}
          <rect x="8" y={34 + rows.length * 36 + 4} width="684" height="30" rx="8" fill="#FFFFFF" stroke="#C6D5EE" />
          <text x="22" y={34 + rows.length * 36 + 23} fill="#183B7E" fontSize="9.8" fontWeight="800">
            Key Rule: {visual.singularNote}
          </text>
          <WatchOutBox y={watchY} title="Watch out — double negatives & singular verbs" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 45 — Both / Either / Neither
  if (visual.kind === 'both_either_neither') {
    return (
      <ThreeBandCardsDiagram
        testId="both-either-neither-diagram"
        ariaLabel="Both and, either or, and neither nor pairing rules"
        heading="Pairing Two Choices Cleanly: both … and · either … or · neither … nor"
        watchTitle="Watch out — pairing mismatches & double negatives"
        rows={visual.cards.map((c) => ({ title: c.pair, subtitle: c.meaning, example: c.example, tone: c.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 46 — Prepositions of Time
  if (visual.kind === 'time_prepositions_map') {
    return (
      <ThreeBandCardsDiagram
        testId="time-prepositions-map-diagram"
        ariaLabel="Time prepositions at on in, by vs until, and during vs while vs for"
        heading="Time Prepositions: Exact Points (at/on/in) · Deadlines (by vs. until) · Spans (during/while/for)"
        watchTitle="Watch out — by vs. until & during vs. while"
        rows={visual.groups.map((g) => ({ title: g.label, subtitle: g.forms, example: g.example, tone: g.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 47 — Adverbs of Manner & Tricky Pairs
  if (visual.kind === 'adverbs_tricky_pairs') {
    const pairs = visual.pairs.slice(0, 4);
    const noteY = 34 + pairs.length * 34 + 6;
    const watchY = noteY + 42;
    const totalH = watchY + 34 + visual.watchOut.length * 23 + 12;
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="adverbs-tricky-pairs-diagram">
        <svg viewBox={`0 0 700 ${totalH}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Adjectives vs adverbs and tricky adverb pairs">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Adverbs of Manner &amp; Meaning-Changing Pairs (good/well · hard/hardly · late/lately)
          </text>
          {pairs.map((p, idx) => {
            const y = 34 + idx * 34;
            return (
              <g key={p.adj}>
                <rect x="8" y={y} width="160" height="28" rx="8" fill="#EEF3FA" stroke="#C6D5EE" />
                <text x="20" y={y + 18} fill="#183B7E" fontSize="9.9" fontWeight="800">
                  {p.adj}
                </text>
                <rect x="176" y={y} width="180" height="28" rx="8" fill="#EBF6F0" stroke="#B8DEC8" />
                <text x="188" y={y + 18} fill="#157A4B" fontSize="9.9" fontWeight="800">
                  {p.adv}
                </text>
                <rect x="364" y={y} width="328" height="28" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
                <text x="376" y={y + 18} fill="#4E5B70" fontSize="9.5" fontWeight="600">
                  {p.note}
                </text>
              </g>
            );
          })}
          <rect x="8" y={noteY} width="684" height="32" rx="8" fill="#EEF3FA" stroke="#C6D5EE" />
          <text x="22" y={noteY + 20} fill="#141B29" fontSize="9.9" fontWeight="700">
            Word Order: {visual.positionExample}
          </text>
          <WatchOutBox y={watchY} title="Watch out — adjective vs. adverb & word order" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 48 — Zero Conditional vs. First Conditional
  if (visual.kind === 'zero_vs_first_cond') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="zero-vs-first-cond-diagram">
        <svg viewBox="0 0 700 352" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Zero Conditional always true vs First Conditional specific future">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Zero Conditional (Always True Facts) vs. First Conditional (One Specific Future)
          </text>

          <rect x="8" y="34" width="334" height="114" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · Zero Conditional (100% Always True)
          </text>
          <rect x="20" y="66" width="310" height="26" rx="7" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="30" y="83" fill="#183B7E" fontSize="9.8" fontWeight="800">
            {visual.zeroFormula}
          </text>
          <text x="22" y="114" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.zeroExample}
          </text>
          <text x="22" y="135" fill="#4E5B70" fontSize="9.2" fontWeight="600">
            Facts, habits, science &amp; rules — “if” ≈ “whenever”
          </text>

          <rect x="358" y="34" width="334" height="114" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · First Conditional (Specific Future Plan)
          </text>
          <rect x="370" y="66" width="310" height="26" rx="7" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="380" y="83" fill="#157A4B" fontSize="9.8" fontWeight="800">
            {visual.firstFormula}
          </text>
          <text x="372" y="114" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.firstExample}
          </text>
          <text x="372" y="135" fill="#4E5B70" fontSize="9.2" fontWeight="600">
            One real upcoming possibility — result uses “will / won’t”
          </text>

          <rect x="8" y="158" width="684" height="34" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="22" y="179" fill="#183B7E" fontSize="9.8" fontWeight="700">
            when vs. if: {visual.whenVsIfNote}
          </text>

          <WatchOutBox y={206} title="Watch out — Zero vs. First Conditional & if vs. when" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 49 — Reference Words (one/ones & another/other/the other/others)
  if (visual.kind === 'reference_words_map') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="reference-words-map-diagram">
        <svg viewBox="0 0 700 350" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="One and ones vs another, other, the other, and others">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Avoiding Repetition: one / ones &amp; another / other / the other / others
          </text>

          <rect x="8" y="34" width="334" height="156" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · one (Singular) vs. ones (Plural)
          </text>
          <rect x="20" y="68" width="310" height="50" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="32" y="86" fill="#183B7E" fontSize="9.4" fontWeight="800">
            Singular countable noun → one
          </text>
          <text x="32" y="106" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.oneExample}
          </text>
          <rect x="20" y="126" width="310" height="50" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="32" y="144" fill="#183B7E" fontSize="9.4" fontWeight="800">
            Plural countable noun → ones
          </text>
          <text x="32" y="164" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.onesExample}
          </text>

          <rect x="358" y="34" width="334" height="156" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · another vs. other / the other / others
          </text>
          <rect x="370" y="68" width="310" height="50" rx="8" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="86" fill="#157A4B" fontSize="9.4" fontWeight="800">
            another + SINGULAR (= one more / different)
          </text>
          <text x="382" y="106" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.anotherExample}
          </text>
          <rect x="370" y="126" width="310" height="50" rx="8" fill="#FFFFFF" stroke="#CFE7D9" />
          <text x="382" y="144" fill="#157A4B" fontSize="9.4" fontWeight="800">
            other + PLURAL · the other (2nd of 2) · others (no noun)
          </text>
          <text x="382" y="164" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.otherExample}
          </text>

          <WatchOutBox y={204} title="Watch out — another + plural & others + noun" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 50 — Make vs. Do Collocations
  if (visual.kind === 'make_vs_do_collocations') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="make-vs-do-collocations-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Make vs do collocation guide">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Natural Verb Collocations: MAKE (Create / Decide) vs. DO (Tasks / Work / Favors)
          </text>

          <rect x="8" y="34" width="334" height="128" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · MAKE (Create, Produce, Plan, Speak)
          </text>
          {visual.makeItems.slice(0, 4).map((item, idx) => (
            <text key={item} x="22" y={80 + idx * 20} fill="#141B29" fontSize="9.9" fontWeight="700">
              • {item}
            </text>
          ))}

          <rect x="358" y="34" width="334" height="128" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · DO (Tasks, Duties, Study, Errands)
          </text>
          {visual.doItems.slice(0, 4).map((item, idx) => (
            <text key={item} x="372" y={80 + idx * 20} fill="#141B29" fontSize="9.9" fontWeight="700">
              • {item}
            </text>
          ))}

          <rect x="8" y="172" width="684" height="30" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="22" y="191" fill="#4E5B70" fontSize="9.6" fontWeight="700">
            {visual.extraNote}
          </text>

          <WatchOutBox y={214} title="Watch out — classic make vs. do mix-ups" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 51 — Adjective + Preposition Map
  if (visual.kind === 'adj_preposition_map') {
    return (
      <ThreeBandCardsDiagram
        testId="adj-preposition-map-diagram"
        ariaLabel="Adjective plus preposition pairs grouped by preposition"
        heading="Adjective + Preposition Pairs (Learn Each Adjective Together with Its Partner!)"
        watchTitle="Watch out — wrong prepositions & -ing after prepositions"
        rows={visual.groups.map((g) => ({
          title: `Partner: "${g.prep}"`,
          subtitle: 'Follow with noun or verb-ing',
          example: g.examples.join('  ·  '),
          tone: g.tone,
        }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 52 — Verb + Preposition Map
  if (visual.kind === 'verb_preposition_map') {
    const pairs = visual.pairs.slice(0, 4);
    const noteY = 34 + pairs.length * 34 + 6;
    const watchY = noteY + 42;
    const totalH = watchY + 34 + visual.watchOut.length * 23 + 12;
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="verb-preposition-map-diagram">
        <svg viewBox={`0 0 700 ${totalH}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Verb plus preposition natural pairs">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            High-Frequency Verb + Preposition Pairs (Fixed Partners in Natural English)
          </text>
          {pairs.map((p, idx) => {
            const y = 34 + idx * 34;
            return (
              <g key={p.verbPrep}>
                <rect x="8" y={y} width="186" height="28" rx="8" fill="#183B7E" />
                <text x="101" y={y + 18} textAnchor="middle" fill="#FFFFFF" fontSize="10.1" fontWeight="800">
                  {p.verbPrep}
                </text>
                <rect x="204" y={y} width="488" height="28" rx="8" fill="#EEF3FA" stroke="#C6D5EE" />
                <text x="218" y={y + 18} fill="#141B29" fontSize="9.9" fontWeight="700">
                  {p.example}
                </text>
              </g>
            );
          })}
          <rect x="8" y={noteY} width="684" height="32" rx="8" fill="#EBF6F0" stroke="#B8DEC8" />
          <text x="22" y={noteY + 20} fill="#157A4B" fontSize="9.8" fontWeight="800">
            Verb-ing Rule: {visual.ingNote}
          </text>
          <WatchOutBox y={watchY} title="Watch out — missing or mismatched verb prepositions" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 53 — Prepositions of Place & Movement
  if (visual.kind === 'place_movement_preps') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="place-movement-preps-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Prepositions of place in on at vs movement into across through along">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Location (in / on / at) vs. Movement Paths (into / out of / across / through / along)
          </text>

          <rect x="8" y="34" width="334" height="164" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="55" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · Static Location (Where?)
          </text>
          {visual.staticRows.slice(0, 3).map((r, idx) => (
            <g key={r.prep}>
              <rect x="20" y={65 + idx * 42} width="310" height="36" rx="7" fill="#FFFFFF" stroke="#DCE5F2" />
              <text x="30" y={81 + idx * 42} fill="#183B7E" fontSize="9.6" fontWeight="800">
                {r.prep} — {r.rule}
              </text>
              <text x="30" y={95 + idx * 42} fill="#141B29" fontSize="9.4" fontWeight="600">
                {r.example}
              </text>
            </g>
          ))}

          <rect x="358" y="34" width="334" height="164" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="55" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · Direction &amp; Movement (Which Way?)
          </text>
          {visual.movementArrows.slice(0, 4).map((m, idx) => (
            <g key={m.prep}>
              <rect x="370" y={65 + idx * 31} width="310" height="25" rx="7" fill="#FFFFFF" stroke="#CFE7D9" />
              <text x="382" y={82 + idx * 31} fill="#157A4B" fontSize="9.8" fontWeight="800">
                {m.prep}
              </text>
              <text x="462" y={82 + idx * 31} fill="#141B29" fontSize="9.5" fontWeight="600">
                → {m.cue}
              </text>
            </g>
          ))}

          <WatchOutBox y={212} title="Watch out — static location vs. movement traps" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 54 — Tricky Verb Objects (explain it to me / suggest -ing / borrow vs lend / bring vs take)
  if (visual.kind === 'tricky_verb_objects') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="tricky-verb-objects-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Explain it to me, suggest -ing, borrow vs lend, and bring vs take">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Tricky Verb Objects: “explain it to me” · “suggest + -ing” · borrow/lend · bring/take
          </text>

          <rect x="8" y="34" width="334" height="162" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · Verbs That Need “to + person” or “-ing”
          </text>
          <rect x="20" y="68" width="310" height="52" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="30" y="86" fill="#183B7E" fontSize="9.4" fontWeight="800">
            explain / describe + THING + to + PERSON
          </text>
          <text x="30" y="106" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.toVerbsExample}
          </text>
          <rect x="20" y="128" width="310" height="54" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="30" y="146" fill="#183B7E" fontSize="9.4" fontWeight="800">
            suggest / recommend + -ing OR that + subject + verb
          </text>
          <text x="30" y="166" fill="#141B29" fontSize="9.8" fontWeight="700">
            {visual.suggestExample}
          </text>

          <rect x="358" y="34" width="334" height="162" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · Direction-Sensitive Verb Pairs
          </text>
          {visual.pairContrasts.slice(0, 3).map((pc, idx) => (
            <g key={pc.left}>
              <rect x="370" y={68 + idx * 41} width="310" height="35" rx="7" fill="#FFFFFF" stroke="#CFE7D9" />
              <text x="380" y={83 + idx * 41} fill="#157A4B" fontSize="9.5" fontWeight="800">
                {pc.left}
              </text>
              <text x="380" y={97 + idx * 41} fill="#141B29" fontSize="9.3" fontWeight="600">
                vs. {pc.right}
              </text>
            </g>
          ))}

          <WatchOutBox y={210} title="Watch out — “explain me”, “suggest to” & borrow/lend" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 55 — Whole-Group Determiners
  if (visual.kind === 'whole_group_determiners') {
    return (
      <ThreeBandCardsDiagram
        testId="whole-group-determiners-diagram"
        ariaLabel="All, every, each, whole, most, and none of determiners"
        heading="Whole-Group Determiners: all / every / whole / each · most (of) · none of"
        watchTitle="Watch out — every + plural, whole + plural & most of"
        rows={visual.cards.map((c) => ({ title: c.tag, subtitle: c.pattern, example: c.example, tone: c.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 56 — Polite Requests, Offers & Invitations
  if (visual.kind === 'polite_requests_scale') {
    return (
      <ThreeBandCardsDiagram
        testId="polite-requests-scale-diagram"
        ariaLabel="Polite requests and offers ladder from warm casual to extra courteous"
        heading="Polite Requests & Offers: Match the Grammar Frame to the Moment"
        watchTitle="Watch out — Would you mind + -ing & statement order"
        rows={visual.levels.map((l) => ({ title: l.toneLabel, subtitle: l.frame, example: l.example, tone: l.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 57 — Purpose, Addition & Result Linkers
  if (visual.kind === 'purpose_result_linkers') {
    return (
      <ThreeBandCardsDiagram
        testId="purpose-result-linkers-diagram"
        ariaLabel="Purpose, result, and addition linkers in connected speech"
        heading="Linking Ideas Smoothly: Purpose (so that / in order to) · Result (therefore) · Addition (as well as)"
        watchTitle="Watch out — so that + clause vs. in order to + base verb"
        rows={visual.rows.map((r) => ({ title: r.role, subtitle: r.linkers, example: r.example, tone: r.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 58 — Opinions & Softening Language
  if (visual.kind === 'opinions_softening_map') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="opinions-softening-map-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Sharing opinions and politely disagreeing with softening language">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Natural B1 Discussion: Sharing Views + Disagreeing Politely Without Sounding Blunt
          </text>

          <rect x="8" y="34" width="334" height="126" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · Sharing an Opinion &amp; Hedging
          </text>
          {visual.shareFrames.slice(0, 4).map((f, idx) => (
            <text key={f} x="22" y={80 + idx * 19} fill="#141B29" fontSize="9.8" fontWeight="700">
              • {f}
            </text>
          ))}

          <rect x="358" y="34" width="334" height="126" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · Agreeing First, Then Adding Your Counterpoint
          </text>
          {visual.disagreeFrames.slice(0, 4).map((f, idx) => (
            <text key={f} x="372" y={80 + idx * 19} fill="#141B29" fontSize="9.8" fontWeight="700">
              • {f}
            </text>
          ))}

          <rect x="8" y="170" width="684" height="32" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
          <text x="22" y="190" fill="#183B7E" fontSize="9.7" fontWeight="800">
            Softening Tip: {visual.softenerNote}
          </text>

          <WatchOutBox y={214} title="Watch out — I am agree, tend to + -ing & blunt traps" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 59 — Weighing Options Scale
  if (visual.kind === 'weighing_options_scale') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="weighing-options-scale-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Weighing two sides with on the one hand, worth -ing, and instead of -ing">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Weighing Options: Balancing Two Sides + “worth + -ing” &amp; “instead of + -ing”
          </text>

          <rect x="8" y="34" width="334" height="90" rx="11" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1.2" />
          <text x="22" y="56" fill="#183B7E" fontSize="10.6" fontWeight="800">
            Rule A · On the one hand…
          </text>
          <text x="22" y="80" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.leftSide}
          </text>
          <text x="22" y="106" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            Introduce advantage or point #1 clearly
          </text>

          <rect x="358" y="34" width="334" height="90" rx="11" fill="#EBF6F0" stroke="#B8DEC8" strokeWidth="1.2" />
          <text x="372" y="56" fill="#157A4B" fontSize="10.6" fontWeight="800">
            Rule A · On the other hand…
          </text>
          <text x="372" y="80" fill="#141B29" fontSize="10" fontWeight="700">
            {visual.rightSide}
          </text>
          <text x="372" y="106" fill="#4E5B70" fontSize="9.3" fontWeight="600">
            Balance with the tradeoff or point #2
          </text>

          <rect x="8" y="136" width="334" height="62" rx="10" fill="#FFFFFF" stroke="#C6D5EE" />
          <text x="22" y="156" fill="#183B7E" fontSize="9.8" fontWeight="800">
            Rule B · be worth + -ing (NEVER “worth to”)
          </text>
          <text x="22" y="179" fill="#141B29" fontSize="9.9" fontWeight="700">
            {visual.worthExample}
          </text>

          <rect x="358" y="136" width="334" height="62" rx="10" fill="#FFFFFF" stroke="#B8DEC8" />
          <text x="372" y="156" fill="#157A4B" fontSize="9.8" fontWeight="800">
            Rule B · instead of + noun / -ing
          </text>
          <text x="372" y="179" fill="#141B29" fontSize="9.9" fontWeight="700">
            {visual.insteadExample}
          </text>

          <WatchOutBox y={212} title="Watch out — worth to, instead of + base verb & hand pairing" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 60 — Numbers, Frequency & Trends
  if (visual.kind === 'numbers_trends_chart') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="numbers-trends-chart-diagram">
        <svg viewBox="0 0 700 356" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Numbers, multipliers, approximations, and trend prepositions">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Talking About Numbers, Multipliers &amp; Trends Naturally
          </text>

          <rect x="8" y="34" width="334" height="76" rx="10" fill="#EEF3FA" stroke="#C6D5EE" />
          <text x="22" y="55" fill="#183B7E" fontSize="10.2" fontWeight="800">
            Rule A · Multipliers (twice / half as … as)
          </text>
          <text x="22" y="80" fill="#141B29" fontSize="9.9" fontWeight="700">
            {visual.multiplierExample}
          </text>

          <rect x="358" y="34" width="334" height="76" rx="10" fill="#EEF3FA" stroke="#C6D5EE" />
          <text x="372" y="55" fill="#183B7E" fontSize="10.2" fontWeight="800">
            Rule A · Approximations (nearly / roughly / about)
          </text>
          <text x="372" y="80" fill="#141B29" fontSize="9.9" fontWeight="700">
            {visual.approxExample}
          </text>

          <rect x="8" y="120" width="334" height="76" rx="10" fill="#EBF6F0" stroke="#B8DEC8" />
          <text x="22" y="141" fill="#157A4B" fontSize="10.2" fontWeight="800">
            Rule B · Trend Prepositions (increase by / from … to)
          </text>
          <text x="22" y="166" fill="#141B29" fontSize="9.9" fontWeight="700">
            {visual.trendExample}
          </text>

          <rect x="358" y="120" width="334" height="76" rx="10" fill="#EBF6F0" stroke="#B8DEC8" />
          <text x="372" y="141" fill="#157A4B" fontSize="10.2" fontWeight="800">
            Rule B · Rhythm &amp; Frequency (every other day)
          </text>
          <text x="372" y="166" fill="#141B29" fontSize="9.9" fontWeight="700">
            {visual.freqExample}
          </text>

          <WatchOutBox y={210} title="Watch out — twice than, rise with & every two days" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 61 — Clarifying Problems & Expectations
  if (visual.kind === 'clarifying_problems_flow') {
    return (
      <ThreeBandCardsDiagram
        testId="clarifying-problems-flow-diagram"
        ariaLabel="Clarifying expectations and misunderstandings with supposed to, turned out, and meant"
        heading="Handling Mix-Ups Calmly: Expected (supposed to) · Reality (turned out) · Clarifying (meant)"
        watchTitle="Watch out — suppose to, didn't meant & turn out"
        rows={visual.steps.map((s) => ({ title: s.label, subtitle: s.frame, example: s.example, tone: s.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 62 — Everyday Conversational Phrasal Verbs — Round 2
  if (visual.kind === 'social_phrasal_verbs') {
    const pairs = visual.pairs.slice(0, 4);
    const noteY = 34 + pairs.length * 34 + 6;
    const watchY = noteY + 42;
    const totalH = watchY + 34 + visual.watchOut.length * 23 + 12;
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="social-phrasal-verbs-diagram">
        <svg viewBox={`0 0 700 ${totalH}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Conversational phrasal verbs for social plans and outcomes">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Everyday Social Phrasal Verbs (get along with · catch up with · end up -ing · show up)
          </text>
          {pairs.map((p, idx) => {
            const y = 34 + idx * 34;
            return (
              <g key={p.verb}>
                <rect x="8" y={y} width="142" height="28" rx="8" fill="#183B7E" />
                <text x="79" y={y + 18} textAnchor="middle" fill="#FFFFFF" fontSize="9.9" fontWeight="800">
                  {p.verb}
                </text>
                <rect x="158" y={y} width="166" height="28" rx="8" fill="#EEF3FA" stroke="#C6D5EE" />
                <text x="168" y={y + 18} fill="#183B7E" fontSize="9.4" fontWeight="700">
                  {p.meaning}
                </text>
                <rect x="332" y={y} width="360" height="28" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
                <text x="342" y={y + 18} fill="#141B29" fontSize="9.6" fontWeight="600">
                  {p.example}
                </text>
              </g>
            );
          })}
          <rect x="8" y={noteY} width="684" height="32" rx="8" fill="#EBF6F0" stroke="#B8DEC8" />
          <text x="22" y={noteY + 20} fill="#157A4B" fontSize="9.8" fontWeight="800">
            Key Pattern: {visual.ingNote}
          </text>
          <WatchOutBox y={watchY} title="Watch out — end up + to & missing particles" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 63 — Storytelling Discourse Markers
  if (visual.kind === 'storytelling_discourse_markers') {
    const markers = visual.markers.slice(0, 4);
    const watchY = 34 + markers.length * 36 + 10;
    const totalH = watchY + 34 + visual.watchOut.length * 23 + 12;
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="storytelling-discourse-markers-diagram">
        <svg viewBox={`0 0 700 ${totalH}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Discourse markers actually, anyway, by the way, and to be honest">
          <text x="12" y="20" fill="#183B7E" fontSize="12" fontWeight="800">
            Natural Storytelling Signposts (actually · anyway · by the way · to be honest)
          </text>
          {markers.map((m, idx) => {
            const y = 34 + idx * 36;
            return (
              <g key={m.phrase}>
                <rect x="8" y={y} width="132" height="30" rx="8" fill="#183B7E" />
                <text x="74" y={y + 19} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
                  {m.phrase}
                </text>
                <rect x="148" y={y} width="174" height="30" rx="8" fill="#EBF6F0" stroke="#B8DEC8" />
                <text x="158" y={y + 19} fill="#157A4B" fontSize="9.4" fontWeight="700">
                  {m.job}
                </text>
                <rect x="330" y={y} width="362" height="30" rx="8" fill="#FFFFFF" stroke="#DCE5F2" />
                <text x="342" y={y + 19} fill="#141B29" fontSize="9.6" fontWeight="600">
                  {m.example}
                </text>
              </g>
            );
          })}
          <WatchOutBox y={watchY} title="Watch out — actually ≠ currently & reaction phrasing" items={visual.watchOut} />
        </svg>
      </div>
    );
  }

  // Day 64 — Tense Mixing Lab
  if (visual.kind === 'tense_mixing_lab') {
    return (
      <ThreeBandCardsDiagram
        testId="tense-mixing-lab-diagram"
        ariaLabel="Mixing Past, Present Perfect, and Future tenses cleanly in one story"
        heading="Week 10 Tense Mixing Lab: Anchor Every Sentence to Its Exact Time Frame"
        watchTitle="Watch out — classic tense-switching traps"
        rows={visual.lanes.map((l) => ({ title: l.time, subtitle: l.tense, example: l.example, tone: l.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 65 — Travel Scenario Toolkit
  if (visual.kind === 'travel_scenario_toolkit') {
    return (
      <ThreeBandCardsDiagram
        testId="travel-scenario-toolkit-diagram"
        ariaLabel="Real-world B1 travel scenario grammar toolkit"
        heading="Travel & Unexpected Changes Toolkit: Polite Requests · Conditions · Smart Deductions"
        watchTitle="Watch out — high-stress travel grammar slips"
        rows={visual.cards.map((c) => ({ title: c.situation, subtitle: c.grammar, example: c.example, tone: c.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 66 — Work & Study Toolkit
  if (visual.kind === 'work_study_toolkit') {
    return (
      <ThreeBandCardsDiagram
        testId="work-study-toolkit-diagram"
        ariaLabel="Real-world B1 work and study project explanation toolkit"
        heading="Work & Study Project Toolkit: Ongoing Effort · Passive Updates · Clear Deadlines"
        watchTitle="Watch out — project update slips (by/until, make/do, passive)"
        rows={visual.cards.map((c) => ({ title: c.step, subtitle: c.grammar, example: c.example, tone: c.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 67 — Health & Habits Toolkit
  if (visual.kind === 'health_habits_toolkit') {
    return (
      <ThreeBandCardsDiagram
        testId="health-habits-toolkit-diagram"
        ariaLabel="Real-world B1 health and daily habits toolkit"
        heading="Health & Habits Toolkit: Practical Advice · Adapting (get used to) · Verb Patterns"
        watchTitle="Watch out — advice & habit phrasing slips"
        rows={visual.cards.map((c) => ({ title: c.goal, subtitle: c.grammar, example: c.example, tone: c.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 68 — Culture & Reviews Toolkit
  if (visual.kind === 'culture_reviews_toolkit') {
    return (
      <ThreeBandCardsDiagram
        testId="culture-reviews-toolkit-diagram"
        ariaLabel="Real-world B1 culture and media review toolkit"
        heading="Movies, Books & Culture Review Toolkit: Reactions (-ed/-ing) · Emphasis (so/such) · Clauses"
        watchTitle="Watch out — review phrasing traps"
        rows={visual.cards.map((c) => ({ title: c.angle, subtitle: c.grammar, example: c.example, tone: c.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 69 — B1 Fossil-Error Detox Clinic
  if (visual.kind === 'b1_detox_clinic') {
    return (
      <ThreeBandCardsDiagram
        testId="b1-detox-clinic-diagram"
        ariaLabel="B1 Fossil-Error Detox Clinic top 12 traps"
        heading="B1 Fossil-Error Detox Clinic: Fix the 12 Most Stubborn A2→B1 Traps for Good"
        watchTitle="Watch out — final four classic B1 fossils to retire today"
        rows={visual.clusters.map((c) => ({
          title: c.area,
          example: c.traps.join('  ·  '),
          tone: c.tone,
        }))}
        watchOut={visual.watchOut}
      />
    );
  }

  // Day 70 — B1 Graduation Showcase Arc
  if (visual.kind === 'b1_graduation_arc') {
    return (
      <ThreeBandCardsDiagram
        testId="b1-graduation-arc-diagram"
        ariaLabel="B1 Graduation Showcase three-chapter arc across past, present, and future"
        heading="B1 Graduation Arc: Connect Where You Started, Where You Are, and Where You’re Headed"
        watchTitle="Watch out — staying sharp across all three chapters"
        rows={visual.chapters.map((c) => ({ title: c.stage, subtitle: c.tenses, example: c.example, tone: c.tone }))}
        watchOut={visual.watchOut}
      />
    );
  }

  return null;
}
