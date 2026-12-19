import { ErrorVaultStudio } from '../studios/ErrorVaultStudio';

export function VaultPage() {
  return (
    <div className="ff-stack-lg" data-testid="vault-page">
      <div className="ff-page-header">
        <div>
          <span className="ff-kicker">Smart Spaced Repetition · Built to Help Patterns Stick</span>
          <h1>Personal Review Deck</h1>
          <p className="ff-muted" style={{ marginTop: 4 }}>
            Quick, encouraging flashcard recaps of useful phrases, grammar contrasts, and notes you saved along the way.
          </p>
        </div>
      </div>

      <ErrorVaultStudio />
    </div>
  );
}
