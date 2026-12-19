import { useSearchParams } from 'react-router-dom';
import { AiTutorChatStudio } from '../studios/AiTutorChatStudio';
import { SpeakingRoleplayStudio } from '../studios/SpeakingRoleplayStudio';
import { PronunciationRhythmLab } from '../studios/PronunciationRhythmLab';
import { VisualGrammarStudio } from '../studios/VisualGrammarStudio';
import { ReadingDiscoveryStudio } from '../studios/ReadingDiscoveryStudio';
import { WritingMechanicsWorkshop } from '../studios/WritingMechanicsWorkshop';
import { ErrorVaultStudio } from '../studios/ErrorVaultStudio';

type StudioTab = 'ai-tutor' | 'speaking' | 'pronunciation' | 'grammar' | 'reading' | 'writing' | 'vault';

const STUDIO_TABS: readonly { id: StudioTab; label: string }[] = [
  { id: 'ai-tutor', label: 'AI Tutor Chat' },
  { id: 'speaking', label: 'Speaking & Voice' },
  { id: 'pronunciation', label: 'Sound Practice' },
  { id: 'grammar', label: 'Visual Grammar' },
  { id: 'reading', label: 'Reading & Listening' },
  { id: 'writing', label: 'Writing Coach' },
  { id: 'vault', label: 'Review Deck' },
];

function parseTab(raw: string | null): StudioTab {
  if (raw && STUDIO_TABS.some((t) => t.id === raw)) return raw as StudioTab;
  return 'ai-tutor';
}

export function StudiosPage() {
  const [params, setParams] = useSearchParams();
  const active = parseTab(params.get('tab'));

  const selectTab = (id: StudioTab) => {
    setParams({ tab: id }, { replace: true });
  };

  return (
    <div className="ff-stack-lg" data-testid="studios-page">
      <div className="ff-page-header">
        <div>
          <span className="ff-kicker">Interactive Skill Studios</span>
          <h1>Practice with Your AI Tutor &amp; Tools</h1>
          <p className="ff-muted" style={{ marginTop: 4 }}>
            Chat live with your AI Tutor, practice speaking and pronunciation, explore clear grammar comparisons, or review your personal flashcards.
          </p>
        </div>
      </div>

      <div className="ff-tabs" role="tablist" aria-label="Skill studios">
        {STUDIO_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active === t.id}
            className={`ff-tab${active === t.id ? ' active' : ''}`}
            onClick={() => selectTab(t.id)}
            data-testid={`studio-tab-${t.id}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {active === 'ai-tutor' && <AiTutorChatStudio />}
      {active === 'speaking' && <SpeakingRoleplayStudio />}
      {active === 'pronunciation' && <PronunciationRhythmLab />}
      {active === 'grammar' && <VisualGrammarStudio />}
      {active === 'reading' && <ReadingDiscoveryStudio />}
      {active === 'writing' && <WritingMechanicsWorkshop />}
      {active === 'vault' && <ErrorVaultStudio />}
    </div>
  );
}
