export const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' }
];
export const initialCards = [
  { id: 1, title: 'Солнечный свет', description: 'Доходит до Земли примерно за 8 минут 20 секунд.' },
  { id: 2, title: 'Юпитер', description: 'В него поместилось бы больше 1300 Земель.' },
  { id: 3, title: 'Нейтронная звезда', description: 'Очень плотный остаток звезды.' },
  { id: 4, title: 'Марс', description: 'Красная планета Солнечной системы.' },
  { id: 5, title: 'Сатурн', description: 'Известен своими кольцами.' },
  { id: 6, title: 'Венера', description: 'Планета с плотной атмосферой.' },
  { id: 7, title: 'Луна', description: 'Естественный спутник Земли.' },
  { id: 8, title: 'Меркурий', description: 'Ближайшая к Солнцу планета.' }
];
export function filterCards(query) {
  const needle = query.trim().toLocaleLowerCase('ru');
  return initialCards.filter(card => (card.title + ' ' + card.description).toLocaleLowerCase('ru').includes(needle));
}

