import type { PNode, PScenario, PUi } from "./Pipeline";
import type { Locale } from "./content";

type Demo = { nodes: PNode[]; scenarios: PScenario[] };

/* ---------- Payment pipeline ---------- */

const payNodes = (ru: boolean): PNode[] => [
  { id: "client", label: ru ? "Клиент" : "Client", sub: "POST /payments" },
  { id: "api", label: "API", sub: "Idempotency-Key" },
  { id: "queue", label: ru ? "Очередь" : "Queue", sub: "redis:payments" },
  { id: "worker", label: ru ? "Воркер" : "Worker", sub: "ChargePayment" },
  { id: "bank", label: ru ? "Банк" : "Bank", sub: "gateway API" },
  { id: "webhook", label: ru ? "Вебхук" : "Webhook", sub: "HMAC-SHA256" },
  { id: "ledger", label: ru ? "Леджер" : "Ledger", sub: "one row per charge" },
];

function payScenarios(ru: boolean): PScenario[] {
  const L = (en: string, r: string) => (ru ? r : en);
  const head = [
    { at: "client", text: L("POST /payments · 10 000 AMD · Idempotency-Key: 7f3a9c", "POST /payments · 10 000 AMD · Idempotency-Key: 7f3a9c"), status: "new", count: 0 },
    { at: "api", text: L("new key → order #1042 created, answer 202 Accepted right away", "новый ключ → заказ #1042 создан, сразу ответ 202 Accepted"), status: "pending" },
    { at: "queue", text: L("ChargePayment(#1042) pushed to redis:payments", "ChargePayment(#1042) отправлен в redis:payments") },
    { at: "worker", text: L("lock payment:1042 acquired, nobody else can touch this order", "блокировка payment:1042 взята, заказ больше никто не тронет"), status: "processing" },
  ];
  const tail = [
    { at: "bank", text: L("charge 10 000 AMD → approved", "списание 10 000 AMD → одобрено"), tone: "ok" as const },
    { at: "webhook", text: L("callback evt_91c: signature valid", "колбэк evt_91c: подпись верна"), tone: "ok" as const },
    { at: "ledger", text: L("1 row written, order #1042 paid", "1 запись, заказ #1042 оплачен"), status: "paid", count: 1, tone: "ok" as const },
  ];
  return [
    { id: "ok", label: L("Normal payment", "Обычный платёж"), events: [...head, ...tail] },
    {
      id: "double",
      label: L("Customer clicks twice", "Двойной клик"),
      events: [
        head[0],
        head[1],
        { at: "client", text: L("POST /payments again, same key 7f3a9c (double click)", "снова POST /payments, тот же ключ 7f3a9c (двойной клик)"), tone: "warn" },
        { at: "api", text: L("key already seen → stored response returned, no second order", "ключ уже был → вернули сохранённый ответ, второго заказа нет"), tone: "ok" },
        head[2],
        head[3],
        ...tail,
        { at: "ledger", text: L("one charge, not two", "одно списание, а не два"), tone: "ok" },
      ],
    },
    {
      id: "timeout",
      label: L("Bank times out", "Банк не ответил"),
      events: [
        ...head,
        { at: "bank", text: L("no answer in 10 s → timeout. Did it charge? Unknown.", "нет ответа 10 с → таймаут. Списал или нет? Неизвестно."), tone: "err", status: "unknown" },
        { at: "queue", text: L("job released, retry in 2 s (attempt 2 of 5)", "задача возвращена, повтор через 2 с (попытка 2 из 5)"), tone: "warn" },
        { at: "worker", text: L("before charging again: GET /status/#1042", "перед повтором: GET /status/#1042"), status: "processing" },
        { at: "bank", text: L("status: not charged → safe to charge → approved", "статус: не списано → можно списать → одобрено"), tone: "ok" },
        tail[1],
        tail[2],
      ],
    },
    {
      id: "webhook",
      label: L("Webhook sent twice", "Вебхук пришёл дважды"),
      events: [
        ...head,
        ...tail,
        { at: "webhook", text: L("callback evt_91c again (banks resend)", "колбэк evt_91c ещё раз (банки повторяют)"), tone: "warn" },
        { at: "ledger", text: L("event evt_91c already processed → 200 OK, nothing written", "событие evt_91c уже обработано → 200 OK, ничего не пишем"), tone: "ok", count: 1 },
      ],
    },
  ];
}

