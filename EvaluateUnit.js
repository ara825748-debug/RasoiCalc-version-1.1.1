function EvaluateUnit(ingredient, finalIngredients) {
  let unit = ingredientUnits[ingredient] || 'g';

  let toKgUnit;

  if (finalIngredients[ingredient] >= 1000) {
    toKgUnit = (finalIngredients[ingredient] / 1000).toFixed(1); //Remember Me
    if (unit == 'g') {
      unit = 'kg';
    } else {
      unit = 'L';
    }
  } else {
    toKgUnit = finalIngredients[ingredient];
  }

  return [toKgUnit, unit];
}
