/** 中文按 400 字/分钟，西文按 220 词/分钟；不足一分钟按一分钟算。 */
export function readingMinutes(body: string | undefined): number {
  if (!body) return 1;
  const cjk = (body.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latin = (body.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9][A-Za-z0-9'’\-]*/g) ?? []).length;
  const minutes = cjk / 400 + latin / 220;
  return Math.max(1, Math.round(minutes));
}

export function fmtDate(d: Date, lang: 'zh' | 'en' = 'zh'): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return lang === 'zh' ? `${y} 年 ${m} 月 ${day} 日` : `${day} ${d.toLocaleString('en', { month: 'short' })} ${y}`;
}

export function sectionCount(body: string | undefined): number {
  if (!body) return 0;
  return (body.match(/^## /gm) ?? []).length;
}
