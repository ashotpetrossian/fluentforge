/**
 * FluentForge API client (BFF contract: packages/curriculum/src/api.ts).
 *
 * NOTE(security):
 *  - The CSRF synchronizer token lives in memory only (never persisted in browser storage).
 *  - Every POST carries the `X-CSRF-Token` header; cookies are sent same-origin only.
 *  - The raw Gemini API key is only ever sent once to POST /api/settings/api-key and never kept.
 */
import {
  CSRF_HEADER,
  type AiChatRequest,
  type AiChatResponse,
  type AiEvaluateRequest,
  type ApiKeyTestResponse,
  type AttemptRequest,
  type AttemptResponse,
  type AudioEvaluationResult,
  type AudioTranscribeResponse,
  type BackupFile,
  type BootstrapResponse,
  type CoachAnalyzeRequest,
  type CoachReport,
  type CurriculumOverviewResponse,
  type DayProgressDTO,
  type DayResponse,
  type DiagnosticResult,
  type DiagnosticSubmitRequest,
  type EvaluationResult,
  type GameId,
  type GameItemsResponse,
  type Intent,
  type LensesResponse,
  type LessonId,
  type LessonInterviewRequest,
  type LessonInterviewResponse,
  type LessonStateResponse,
  type LessonStateSave,
  type LessonStatesListResponse,
  type ProfileDTO,
  type ProfileListResponse,
  type ProfileUpdate,
  type ProgressPositionRequest,
  type ProgressResponse,
  type ProgressStepRequest,
  type QuizId,
  type QuizStateResponse,
  type QuizStateSave,
  type QuizStatesListResponse,
  type QuizSubmitRequest,
  type QuizSubmitResponse,
  type QuotaResponse,
  type RecapListResponse,
  type RecapPromptSeenResponse,
  type RecapRecordRequest,
  type RecapRecordResponse,
  type RecapResolveResponse,
  type SettingsResponse,
  type UnlockResponse,
  type VaultCaptureRequest,
  type VaultCardDTO,
  type VaultDeleteRequest,
  type VaultResponse,
  type VaultReviewRequest,
} from '@fluentforge/curriculum';

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;
  constructor(status: number, message: string, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export interface ImportResult {
  imported: { days: number; cards: number; attempts: number; lessons?: number; quizzes?: number };
}

type Method = 'GET' | 'POST';

interface SendOptions {
  raw?: Blob;
  contentType?: string;
  /** Retry once after refreshing the CSRF token on 403 (default true). */
  retry?: boolean;
  /** Let the request finish even if the tab is closing (used for the last autosave). */
  keepalive?: boolean;
  /** Optional request timeout in milliseconds (uses AbortSignal.timeout when available). */
  timeoutMs?: number;
}

export interface ApiClientOptions {
  fetchImpl?: typeof fetch;
  baseUrl?: string;
}

export class ApiClient {
  private csrfToken: string | null = null;
  private activeProfileId: string | null = null;
  private readonly fetchImpl: typeof fetch;
  private readonly baseUrl: string;

  constructor(opts: ApiClientOptions = {}) {
    const impl = opts.fetchImpl;
    this.fetchImpl = impl ?? ((input: RequestInfo | URL, init?: RequestInit) => fetch(input, init));
    this.baseUrl = opts.baseUrl ?? '';
  }

  get hasCsrfToken(): boolean {
    return this.csrfToken !== null;
  }

  /** For tests / unlock flows. */
  setCsrfToken(token: string | null): void {
    this.csrfToken = token;
  }

  private buildInit(method: Method, body: unknown, opts: SendOptions): RequestInit {
    const headers = new Headers({ Accept: 'application/json' });
    let payload: BodyInit | undefined;
    if (method === 'POST') {
      if (this.csrfToken) headers.set(CSRF_HEADER, this.csrfToken);
      if (opts.raw) {
        payload = opts.raw;
        headers.set('Content-Type', opts.contentType ?? 'application/octet-stream');
      } else {
        payload = JSON.stringify(body ?? {});
        headers.set('Content-Type', 'application/json');
      }
    }
    const signal =
      opts.timeoutMs && typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
        ? AbortSignal.timeout(opts.timeoutMs)
        : undefined;
    return {
      method,
      headers,
      body: payload,
      credentials: 'same-origin',
      cache: 'no-store',
      keepalive: opts.keepalive === true,
      ...(signal ? { signal } : {}),
    };
  }

  async send(method: Method, path: string, body?: unknown, opts: SendOptions = {}): Promise<Response> {
    const priorProfileId = this.activeProfileId;
    let res = await this.fetchImpl(this.baseUrl + path, this.buildInit(method, body, opts));
    if (method === 'POST' && res.status === 403 && opts.retry !== false) {
      // Refresh CSRF once; abort auto-retry if the active learner changed in another tab.
      const fresh = await this.bootstrap();
      const freshId = fresh.profile?.id ?? null;
      if (priorProfileId && freshId && freshId !== priorProfileId) {
        return res;
      }
      res = await this.fetchImpl(this.baseUrl + path, this.buildInit(method, body, opts));
    }
    return res;
  }

  private async parse<T>(res: Response): Promise<T> {
    if (res.status === 204) return undefined as T;
    const type = res.headers.get('content-type') ?? '';
    if (!res.ok) {
      let message = `Request failed (${res.status})`;
      let code: string | undefined;
      if (type.includes('application/json')) {
        try {
          const err = (await res.json()) as { error?: string; message?: string; code?: string };
          message = err.error ?? err.message ?? message;
          code = err.code;
        } catch {
          /* keep default message */
        }
      }
      throw new ApiError(res.status, message, code);
    }
    if (!type.includes('application/json')) return undefined as T;
    return (await res.json()) as T;
  }

  async get<T>(path: string): Promise<T> {
    return this.parse<T>(await this.send('GET', path));
  }

  async post<T>(path: string, body?: unknown, opts: SendOptions = {}): Promise<T> {
    return this.parse<T>(await this.send('POST', path, body, opts));
  }

  // ---------------------------------------------------------------- auth & profile
  async bootstrap(): Promise<BootstrapResponse> {
    const res = await this.parse<BootstrapResponse>(await this.send('GET', '/api/auth/bootstrap'));
    this.csrfToken = res.csrfToken;
    this.activeProfileId = res.profile?.id ?? null;
    return res;
  }

  async unlock(passphrase: string): Promise<UnlockResponse> {
    const res = await this.post<UnlockResponse>('/api/auth/unlock', { passphrase }, { retry: false });
    if (res?.csrfToken) this.csrfToken = res.csrfToken;
    this.activeProfileId = res?.profile?.id ?? null;
    return res;
  }

  async logout(): Promise<void> {
    await this.post<unknown>('/api/auth/logout', {}, { retry: false });
    this.csrfToken = null;
    this.activeProfileId = null;
  }

  updateProfile(body: ProfileUpdate): Promise<ProfileDTO> {
    return this.post<ProfileDTO>('/api/profile', body);
  }

  listProfiles(): Promise<ProfileListResponse> {
    return this.get<ProfileListResponse>('/api/profiles');
  }

  async createProfile(body: ProfileUpdate): Promise<BootstrapResponse> {
    const res = await this.post<BootstrapResponse>('/api/profiles/create', body);
    if (res?.csrfToken) this.csrfToken = res.csrfToken;
    this.activeProfileId = res?.profile?.id ?? null;
    return res;
  }

  async selectProfile(profileId: string, passphrase?: string): Promise<BootstrapResponse> {
    const res = await this.post<BootstrapResponse>(
      '/api/profiles/select',
      passphrase ? { profileId, passphrase } : { profileId },
      { retry: false },
    );
    if (res?.csrfToken) this.csrfToken = res.csrfToken;
    this.activeProfileId = res?.profile?.id ?? null;
    return res;
  }

  async deleteProfile(): Promise<void> {
    await this.post<unknown>('/api/profile/delete', {}, { retry: false });
    this.csrfToken = null;
  }

  // ---------------------------------------------------------------- curriculum
  overview(): Promise<CurriculumOverviewResponse> {
    return this.get('/api/curriculum/overview');
  }

  day(day: number): Promise<DayResponse> {
    return this.get(`/api/curriculum/day/${encodeURIComponent(String(day))}`);
  }

  lenses(): Promise<LensesResponse> {
    return this.get('/api/curriculum/lenses');
  }

  gameItems<G extends GameId>(gameId: G, upToDay = 90): Promise<GameItemsResponse<G>> {
    return this.get(`/api/games/${encodeURIComponent(gameId)}/items?upToDay=${encodeURIComponent(String(upToDay))}`);
  }

  // ---------------------------------------------------------------- progress & vault
  progress(): Promise<ProgressResponse> {
    return this.get('/api/progress');
  }

  markStep(body: ProgressStepRequest): Promise<DayProgressDTO> {
    return this.post('/api/progress/step', body);
  }

  savePosition(body: ProgressPositionRequest): Promise<{ lastDay: number; lastStep: ProgressPositionRequest['step'] }> {
    return this.post('/api/progress/position', body);
  }

  attempt(body: AttemptRequest): Promise<AttemptResponse> {
    return this.post('/api/attempts', body);
  }

  vault(): Promise<VaultResponse> {
    return this.get('/api/vault');
  }

  reviewCard(body: VaultReviewRequest): Promise<{ card: VaultCardDTO }> {
    return this.post('/api/vault/review', body);
  }

  capture(body: VaultCaptureRequest): Promise<{ card: VaultCardDTO; created: boolean }> {
    return this.post('/api/vault/capture', body);
  }

  deleteVaultCards(body: VaultDeleteRequest): Promise<{ deleted: number }> {
    return this.post('/api/vault/delete', body);
  }

  // ---------------------------------------------------------------- coursebook lesson autosave (REQ-03)
  lessonStates(): Promise<LessonStatesListResponse> {
    return this.get('/api/lesson-states');
  }

  lessonState(lessonId: LessonId): Promise<LessonStateResponse> {
    return this.get(`/api/lesson-state/${encodeURIComponent(lessonId)}`);
  }

  saveLessonState(body: LessonStateSave, opts: { keepalive?: boolean } = {}): Promise<LessonStateResponse> {
    return this.post('/api/lesson-state', body, { keepalive: opts.keepalive });
  }

  // ---------------------------------------------------------------- weekly checkpoint quizzes
  quizStates(): Promise<QuizStatesListResponse> {
    return this.get('/api/quiz-states');
  }

  quizState(quizId: QuizId): Promise<QuizStateResponse> {
    return this.get(`/api/quiz-state/${encodeURIComponent(quizId)}`);
  }

  saveQuizState(body: QuizStateSave, opts: { keepalive?: boolean } = {}): Promise<QuizStateResponse> {
    return this.post('/api/quiz-state', body, { keepalive: opts.keepalive });
  }

  submitQuiz(body: QuizSubmitRequest): Promise<QuizSubmitResponse> {
    return this.post('/api/quiz-submit', body);
  }

  retakeQuiz(quizId: QuizId): Promise<QuizStateResponse> {
    return this.post('/api/quiz-retake', { quizId });
  }

  // ---------------------------------------------------------------- daily recap (missed exercises)
  recap(today?: string): Promise<RecapListResponse> {
    const qs = today ? `?today=${encodeURIComponent(today)}` : '';
    return this.get(`/api/recap${qs}`);
  }

  recordRecap(body: RecapRecordRequest): Promise<RecapRecordResponse> {
    return this.post('/api/recap/record', body);
  }

  resolveRecap(itemKey: string): Promise<RecapResolveResponse> {
    return this.post('/api/recap/resolve', { itemKey });
  }

  markRecapPromptSeen(date: string): Promise<RecapPromptSeenResponse> {
    return this.post('/api/recap/prompt-seen', { date });
  }

  // ---------------------------------------------------------------- coach & AI
  analyze(body: CoachAnalyzeRequest): Promise<CoachReport> {
    return this.post('/api/coach/analyze', body);
  }

  evaluate(body: AiEvaluateRequest): Promise<EvaluationResult> {
    return this.post('/api/ai/evaluate', body);
  }

  aiChat(body: AiChatRequest): Promise<AiChatResponse> {
    return this.post('/api/ai/chat', body);
  }

  lessonInterview(body: LessonInterviewRequest): Promise<LessonInterviewResponse> {
    return this.post('/api/ai/lesson-interview', body, { timeoutMs: 22_000 });
  }

  evaluateAudio(audio: Blob, opts: { expected?: string; intent?: Intent | null } = {}): Promise<AudioEvaluationResult> {
    const params = new URLSearchParams();
    if (opts.expected) params.set('expected', opts.expected.slice(0, 400));
    if (opts.intent) params.set('intent', opts.intent);
    const qs = params.toString();
    const contentType = baseMimeType(audio.type) || 'audio/webm';
    return this.post(`/api/audio/evaluate${qs ? `?${qs}` : ''}`, undefined, { raw: audio, contentType });
  }

  transcribeAudio(audio: Blob, opts: { lessonId?: LessonId } = {}): Promise<AudioTranscribeResponse> {
    const qs = opts.lessonId ? `?lessonId=${encodeURIComponent(opts.lessonId)}` : '';
    const contentType = baseMimeType(audio.type) || 'audio/webm';
    return this.post(`/api/audio/transcribe${qs}`, undefined, { raw: audio, contentType, timeoutMs: 20_000 });
  }

  /** POST /api/tts → WAV blob (200) or null (204 = offline: use speechSynthesis). */
  async tts(text: string): Promise<Blob | null> {
    const res = await this.send('POST', '/api/tts', { text: text.slice(0, 600) }, { timeoutMs: 10_000 });
    if (res.status !== 200) return null;
    const blob = await res.blob();
    return blob.size > 0 ? blob : null;
  }

  diagnostic(body: DiagnosticSubmitRequest): Promise<DiagnosticResult> {
    return this.post('/api/diagnostic', body);
  }

  // ---------------------------------------------------------------- settings, quota, backup
  settings(): Promise<SettingsResponse> {
    return this.get('/api/settings');
  }

  saveApiKey(apiKey: string): Promise<SettingsResponse> {
    return this.post('/api/settings/api-key', { apiKey });
  }

  deleteApiKey(): Promise<SettingsResponse> {
    return this.post('/api/settings/api-key/delete', {});
  }

  testApiKey(): Promise<ApiKeyTestResponse> {
    return this.post('/api/settings/api-key/test', {});
  }

  quota(): Promise<QuotaResponse> {
    return this.get('/api/quota');
  }

  exportBackup(): Promise<BackupFile> {
    return this.get('/api/backup/export');
  }

  importBackup(file: unknown): Promise<ImportResult> {
    return this.post('/api/backup/import', file);
  }
}

/** "audio/webm;codecs=opus" → "audio/webm". */
export function baseMimeType(type: string): string {
  return (type.split(';')[0] ?? '').trim().toLowerCase();
}

export function errorMessage(err: unknown): string {
  if (err instanceof ApiError) return err.message;
  if (err instanceof Error) return err.message;
  return 'Something went wrong.';
}

/** The app-wide client instance. */
export const api = new ApiClient();