/* ---------- AI agent team ---------- */

const teamNodes = (ru: boolean): PNode[] => [
  { id: "me", label: ru ? "Я" : "Me", sub: "Telegram" },
  { id: "orch", label: ru ? "Оркестратор" : "Orchestrator", sub: "Claude Code" },
  { id: "task", label: ru ? "Файл задачи" : "Task file", sub: "tasks/*.md" },
  { id: "web", label: ru ? "Web-агент" : "Web agent", sub: "tmux: web" },
  { id: "qa", label: ru ? "QA-агент" : "QA agent", sub: "390 + 1440 px" },
  { id: "approval", label: ru ? "Одобрение" : "Approval", sub: "queue + buttons" },
  { id: "deploy", label: ru ? "Деплой" : "Deploy", sub: "needs qa/*.pass" },
];

function teamScenarios(ru: boolean): PScenario[] {
  const L = (en: string, r: string) => (ru ? r : en);
  const head = [
    { at: "me", text: L("\"Build the bakery page, WhatsApp as the main button\"", "«Сделай страницу пекарни, главная кнопка WhatsApp»"), status: "new" },
    { at: "orch", text: L("dispatch web → writes the task to a file", "dispatch web → пишет задачу в файл") },
    { at: "task", text: "tasks/20261214-1603-web.md", status: "in progress" },
    { at: "web", text: L("reads the task, builds on the preview host, checks 390 px itself", "читает задачу, собирает на превью, сам проверяет 390 px") },
  ];
  const end = [
    { at: "approval", text: L("deploy_site(bakery) queued → Approve / Reject in Telegram", "deploy_site(bakery) в очереди → Approve / Reject в Telegram"), status: "waiting for me" },
    { at: "me", text: L("tap Approve", "нажимаю Approve") },
    { at: "deploy", text: L("qa/bakery.pass found → deployed", "qa/bakery.pass найден → задеплоено"), tone: "ok" as const },
    { at: "task", text: "DONE: https://bakery.example/ live", status: "done", tone: "ok" as const },
  ];
  return [
    {
      id: "ship",
      label: L("Ship a page", "Выпустить страницу"),
      events: [...head, { at: "qa", text: L("390 + 1440 px, links, Lighthouse ≥ 90 → qa/bakery.pass", "390 + 1440 px, ссылки, Lighthouse ≥ 90 → qa/bakery.pass"), tone: "ok" }, ...end],
    },
    {
      id: "fail",
      label: L("QA finds a bug", "QA нашёл баг"),
      events: [
        ...head,
        { at: "qa", text: L("FAIL: horizontal scroll at 390 px → back to web", "FAIL: горизонтальный скролл на 390 px → обратно web-агенту"), tone: "err", status: "blocked" },
        { at: "web", text: L("fixes the menu width, hands back to QA", "чинит ширину меню, отдаёт в QA") },
        { at: "qa", text: L("re-test → pass", "повторная проверка → pass"), tone: "ok", status: "in progress" },
        ...end,
      ],
    },
    {
      id: "noqa",
      label: L("Deploy without QA", "Деплой без QA"),
      events: [
        head[0],
        head[1],
        head[2],
        { at: "web", text: L("tries to deploy straight away", "пытается сразу задеплоить"), tone: "warn" },
        { at: "approval", text: L("deploy_site(bakery) queued", "deploy_site(bakery) в очереди") },
        { at: "deploy", text: L("no qa/bakery.pass → refused, nothing changes on the live site", "нет qa/bakery.pass → отказ, на живом сайте ничего не меняется"), tone: "err", status: "refused" },
      ],
    },
  ];
}

