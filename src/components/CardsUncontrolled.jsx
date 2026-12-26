import { useRef, useState } from 'react';
import { filterCards } from '../data';
import CardList from './CardList';
export default function CardsUncontrolled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  function clear() {
    setQuery('');
    if (inputRef.current) { inputRef.current.value = ''; inputRef.current.focus(); }
  }
  return <section><h2>Карточки · неуправляемое поле</h2>
    <div className="actions"><input ref={inputRef} aria-label="Поиск по неуправляемым карточкам" placeholder="Поиск" defaultValue="" onChange={e => setQuery(e.target.value)} />
    <button onClick={clear}>Очистить</button></div>
    <CardList cards={filterCards(query)} />
  </section>;
}

