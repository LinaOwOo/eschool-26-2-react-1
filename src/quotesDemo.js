// Локальный источник позволяет изучить fetch и отмену без внешнего API.
export async function getDemoQuote(category, daily, signal) {
  const response = await fetch('/quotes.json', { signal, cache: 'no-store' });
  if (!response.ok) throw new Error('Не удалось загрузить данные');
  const quotes = await response.json();
  const pool = category ? quotes.filter(quote => quote.category === category) : quotes;
  if (!pool.length) throw new Error('Цитаты не найдены');
  const index = daily
    ? Math.floor(Date.now() / 86400000) % pool.length
    : Math.floor(Math.random() * pool.length);
  return pool[index];
}
