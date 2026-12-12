import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faCheck, faCopy } from '@fortawesome/free-solid-svg-icons';
import Page from '../../../Page';
import RecipeCard from '../RecipeCard/RecipeCard';
import FoodBlogModeToggle from '../FoodBlogModeToggle/FoodBlogModeToggle';
import { foodBlogModeFromParams, withFoodBlogModeParam } from '../FoodBlogModeToggle/food-blog-mode';
import type { Recipe } from '../recipe-types';
import { ingredientsToShoppingList } from '../recipe-format';
import './IndividualRecipePage.css';

type Props = {
  recipes: Recipe[];
  backPath: string;
  backLabel: string;
  unnumbered?: boolean;
  className?: string;
  allowFoodBlogMode?: boolean; // If true, offers the Food Blog Mode toggle on this page
};

export default function IndividualRecipePage({ recipes, backPath, backLabel, unnumbered, className, allowFoodBlogMode = false }: Props) {
  const { recipeId } = useParams<{ recipeId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Seeded from the link that got us here, so the page opens in whatever mode
  // the list page was showing; the toggle below takes over from there.
  const [foodBlogMode, setFoodBlogMode] = useState(
    () => allowFoodBlogMode && foodBlogModeFromParams(searchParams)
  );

  // Lifted out of the card so the copy button grabs the amounts being shown
  const [quantity, setQuantity] = useState(1);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copyResetTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(copyResetTimer.current), []);

  // Hand the mode back to the list page so it stays on across a round trip
  const goBack = () => navigate(withFoodBlogModeParam(backPath, foodBlogMode));
  
  // Create a slug from recipe title for URL-friendly ID
  const createSlug = (title: string): string => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };
  
  // Find the recipe by matching the slug
  const recipe = recipes.find(r => createSlug(r.title) === recipeId);
  
  const copyIngredients = async () => {
    if (!recipe) return;
    try {
      await navigator.clipboard
        .writeText(ingredientsToShoppingList(recipe, quantity));
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
    window.clearTimeout(copyResetTimer.current);
    copyResetTimer.current =
     window.setTimeout(() => setCopyStatus('idle'), 2000);
  };

  if (!recipe) {
    return (
      <Page>
        <div className="individual-recipe-page">
          <button 
            className="back-button"
            onClick={goBack}
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to {backLabel}
          </button>
          <div className="error-message">
            <h1>Recipe Not Found</h1>
            <p>The recipe you're looking for doesn't exist.</p>
          </div>
        </div>
      </Page>
    );
  }
  
  return (
    <Page>
      <div className="individual-recipe-page">
        <div className="individual-recipe-controls">
          <button 
            className="back-button"
            onClick={goBack}
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to {backLabel}
          </button>

          <div className="individual-recipe-controls-end">
            {allowFoodBlogMode && (
              <FoodBlogModeToggle checked={foodBlogMode} onChange={setFoodBlogMode} />
            )}

            <button
              className="copy-ingredients-button"
              onClick={copyIngredients}
              aria-live="polite"
            >
              <FontAwesomeIcon icon={copyStatus === 'copied' ? faCheck : faCopy} />
              {copyStatus === 'copied' ? 'Copied!'
                : copyStatus === 'failed' ? 'Copy failed'
                : 'Copy ingredients'}
            </button>
          </div>
        </div>

        <div className="individual-recipe-container">
          <RecipeCard
            recipe={recipe}
            interactive
            unnumbered={unnumbered}
            className={className}
            useFoodBlogPreamble={foodBlogMode}
            quantity={quantity}
            onQuantityChange={setQuantity}
          />
        </div>
      </div>
    </Page>
  );
}
