import { useRef, useState } from 'react';
import { filterCards } from '../data';
import CardList from './CardList';
export default function CardsControlled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  function clear() { setQuery(''); inputRef.current?.focus(); }
  return <section><h2>Карточки · управляемое поле</h2>
    <div className="actions"><input ref={inputRef} aria-label="Поиск по управляемым карточкам" placeholder="Поиск" value={query} onChange={e => setQuery(e.target.value)} />
    <button onClick={clear}>Очистить</button></div>
    <CardList cards={filterCards(query)} />
  </section>;
}

