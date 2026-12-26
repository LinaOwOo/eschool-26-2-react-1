import { useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';

const names = ['Анна', 'Мира', 'Лена', 'Саша', 'Даша'];
function pickName(previous) {
  const options = names.filter(name => name !== previous);
  return options[Math.floor(Math.random() * options.length)];
}
export default function Container() {
  const [name, setName] = useState(() => pickName());
  const [changed, setChanged] = useState(false);
  function changeName() {
    setName(pickName(name));
    setChanged(true);
  }
  return <section><h2>Приветствие</h2>
    <Greeting name={name} changed={changed} />
    <NameChangeButton onNameChange={changeName} />
  </section>;
}

