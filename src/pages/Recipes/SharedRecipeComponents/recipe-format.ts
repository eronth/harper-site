import type { Ingredient, Recipe } from './recipe-types';

// How close a decimal must be to a fraction to display as that fraction
const fractionTolerance = 0.015;

const fractions: [number, string][] = [
  // Halve
  [1/2, '½'],
  // Thirds
  [1/3, '⅓'], [2/3, '⅔'],
  // Fourths
  [1/4, '¼'], [3/4, '¾'],
  // Fifths for some reason
  [1/5, '⅕'], [2/5, '⅖'], [3/5, '⅗'], [4/5, '⅘'],
  // Sixths
  [1/6, '⅙'], [5/6, '⅚'],
  // Eighths
  [1/8, '⅛'], [3/8, '⅜'], [5/8, '⅝'], [7/8, '⅞'],
];

function decimalToFraction(decimal: number): string {
  return fractions.find(([value]) => Math.abs(value - decimal) < fractionTolerance)?.[1] ?? '';
}

export function fractionize(quantity: number): string {
  // First split off the whole number
  let wholePart = Math.floor(quantity);
  let decimalPart = quantity - wholePart;
  // Float math (⅔ × 2 = 1.3333333333333333) and approximations like 0.33
  // land near a fraction rather than on it, so snap anything close enough
  if (decimalPart < fractionTolerance) {
    decimalPart = 0;
  } else if (decimalPart > 1 - fractionTolerance) {
    wholePart += 1;
    decimalPart = 0;
  }
  // If the decimal part is 0, return just the whole number
  if (decimalPart === 0) {
    return wholePart.toString();
  }
  const wholeText = wholePart ? `${wholePart}` : '';
  const fraction = decimalToFraction(decimalPart);
  // No matching symbol? Show a rounded decimal rather than dropping it
  return fraction ? `${wholeText}${fraction}` : `${+quantity.toFixed(2)}`;
}

// '2 cup flour', scaled by the recipe multiplier (adjustments not included)
export function ingredientAmountAndName(ingredient: Ingredient, multiplier: number): string {
  const parts: string[] = [];
  if (ingredient.quantity) {
    if (Array.isArray(ingredient.quantity)) {
      parts.push(`${fractionize(ingredient.quantity[0] * multiplier)} - ${fractionize(ingredient.quantity[1] * multiplier)}`);
    } else {
      parts.push(fractionize(ingredient.quantity * multiplier));
    }
  }
  if (ingredient.unit) {
    parts.push(ingredient.unit);
  }
  parts.push(ingredient.name);
  return parts.join(' ').trim();
}

// One ingredient per line, so shopping list apps split them into separate items
export function ingredientsToShoppingList(recipe: Recipe, multiplier: number): string {
  return recipe.ingredientsLists
    .flatMap(list => list.ingredients)
    .map(ingredient => {
      const line = ingredientAmountAndName(ingredient, multiplier);
      return ingredient.adjustments ? `${line} (${ingredient.adjustments})` : line;
    })
    .join('\n');
}
