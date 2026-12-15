import { useMemo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import Page from '../../Page';
import HobbyBenchBackLink from '../HobbyBenchBackLink';
import paintRanges from '../../../data/paints/paint-data';
import './PaintCollection.css';

export default function PaintCollection() {
  const [query, setQuery] = useState('');

  const totalPaints = useMemo(() =>
    paintRanges.reduce((sum, range) =>
      sum + range.groups.reduce((groupSum, group) => groupSum + group.paints.length, 0), 0),
  []);

  // Every search term must match the paint's name (old or new) or its group (so "wash" lists the washes)
  const visibleRanges = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

    return paintRanges
      .map(range => ({
        ...range,
        groups: range.groups
          .map(group => ({
            ...group,
            paints: group.paints.filter(paint => {
              const haystack = `${paint.name} ${paint.newName ?? ''} ${group.name} ${range.brand} ${range.line}`.toLowerCase();
              return terms.every(term => haystack.includes(term));
            }),
          }))
          .filter(group => group.paints.length > 0),
      }))
      .filter(range => range.groups.length > 0);
  }, [query]);

  const visibleCount = visibleRanges.reduce((sum, range) =>
    sum + range.groups.reduce((groupSum, group) => groupSum + group.paints.length, 0), 0);

  return (
    <Page>
      <div className="paint-collection">
        <HobbyBenchBackLink />

        <div className="paint-header">
          <h1>Paint Collection</h1>
          <p>Every miniature paint on the shelf, so there's no double-buying at the hobby store.</p>
        </div>

        <search className="paint-search">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
          <input
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search paints (try &quot;red&quot; or &quot;wash&quot;)"
            aria-label="Search paints"
          />
        </search>

        <div className="paint-results-info" aria-live="polite">
          Showing {visibleCount} of {totalPaints} paints
        </div>

        {visibleRanges.map(range => (
          <section key={range.id} className="paint-range">
            <h2>{range.brand} {range.line}</h2>

            {range.groups.map(group => (
              <article
                key={group.id}
                className={`paint-group${group.lidColor ? ` lid-${group.lidColor}` : ''}`}
              >
                <h3>
                  {group.lidColor && <span className="lid-dot" title={`${group.lidColor} lids`} aria-hidden="true" />}
                  {group.name}
                  <span className="paint-group-count">{group.paints.length}</span>
                </h3>
                <ul className="paint-list">
                  {group.paints.map(paint => (
                    <li key={paint.name} className="paint-item">
                      {paint.name}
                      {paint.newName && <span className="paint-new-name">Fanatic: {paint.newName}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>
        ))}

        {visibleCount === 0 && (
          <div className="no-paints">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            <h3>No paints match "{query.trim()}"</h3>
            <p>Might be time to go shopping!</p>
          </div>
        )}
      </div>
    </Page>
  );
}
