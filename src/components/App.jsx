import Header from './Header';
import Container from './Container';
import BookOrder from './BookOrder';
import CardsControlled from './CardsControlled';
import CardsUncontrolled from './CardsUncontrolled';
import Timer from './Timer';
import Quotes from './Quotes';

export default function App() {
  return <main>
    <Header />
    <Container />
    <BookOrder />
    <CardsControlled />
    <CardsUncontrolled />
    <Timer />
    <Quotes />
  </main>;
}

