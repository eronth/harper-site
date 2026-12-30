import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen, faPlus } from '@fortawesome/free-solid-svg-icons';
import { useGarage } from '../garage/garage-context';
import UnitCard from '../components/UnitCard';
import { glBase } from '../lib/gaslands-style';

export default function VehiclesView() {
  const { vehicles, visible, catalog } = useGarage();
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const list = visible(vehicles).filter(v => {
    if (!q) { return true; }

    const type = catalog.vehicleTypes.find(t => t.id === v.typeId)?.name ?? '';
    return ([v.name, ...(v.livery ?? []), ...(v.roles ?? []), type]
      .some(s => s.toLowerCase().includes(q))
    );
  });

  return (
    <section>
      <div className="gl-toolbar">
        <h2>Vehicles</h2>
        <input className="gl-search" type="search" placeholder="Search vehicles" value={query} onChange={e => setQuery(e.target.value)} />
        <Link className="gl-btn gl-btn-primary" to={`${glBase}/vehicles/new`}><FontAwesomeIcon icon={faPlus} /> New vehicle</Link>
      </div>

      {!list.length && (
        <p className="gl-empty-state">
          {q ? 'No vehicles match that search.' : 'No vehicles in the garage yet. Build one, or turn on "Show everyone\'s" up top.'}
        </p>
      )}

      <div className="gl-unit-grid">
        {list.map(v => (
          <UnitCard key={v.id} vehicle={v} showOrigin>
            <Link className="gl-btn gl-btn-small" to={`${glBase}/vehicles/${v.id}`}><FontAwesomeIcon icon={faPen} /> Edit</Link>
          </UnitCard>
        ))}
      </div>
    </section>
  );
}
