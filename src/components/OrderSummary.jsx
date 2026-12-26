export default function OrderSummary({ booksCount, total }) {
  return <p className="summary">Книг: {booksCount} · Итого: {total} ₽</p>;
}

