let ingredientList = document.querySelector('.ingredient-list');

const form = document.querySelector('#dishForm');

// NEW: remember the caterer's name between visits
try {
  const savedCaterer = localStorage.getItem('rasoicalc.catererName');
  if (savedCaterer) document.querySelector('#catererName').value = savedCaterer;
} catch (e) {}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const quantity = Number(document.querySelector('#people').value);

  // NEW: order details
  const catererName = document.querySelector('#catererName').value.trim();
  const clientName = document.querySelector('#clientName').value.trim();
  const clientAddress = document.querySelector('#clientAddress').value.trim();

  if (!catererName || !clientName || !clientAddress) {
    appDialog.alert({
      title: lang.t('dlgMissingTitle'),
      message: lang.t('dlgMissingMsg'),
    });
    return;
  }

  if (!(quantity >= 1)) {
    appDialog.alert({
      title: lang.t('dlgPeopleTitle'),
      message: lang.t('dlgPeopleMsg'),
    });
    return;
  }

  const recipeAll = [];
  const finalIngredients = {};
  const orderDishes = []; // NEW: dish name + category + recipe, used by the PDFs

  // CHANGED: only look inside .options, so the new "Also generate ingredient
  // list invoice" checkbox is not mistaken for a dish
  const selectedBoxes = [
    ...document.querySelectorAll('.options input[type="checkbox"]:checked'),
  ];
  const selected = selectedBoxes.map((checkbox) => checkbox.value);

  if (selected.length === 0) {
    appDialog.alert({
      title: lang.t('dlgNoDishTitle'),
      message: lang.t('dlgNoDishMsg'),
    });
    return;
  }

  console.log(selected);

  //
  let ingredientListHTML = ``;

  selected.forEach((dish, index) => {
    let recipeEach = dishIngredients[dish](quantity);
    recipeAll.push(recipeEach);

    // NEW
    orderDishes.push({
      value: dish,
      // dataset.en = the English name (kept even while the page is in Hindi)
      label:
        selectedBoxes[index].closest('label').dataset.en ||
        selectedBoxes[index]
          .closest('label')
          .textContent.replace(/\s+/g, ' ')
          .trim(),
      category:
        selectedBoxes[index].closest('details').querySelector('summary').dataset
          .en ||
        selectedBoxes[index]
          .closest('details')
          .querySelector('summary')
          .textContent.trim(),
      recipe: recipeEach,
    });

    ingredientListHTML = ingredientListHTML + `<h1>${dish}</h1>`;

    for (const ingredient in recipeEach) {
      // console.log(ingredient);             // Key
      // console.log(ingredients[ingredient]); // Value

      let [toKgValue, unit] = EvaluateUnit(ingredient, recipeEach);

      ingredientListHTML =
        ingredientListHTML + `<div>${ingredient}:${toKgValue}${unit}</div>`;
    }
  });
  console.log(recipeAll);

  //

  recipeAll.forEach((recipe) => {
    Object.entries(recipe).forEach(([ingredient, quantity]) => {
      if (finalIngredients[ingredient]) {
        finalIngredients[ingredient] += quantity;
      } else {
        finalIngredients[ingredient] = quantity;
      }
    });
  });

  console.log(finalIngredients);

  //

  ingredientListHTML = ingredientListHTML + `<h1>Over All Ingredients</h1>`;

  for (const ingredient in finalIngredients) {
    //  console.log(ingredient);             //key
    //  console.log(ingredients[ingredient]); //value
    //  let listItem = `<div>${ingredient}:${finalIngredients[ingredient]}g</div>`

    // let unit = ingredientUnits[ingredient] || "g";

    // let toKgUnit;

    // if(finalIngredients[ingredient]>=1000){
    //    toKgUnit = finalIngredients[ingredient]/1000
    //    if(unit == 'g'){
    //     unit='kg'
    //    }else{
    //     unit= 'L'
    //    }
    // } else{
    //     toKgUnit=finalIngredients[ingredient]
    // }

    let [toKgValue, unit] = EvaluateUnit(ingredient, finalIngredients);

    let listItem = `<div>${ingredient}: ${toKgValue}${unit}</div>`;
    ingredientListHTML = ingredientListHTML + listItem;
  }

  ingredientList.innerHTML = ingredientListHTML;

  // NEW: keep the latest submitted data for the PDF buttons
  window.lastOrder = {
    catererName,
    clientName,
    clientAddress,
    people: quantity,
    dishes: orderDishes,
    totals: finalIngredients,
  };
  try {
    localStorage.setItem('rasoicalc.catererName', catererName);
  } catch (e) {}
  updateDownloadButtons();
});
