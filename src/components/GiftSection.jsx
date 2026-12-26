export default function GiftSection({ isGift, giftNote, onChange }) {
  return <fieldset><legend>Подарок</legend>
    <label className="check"><input type="checkbox" checked={isGift} onChange={e => onChange({ isGift: e.target.checked })} /> Это подарок</label>
    {isGift && <label>Подпись на открытке<input value={giftNote} onChange={e => onChange({ giftNote: e.target.value })} /></label>}
  </fieldset>;
}

