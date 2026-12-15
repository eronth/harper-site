import React from 'react';
import { Link } from 'react-router-dom';
import Page from '../../../Page';
import './OrnamentsPage.css';

// Import all gaybird images
import abigail   from '../../../../assets/gaybirds/Abigail.jpg';
import cameron   from '../../../../assets/gaybirds/Cameron.jpg';
import janey     from '../../../../assets/gaybirds/Janey.webp';
import joe       from '../../../../assets/gaybirds/Jo-e.jpg';
import jodie     from '../../../../assets/gaybirds/Jodie.jpg';
import peter     from '../../../../assets/gaybirds/Peter.jpg';
import simon     from '../../../../assets/gaybirds/Simon.jpg';
import kevin     from '../../../../assets/gaybirds/Kevin.jpg';
import nameless1 from '../../../../assets/gaybirds/1.webp';
import nameless2 from '../../../../assets/gaybirds/2.webp';
import nameless3 from '../../../../assets/gaybirds/3.webp';
import nameless4 from '../../../../assets/gaybirds/4.webp';
import nameless5 from '../../../../assets/gaybirds/5.webp';
import nameless6 from '../../../../assets/gaybirds/6.webp';

const gaybirdImages = [
  { src: abigail, alt: 'Abigail' },
  { src: cameron, alt: 'Cameron' },
  { src: janey, alt: 'Janey' },
  { src: joe, alt: 'Jo-e' },
  { src: jodie, alt: 'Jodie' },
  { src: peter, alt: 'Peter' },
  { src: simon, alt: 'Simon' },
  { src: kevin, alt: 'Kevin' },
  { src: nameless1, alt: 'Nameless Bird 1' },
  { src: nameless2, alt: 'Nameless Bird 2' },
  { src: nameless3, alt: 'Nameless Bird 3' },
  { src: nameless4, alt: 'Nameless Bird 4' },
  { src: nameless5, alt: 'Nameless Bird 5' },
  { src: nameless6, alt: 'Nameless Bird 6' },
];

const OrnamentsPage: React.FC = () => {

  return (
    <Page>
      <div className="ornaments-container">
        <Link
          to="/seasonal-cheering/winter"
          className="back-button"
        >
          ← Back to Winter Cheer
        </Link>

        <header className="ornaments-header">
          <h1>The Lil Gay Birdy Troupe (LGBT)</h1>
          <p>A delightful collection of ornaments featuring our favorite feathered friends.</p>
        </header>

        <div className="ornaments-content">
          <div className="image-gallery">
            {gaybirdImages.map((image, index) => (
              <div key={index} className="image-item">
                <img src={image.src} alt={image.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
};

export default OrnamentsPage;
