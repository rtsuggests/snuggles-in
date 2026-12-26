export interface MatchingPick {
  name: string;
  badge: string;
  togOrSpec: string;
  bestFor: string;
  priceTier: string;
  image: string;
  editorialRating: number;
  amazonSearchUrl: string;
  guideTitle: string;
  guideHref: string;
}

export function getQueryParams(): URLSearchParams {
  return new URLSearchParams(window.location.search);
}

export function syncQueryParams(params: Record<string, string>): string {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  try {
    window.history.replaceState(null, '', url.toString());
  } catch {
    // Ignore history restrictions in embedded frames
  }
  return url.toString();
}

export async function copyTextWithFeedback(
  text: string,
  feedbackEl: HTMLElement | null,
  successMessage: string
): Promise<void> {
  let copied = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch {
    copied = false;
  }

  if (!copied) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    document.body.removeChild(textarea);
  }

  if (feedbackEl) {
    feedbackEl.textContent = copied
      ? successMessage
      : 'Copy blocked — bookmark this page URL directly to save your setup.';
    window.setTimeout(() => {
      if (feedbackEl.textContent === successMessage) {
        feedbackEl.textContent = '';
      }
    }, 4000);
  }
}

export function renderMatchingPicks(
  gridEl: HTMLElement | null,
  picks: MatchingPick[]
): void {
  if (!gridEl) return;
  gridEl.replaceChildren();

  for (const pick of picks) {
    const card = document.createElement('article');
    card.className =
      'card-3d card-3d-interactive flex flex-col justify-between rounded-3xl p-5';

    const top = document.createElement('div');

    const headerRow = document.createElement('div');
    headerRow.className = 'flex items-start gap-3.5';

    const img = document.createElement('img');
    img.src = pick.image;
    img.alt = pick.name;
    img.width = 76;
    img.height = 76;
    img.loading = 'lazy';
    img.className =
      'h-19 w-19 flex-shrink-0 rounded-2xl border border-slate-200 bg-[#FAF9F6] object-cover shadow-xs';

    const meta = document.createElement('div');
    meta.className = 'min-w-0 flex-1';

    const badgeRow = document.createElement('div');
    badgeRow.className = 'flex flex-wrap items-center justify-between gap-1.5';

    const badge = document.createElement('span');
    badge.className =
      'rounded-full bg-[#E8F3F1] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1F5149]';
    badge.textContent = pick.badge;

    const score = document.createElement('span');
    score.className =
      'rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900';
    score.textContent = `★ ${pick.editorialRating.toFixed(1)}/5`;

    badgeRow.append(badge, score);

    const title = document.createElement('h3');
    title.className = 'font-display mt-2 text-sm font-extrabold leading-snug text-slate-900';
    title.textContent = pick.name;

    meta.append(badgeRow, title);
    headerRow.append(img, meta);

    const spec = document.createElement('p');
    spec.className = 'mt-3 text-xs font-semibold text-slate-700';
    spec.textContent = `${pick.togOrSpec} • ${pick.priceTier}`;

    const bestFor = document.createElement('p');
    bestFor.className = 'mt-1 text-xs leading-relaxed text-slate-600';
    bestFor.textContent = `Best for: ${pick.bestFor}`;

    top.append(headerRow, spec, bestFor);

    const actions = document.createElement('div');
    actions.className = 'mt-4 flex flex-col gap-2';

    const amazonBtn = document.createElement('a');
    amazonBtn.href = pick.amazonSearchUrl;
    amazonBtn.target = '_blank';
    amazonBtn.rel = 'nofollow sponsored noopener';
    amazonBtn.className =
      'btn-3d-amber inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold';
    amazonBtn.textContent = 'Check Live Price on Amazon.in ↗';

    const guideLink = document.createElement('a');
    guideLink.href = pick.guideHref;
    guideLink.className =
      'inline-flex items-center justify-center text-[11px] font-bold text-[#2E6F65] underline hover:text-[#1F5149]';
    guideLink.textContent = `Read: ${pick.guideTitle} →`;

    actions.append(amazonBtn, guideLink);
    card.append(top, actions);
    gridEl.appendChild(card);
  }
}