export function demos(locale: Locale): { pay: Demo; team: Demo; ui: PUi } {
  const ru = locale === "ru";
  return {
    pay: { nodes: payNodes(ru), scenarios: payScenarios(ru) },
    team: { nodes: teamNodes(ru), scenarios: teamScenarios(ru) },
    ui: ru
      ? { run: "Запустить", again: "Ещё раз", scenarios: "Сценарии", status: "Статус", counter: "Списаний", log: "Лог", idle: "Выберите сценарий или нажмите «Запустить»." }
      : { run: "Run", again: "Run again", scenarios: "Scenarios", status: "Status", counter: "Charges", log: "Log", idle: "Pick a scenario or press Run." },
  };
}

/* ---------- Code (simplified to show the pattern; not company code) ---------- */

export const CODE = {
  idempotency: `public function store(PaymentRequest $request)
{
    $key = $request->header('Idempotency-Key');

    // Same key, same answer: a double click never creates a second order.
    return Cache::lock("idem:{$key}", 10)->block(5, function () use ($key, $request) {
        if ($saved = IdempotentResponse::find($key)) {
            return response()->json($saved->body, $saved->status);
        }

        $order = Order::create([...$request->validated(), 'status' => 'pending']);
        ChargePayment::dispatch($order)->onQueue('payments');

        return IdempotentResponse::remember($key, ['order' => $order->id], 202);
    });
}`,
  job: `class ChargePayment implements ShouldQueue
{
    public int $tries = 5;

    public function backoff(): array
    {
        return [2, 10, 30, 60];
    }

    public function middleware(): array
    {
        return [new WithoutOverlapping("payment:{$this->order->id}")];
    }

    public function handle(BankGateway $bank): void
    {
        // After a timeout we don't know if the bank charged. Ask before charging again.
        if ($bank->status($this->order->reference)?->isApproved()) {
            $this->order->markPaid();
            return;
        }

        $bank->charge($this->order); // throws on timeout, the job is retried with backoff
    }
}`,
  webhook: `public function __invoke(Request $request)
{
    $expected = hash_hmac('sha256', $request->getContent(), config('bank.webhook_secret'));
    abort_unless(hash_equals($expected, (string) $request->header('X-Signature')), 401);

    // Banks resend callbacks. A unique event id turns the second one into a no-op.
    $event = WebhookEvent::firstOrCreate(
        ['id' => $request->input('event_id')],
        ['payload' => $request->all()],
    );

    if ($event->wasRecentlyCreated) {
        ProcessBankEvent::dispatch($event);
    }

    return response()->noContent();
}`,
  cursor: `// OFFSET 1900000 makes the database read and throw away 1.9M rows.
// A cursor on an indexed column jumps straight to the next page.
$lots = Lot::query()
    ->select(['id', 'tender_id', 'title', 'budget', 'deadline_at'])
    ->when($filters->region, fn ($q, $region) => $q->where('region_id', $region))
    ->when($filters->cpv, fn ($q, $codes) => $q->whereIn('cpv_code', $codes))
    ->where('deadline_at', '>=', now())
    ->orderBy('deadline_at')
    ->orderBy('id')
    ->cursorPaginate(50);

// index: (region_id, deadline_at, id), same order as the filter and the sort`,
  dispatch: `# Hand a task to an agent. The text goes into a file, so no quoting reaches the shell.
F="$TEAM_HOME/tasks/$(date +%Y%m%d-%H%M%S)-$AGENT.md"
printf '%s\\n' "$TASK" > "$F"

# Don't start another Claude on a box that is short of memory
AVAIL=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo)
[ "$AVAIL" -lt 900 ] && { echo "only \${AVAIL} MB free, task saved at $F"; exit 2; }

tmux send-keys -t "$SESSION:$AGENT" -l "cd $TEAM_HOME/projects/$DIR && claude --model $MODEL"
tmux send-keys -t "$SESSION:$AGENT" Enter
"$(dirname "$0")/tmux-send" "$SESSION:$AGENT" "New task: read and do $F"`,
};
