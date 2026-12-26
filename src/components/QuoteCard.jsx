export default function QuoteCard({ quote }) {
  return <blockquote>«{quote.text}»<footer>{quote.author}</footer></blockquote>;
}

