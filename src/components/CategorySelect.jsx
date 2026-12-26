const categories = [['wisdom','Мудрость'],['life','Жизнь'],['happiness','Счастье'],['art','Искусство'],['courage','Смелость'],['humor','Юмор']];
export default function CategorySelect({ value, onChange }) {
  return <label>Категория <select value={value} onChange={e => onChange(e.target.value)}>
    <option value="">Любая</option>
    {categories.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
  </select></label>;
}

