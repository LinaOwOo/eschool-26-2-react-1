export default function DeliveryOptions({ delivery, onChange }) {
  return <fieldset><legend>Получение</legend>
    <label>Способ
      <select value={delivery.method} onChange={e => onChange({ method: e.target.value })}>
        <option value="pickup">Самовывоз</option><option value="courier">Курьер</option>
      </select>
    </label>
    {delivery.method === 'pickup' ? <label>Пункт выдачи
      <select value={delivery.point} onChange={e => onChange({ point: e.target.value })}>
        {['Центр', 'Север', 'Юг'].map(point => <option key={point}>{point}</option>)}
      </select>
    </label> : <>
      <label>Адрес<input value={delivery.address} onChange={e => onChange({ address: e.target.value })} /></label>
      <label className="check"><input type="checkbox" checked={delivery.giftWrap} onChange={e => onChange({ giftWrap: e.target.checked })} /> Упаковка +100 ₽</label>
    </>}
  </fieldset>;
}

