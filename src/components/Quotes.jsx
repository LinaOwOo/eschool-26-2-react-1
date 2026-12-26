import { useEffect, useState } from 'react';
import { getDemoQuote } from '../quotesDemo';
import QuoteCard from './QuoteCard';
import CategorySelect from './CategorySelect';
export default function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState('');
  const [requestId, setRequestId] = useState(0);
  const [status, setStatus] = useState('loading');
  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    getDemoQuote(category, requestId === 0, controller.signal)
      .then(result => { if (!controller.signal.aborted) { setQuote(result); setStatus('ready'); } })
      .catch(error => { if (error.name !== 'AbortError') setStatus('error'); });
    return () => controller.abort();
  }, [category, requestId]);
  function random() { setCategory(''); setRequestId(id => id + 1); }
  function changeCategory(value) { setCategory(value); setRequestId(id => id + 1); }
  return <section><h2>Цитаты</h2><p className="muted">Демонстрационные данные</p>
    <div className="actions"><CategorySelect value={category} onChange={changeCategory} />
      <button onClick={random}>Получить случайную цитату</button></div>
    {status === 'loading' && <p>Загрузка...</p>}
    {status === 'error' && <p>Не удалось загрузить цитату. <button onClick={random}>Повторить</button></p>}
    {status === 'ready' && <QuoteCard quote={quote} />}
  </section>;
}

