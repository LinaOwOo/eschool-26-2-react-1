import { useState } from 'react';
import { initialBooks } from '../data';
import BookCard from './BookCard';
import DeliveryOptions from './DeliveryOptions';
import GiftSection from './GiftSection';
import OrderSummary from './OrderSummary';

function initialOrder() {
  return { books: initialBooks.map(book => ({ ...book })), delivery: { method: 'pickup', point: 'Центр', address: '', giftWrap: false }, isGift: false, giftNote: '', sent: false };
}
export default function BookOrder() {
  const [order, setOrder] = useState(initialOrder);
  function patchOrder(patch) {
    setOrder(old => ({ ...old, ...patch, sent: false }));
  }
  function changeBook(id, patch) {
    setOrder(old => ({ ...old, sent: false, books: old.books.map(book => book.id === id ? { ...book, ...patch } : book) }));
  }
  function changeDelivery(patch) {
    setOrder(old => ({ ...old, sent: false, delivery: { ...old.delivery, ...patch } }));
  }
  const booksCount = order.books.reduce((sum, book) => sum + book.qty, 0);
  const total = order.books.reduce((sum, book) => sum + book.qty * (book.price + (book.type === 'paper' && book.cover === 'hard' ? 200 : 0)), 0)
    + (order.delivery.method === 'courier' && order.delivery.giftWrap ? 100 : 0);
  return <section><h2>Заказ книг</h2>
    <div className="grid">{order.books.map(book => <BookCard key={book.id} book={book} onChange={patch => changeBook(book.id, patch)} />)}</div>
    <DeliveryOptions delivery={order.delivery} onChange={changeDelivery} />
    <GiftSection isGift={order.isGift} giftNote={order.giftNote} onChange={patchOrder} />
    <OrderSummary booksCount={booksCount} total={total} />
    <div className="actions">
      <button disabled={!booksCount} onClick={() => setOrder(old => ({ ...old, sent: true }))}>Оформить заказ</button>
      <button onClick={() => setOrder(initialOrder())}>Сбросить</button>
    </div>
    {order.sent && <pre>{JSON.stringify(order, null, 2)}</pre>}
  </section>;
}

