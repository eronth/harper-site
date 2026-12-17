import React from 'react';
import type { Town, Building } from '../village-data';
import TownBuildingCard from '../TownBuildingCard/TownBuildingCard';
import './TownSection.css';

type TownSectionProps = {
  town: Town;
  buildings: Building[];
  onBuildingClick: (buildingId: string) => void;
  narrow?: boolean;
}

const TownSection: React.FC<TownSectionProps> = ({ town, buildings, onBuildingClick, narrow }) => {
  const hasBuildings = buildings.filter(b => b.images.length > 0).length > 0;
  const sectionClassName = `town-section ${town.featured ? 'featured' : ''}`;

  return (
    <section className={sectionClassName}>
      <div className="town-header">
        <h2>{town.name}</h2>
        <p>{town.description}</p>
      </div>
      
      {hasBuildings ? (
        <div className={`buildings-grid ${narrow ? 'narrow' : ''}`}>
          {town.headerImage && (
            <img
              className="town-header-image"
              src={town.headerImage}
              alt={`${town.name} overview`}
            />
          )}
          {buildings.map((building) => (
            <TownBuildingCard
              key={building.id}
              building={building}
              onBuildingClick={onBuildingClick}
            />
          ))}
        </div>
      ) : (
        <div className="coming-soon">
          <p>🎄 Buildings coming soon!</p>
        </div>
      )}
    </section>
  );
};

export default TownSection;
