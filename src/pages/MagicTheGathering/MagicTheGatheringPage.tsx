import { Fragment, useMemo, useState } from 'react';
import GameCoveBackLink from '../GameCove/GameCoveBackLink';
import MtgDeckFilter from './MtgDeckFilter/MtgDeckFilter';
import MtgDeckAnalysis from './MtgDeckAnalysis/MtgDeckAnalysis';
import MagicDeckDisplayCard from './MagicDeckDisplayCard/MagicDeckDisplayCard';
import mtgDecks from './MTG Data/mtg-deck-data';
import type { MtgDeck } from '../../types/mtg-types';
import './MagicTheGatheringPage.css';
import './ManaColors.css';

const headerManaSymbols = ['g', 'r', 'w', 'u', 'b', 'c'];

export default function MagicTheGatheringPage() {
  const [filteredDecks, setFilteredDecks] = useState<MtgDeck[]>(mtgDecks);
  const titleIconChoice = 'rarity';
  // Coin flip on load: colored or plain header mana symbols.
  const [colorfulHeaderMana] = useState(() => Math.random() < 0.5);

  const deckComponent = useMemo(() => {
    return filteredDecks.map((deck) => (
      <MagicDeckDisplayCard key={deck.id} deck={deck} />
    ));
  }, [filteredDecks]);

  return (
    <div className="mtg-page">
      <GameCoveBackLink />
      <div className="mtg-header">
        <h1>
          <i className={`ms ms-${titleIconChoice} title-flourish`} />
          <div>Magic: The Gathering Collection</div>
          <i className={`ms ms-${titleIconChoice} title-flourish`} />
        </h1>
        <div className={`mtg-header-mana ${colorfulHeaderMana ? 'colorful' : ''}`}>
          {/* A "string" of mana: ——— G — R — W — U — B — C ——— */}
          <span className="mana-string end start" />
          {headerManaSymbols.map((symbol, i) => (
            <Fragment key={symbol}>
              {i > 0 && <span className="mana-string" />}
              <i className={`ms ms-${symbol}`} />
            </Fragment>
          ))}
          <span className="mana-string end" />
        </div>
        <p>
          Our collection of Magic: The Gathering decks, from casual Commander builds to competitive 60-card constructions.
        </p>
      </div>

      <MtgDeckFilter
        decks={mtgDecks}
        onFilteredDecksChange={setFilteredDecks}
      />

      <MtgDeckAnalysis
        decks={filteredDecks}
      />

      <div className="deck-grid">
        {deckComponent.length > 0 ? (
          deckComponent
        ) : (
          <p className="no-decks">No decks match the current filters.</p>
        )}
      </div>
    </div>
  );
}
