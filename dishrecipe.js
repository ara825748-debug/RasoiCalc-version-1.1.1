// Quantities are per person expected to consume this dish.
// Liquids are measured in ml. All other ingredients are measured in grams.
// These are starter estimates for large-event catering; adjust using your actual recipes and serving sizes.
const ingredientUnits = {
  water: 'ml',
  milk: 'ml',
  sodaWater: 'ml',
  cookingOil: 'ml',
  mustardOil: 'ml',
  coconutOil: 'ml',
  oliveOil: 'ml',
  ghee: 'ml',
  lemonJuice: 'ml',
  freshCream: 'ml',
  roseWater: 'ml',
  fruitJuice: 'ml',
  orangeJuice: 'ml',
  sugarSyrup: 'ml',
  tamarindWater: 'ml',
  vinegar: 'ml',
  soySauce: 'ml',
  sesameOil: 'ml',
  tomatoKetchup: 'ml',
  chilliSauce: 'ml',
  honey: 'ml',
  chocolateSyrup: 'ml',
  roseSyrup: 'ml',
  iceCream: 'ml',
  vanillaIceCream: 'ml',
  chocolateIceCream: 'ml',
  schezwanSauce: 'ml',
  vanillaEssence: 'ml',
};

const dishIngredients = {
  // Water & Welcome Drinks
  Water(people) {
    let result = {
      water: 250 * people,
    };
    return result;
  },

  AamPanna(people) {
    let result = {
      rawMango: 45 * people,
      sugar: 15 * people,
      water: 190 * people,
      roastedCuminPowder: 1 * people,
      blackSalt: 1 * people,
      mintLeaves: 2 * people,
    };
    return result;
  },

  Chaas(people) {
    let result = {
      curd: 80 * people,
      water: 170 * people,
      roastedCuminPowder: 1 * people,
      blackSalt: 1 * people,
      salt: 0.5 * people,
      corianderLeaves: 1 * people,
    };
    return result;
  },

  MasalaChaas(people) {
    let result = {
      curd: 80 * people,
      water: 160 * people,
      roastedCuminPowder: 1 * people,
      blackSalt: 1 * people,
      salt: 0.5 * people,
      greenChilli: 0.5 * people,
      corianderLeaves: 1 * people,
      mintLeaves: 1 * people,
    };
    return result;
  },

  Lassi(people) {
    let result = {
      curd: 140 * people,
      water: 50 * people,
      sugar: 15 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  SweetLassi(people) {
    let result = {
      curd: 140 * people,
      water: 50 * people,
      sugar: 22 * people,
      cardamomPowder: 0.2 * people,
      roseWater: 1 * people,
    };
    return result;
  },

  Shikanji(people) {
    let result = {
      water: 220 * people,
      lemonJuice: 12 * people,
      sugar: 15 * people,
      blackSalt: 1 * people,
      roastedCuminPowder: 0.5 * people,
    };
    return result;
  },

  NimbuPani(people) {
    let result = {
      water: 230 * people,
      lemonJuice: 12 * people,
      sugar: 15 * people,
      salt: 0.5 * people,
    };
    return result;
  },

  Lemonade(people) {
    let result = {
      water: 220 * people,
      lemonJuice: 15 * people,
      sugar: 18 * people,
      mintLeaves: 1 * people,
    };
    return result;
  },

  MasalaLemonSoda(people) {
    let result = {
      sodaWater: 200 * people,
      lemonJuice: 12 * people,
      sugarSyrup: 15 * people,
      blackSalt: 1 * people,
      roastedCuminPowder: 0.5 * people,
      mintLeaves: 1 * people,
    };
    return result;
  },

  Thandai(people) {
    let result = {
      milk: 220 * people,
      sugar: 18 * people,
      almonds: 4 * people,
      cashews: 3 * people,
      melonSeeds: 2 * people,
      fennelSeeds: 1 * people,
      blackPepper: 0.2 * people,
      cardamomPowder: 0.3 * people,
      roseWater: 2 * people,
      saffron: 0.05 * people,
    };
    return result;
  },

  FruitPunch(people) {
    let result = {
      mixedFruit: 45 * people,
      fruitJuice: 100 * people,
      orangeJuice: 60 * people,
      water: 40 * people,
      sugarSyrup: 10 * people,
      lemonJuice: 3 * people,
    };
    return result;
  },

  // Juice & Milkshakes
  AnjeerShake(people) {
    let result = {
      milk: 220 * people,
      driedFigs: 25 * people,
      sugar: 8 * people,
      almonds: 4 * people,
    };
    return result;
  },

  BadamMilk(people) {
    let result = {
      milk: 230 * people,
      almonds: 12 * people,
      sugar: 15 * people,
      cardamomPowder: 0.2 * people,
      saffron: 0.05 * people,
    };
    return result;
  },

  BadamShake(people) {
    let result = {
      milk: 220 * people,
      almonds: 12 * people,
      sugar: 15 * people,
      iceCream: 20 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  BananaShake(people) {
    let result = {
      milk: 220 * people,
      banana: 70 * people,
      sugar: 8 * people,
      iceCream: 20 * people,
    };
    return result;
  },

  ColdCoffee(people) {
    let result = {
      milk: 200 * people,
      water: 20 * people,
      instantCoffee: 2 * people,
      sugar: 15 * people,
      iceCream: 25 * people,
    };
    return result;
  },

  FruitJuice(people) {
    let result = {
      mixedFruit: 80 * people,
      water: 100 * people,
      sugar: 5 * people,
      lemonJuice: 2 * people,
    };
    return result;
  },

  JamunShake(people) {
    let result = {
      milk: 200 * people,
      jamun: 70 * people,
      sugar: 12 * people,
      iceCream: 20 * people,
    };
    return result;
  },

  Milkshake(people) {
    let result = {
      milk: 220 * people,
      sugar: 12 * people,
      iceCream: 30 * people,
      vanillaEssence: 0.2 * people,
    };
    return result;
  },

  NutsShake(people) {
    let result = {
      milk: 220 * people,
      mixedNuts: 18 * people,
      sugar: 12 * people,
      dates: 8 * people,
      iceCream: 20 * people,
    };
    return result;
  },

  OrangeJuice(people) {
    let result = {
      orange: 180 * people,
      water: 20 * people,
      sugar: 5 * people,
    };
    return result;
  },

  OreoShake(people) {
    let result = {
      milk: 200 * people,
      oreoBiscuits: 22 * people,
      sugar: 5 * people,
      iceCream: 25 * people,
    };
    return result;
  },

  WatermelonJuice(people) {
    let result = {
      watermelon: 220 * people,
      lemonJuice: 2 * people,
      sugar: 5 * people,
    };
    return result;
  },

  WatermelonShake(people) {
    let result = {
      watermelon: 150 * people,
      milk: 100 * people,
      sugar: 10 * people,
      iceCream: 15 * people,
    };
    return result;
  },

  // Tea & Coffee
  ElaichiChai(people) {
    let result = {
      water: 100 * people,
      milk: 100 * people,
      teaLeaves: 2 * people,
      sugar: 10 * people,
      cardamom: 0.3 * people,
      ginger: 1 * people,
    };
    return result;
  },

  MasalaChai(people) {
    let result = {
      water: 100 * people,
      milk: 100 * people,
      teaLeaves: 2 * people,
      sugar: 10 * people,
      ginger: 1 * people,
      cardamom: 0.2 * people,
      cloves: 0.1 * people,
      blackPepper: 0.1 * people,
      cinnamon: 0.1 * people,
    };
    return result;
  },

  Tea(people) {
    let result = {
      water: 110 * people,
      milk: 90 * people,
      teaLeaves: 2 * people,
      sugar: 10 * people,
      ginger: 1 * people,
    };
    return result;
  },

  Coffee(people) {
    let result = {
      water: 30 * people,
      milk: 170 * people,
      instantCoffee: 2 * people,
      sugar: 10 * people,
    };
    return result;
  },

  // Soups
  CornSoup(people) {
    let result = {
      sweetCorn: 35 * people,
      water: 160 * people,
      milk: 20 * people,
      cornflour: 4 * people,
      springOnion: 4 * people,
      butter: 3 * people,
      salt: 2 * people,
      blackPepper: 0.3 * people,
    };
    return result;
  },

  HotAndSourSoup(people) {
    let result = {
      cabbage: 15 * people,
      carrot: 15 * people,
      capsicum: 10 * people,
      mushroom: 10 * people,
      water: 175 * people,
      soySauce: 4 * people,
      vinegar: 3 * people,
      cornflour: 4 * people,
      cookingOil: 2 * people,
      garlic: 1 * people,
      blackPepper: 0.3 * people,
      salt: 1 * people,
    };
    return result;
  },

  SweetCornSoup(people) {
    let result = {
      sweetCorn: 45 * people,
      water: 155 * people,
      cornflour: 5 * people,
      carrot: 8 * people,
      springOnion: 3 * people,
      butter: 3 * people,
      salt: 2 * people,
      blackPepper: 0.2 * people,
    };
    return result;
  },

  TomatoSoup(people) {
    let result = {
      tomato: 130 * people,
      water: 70 * people,
      onion: 10 * people,
      butter: 4 * people,
      freshCream: 8 * people,
      sugar: 2 * people,
      cornflour: 2 * people,
      salt: 2 * people,
      blackPepper: 0.2 * people,
    };
    return result;
  },

  VegetableSoup(people) {
    let result = {
      carrot: 20 * people,
      cabbage: 15 * people,
      beans: 15 * people,
      peas: 10 * people,
      onion: 8 * people,
      water: 160 * people,
      cornflour: 4 * people,
      butter: 3 * people,
      salt: 2 * people,
      blackPepper: 0.2 * people,
    };
    return result;
  },

  WontonSoup(people) {
    let result = {
      wonton: 45 * people,
      cabbage: 10 * people,
      carrot: 8 * people,
      springOnion: 4 * people,
      water: 150 * people,
      soySauce: 4 * people,
      sesameOil: 1 * people,
      garlic: 1 * people,
      salt: 1 * people,
      blackPepper: 0.2 * people,
    };
    return result;
  },

  // Starters & Tandoori Items
  AlooTikki(people) {
    let result = {
      potato: 100 * people,
      cornflour: 8 * people,
      breadCrumbs: 8 * people,
      greenChilli: 1 * people,
      ginger: 1 * people,
      corianderLeaves: 2 * people,
      cookingOil: 12 * people,
      salt: 2 * people,
      redChilliPowder: 0.3 * people,
    };
    return result;
  },

  CheeseBalls(people) {
    let result = {
      cheese: 45 * people,
      potato: 35 * people,
      cornflour: 8 * people,
      breadCrumbs: 12 * people,
      cookingOil: 15 * people,
      blackPepper: 0.2 * people,
      salt: 1 * people,
    };
    return result;
  },

  CornTikki(people) {
    let result = {
      sweetCorn: 55 * people,
      potato: 45 * people,
      cornflour: 8 * people,
      breadCrumbs: 8 * people,
      greenChilli: 1 * people,
      corianderLeaves: 2 * people,
      cookingOil: 12 * people,
      salt: 2 * people,
    };
    return result;
  },

  HaraBharaKebab(people) {
    let result = {
      spinach: 30 * people,
      peas: 35 * people,
      potato: 45 * people,
      paneer: 12 * people,
      cornflour: 8 * people,
      cookingOil: 12 * people,
      ginger: 1 * people,
      greenChilli: 1 * people,
      salt: 2 * people,
    };
    return result;
  },

  HariyaliPaneerTikka(people) {
    let result = {
      paneer: 80 * people,
      curd: 18 * people,
      mintLeaves: 3 * people,
      corianderLeaves: 3 * people,
      gingerGarlicPaste: 3 * people,
      cookingOil: 5 * people,
      lemonJuice: 3 * people,
      besan: 3 * people,
      salt: 2 * people,
      garamMasala: 0.5 * people,
    };
    return result;
  },

  PaneerTikka(people) {
    let result = {
      paneer: 80 * people,
      curd: 18 * people,
      capsicum: 15 * people,
      onion: 15 * people,
      gingerGarlicPaste: 3 * people,
      tandooriMasala: 2 * people,
      cookingOil: 5 * people,
      lemonJuice: 3 * people,
      salt: 2 * people,
    };
    return result;
  },

  PaneerPakora(people) {
    let result = {
      paneer: 65 * people,
      besan: 25 * people,
      riceFlour: 5 * people,
      ajwain: 0.3 * people,
      redChilliPowder: 0.5 * people,
      salt: 2 * people,
      cookingOil: 15 * people,
    };
    return result;
  },

  TandooriPaneer(people) {
    let result = {
      paneer: 85 * people,
      curd: 18 * people,
      onion: 12 * people,
      capsicum: 12 * people,
      tandooriMasala: 2 * people,
      gingerGarlicPaste: 3 * people,
      cookingOil: 5 * people,
      lemonJuice: 3 * people,
      salt: 2 * people,
    };
    return result;
  },

  VegCutlet(people) {
    let result = {
      potato: 55 * people,
      carrot: 15 * people,
      peas: 15 * people,
      beans: 10 * people,
      breadCrumbs: 15 * people,
      cornflour: 5 * people,
      cookingOil: 12 * people,
      salt: 2 * people,
      garamMasala: 0.3 * people,
    };
    return result;
  },

  TandooriChicken(people) {
    let result = {
      chicken: 130 * people,
      curd: 25 * people,
      gingerGarlicPaste: 5 * people,
      lemonJuice: 5 * people,
      tandooriMasala: 3 * people,
      cookingOil: 5 * people,
      salt: 2 * people,
    };
    return result;
  },

  TandooriSnacks(people) {
    let result = {
      mixedVegetables: 80 * people,
      curd: 20 * people,
      besan: 8 * people,
      gingerGarlicPaste: 3 * people,
      tandooriMasala: 2 * people,
      cookingOil: 8 * people,
      lemonJuice: 3 * people,
      salt: 2 * people,
    };
    return result;
  },

  SoyaChaap(people) {
    let result = {
      soyaChaap: 100 * people,
      curd: 25 * people,
      onion: 12 * people,
      capsicum: 12 * people,
      gingerGarlicPaste: 4 * people,
      tandooriMasala: 3 * people,
      cookingOil: 8 * people,
      freshCream: 8 * people,
      lemonJuice: 3 * people,
      salt: 2 * people,
    };
    return result;
  },

  SpringRolls(people) {
    let result = {
      springRollWrapper: 35 * people,
      cabbage: 25 * people,
      carrot: 15 * people,
      capsicum: 10 * people,
      noodles: 10 * people,
      soySauce: 3 * people,
      cookingOil: 15 * people,
      garlic: 1 * people,
      salt: 2 * people,
      blackPepper: 0.2 * people,
    };
    return result;
  },

  VegSeekhKebab(people) {
    let result = {
      mixedVegetables: 65 * people,
      potato: 25 * people,
      paneer: 15 * people,
      besan: 10 * people,
      gingerGarlicPaste: 2 * people,
      garamMasala: 0.5 * people,
      cookingOil: 8 * people,
      salt: 2 * people,
    };
    return result;
  },

  // Chaat & Street Food
  BhelPuri(people) {
    let result = {
      puffedRice: 30 * people,
      sev: 12 * people,
      papdi: 10 * people,
      potato: 20 * people,
      onion: 12 * people,
      tomato: 12 * people,
      tamarindChutney: 12 * people,
      greenChutney: 6 * people,
      lemonJuice: 2 * people,
      corianderLeaves: 2 * people,
    };
    return result;
  },

  DahiBhalla(people) {
    let result = {
      uradDal: 35 * people,
      curd: 90 * people,
      sugar: 3 * people,
      tamarindChutney: 10 * people,
      roastedCuminPowder: 0.5 * people,
      redChilliPowder: 0.3 * people,
      blackSalt: 1 * people,
      cookingOil: 8 * people,
    };
    return result;
  },

  DahiPapdiChaat(people) {
    let result = {
      papdi: 25 * people,
      curd: 70 * people,
      potato: 25 * people,
      chickpeas: 15 * people,
      sev: 8 * people,
      tamarindChutney: 10 * people,
      greenChutney: 5 * people,
      roastedCuminPowder: 0.5 * people,
      blackSalt: 1 * people,
    };
    return result;
  },

  DahiPuri(people) {
    let result = {
      puri: 30 * people,
      curd: 55 * people,
      potato: 20 * people,
      chickpeas: 10 * people,
      sev: 8 * people,
      tamarindChutney: 8 * people,
      greenChutney: 4 * people,
      roastedCuminPowder: 0.5 * people,
      blackSalt: 1 * people,
    };
    return result;
  },

  PaniPuri(people) {
    let result = {
      puri: 30 * people,
      potato: 25 * people,
      chickpeas: 10 * people,
      mintLeaves: 4 * people,
      corianderLeaves: 3 * people,
      tamarindWater: 35 * people,
      water: 50 * people,
      roastedCuminPowder: 0.5 * people,
      blackSalt: 1 * people,
      boondi: 3 * people,
    };
    return result;
  },

  PapdiChaat(people) {
    let result = {
      papdi: 30 * people,
      potato: 30 * people,
      curd: 50 * people,
      chickpeas: 12 * people,
      tamarindChutney: 10 * people,
      greenChutney: 5 * people,
      sev: 8 * people,
      roastedCuminPowder: 0.5 * people,
      salt: 1 * people,
    };
    return result;
  },

  SevPuri(people) {
    let result = {
      puri: 30 * people,
      potato: 25 * people,
      onion: 10 * people,
      tomato: 10 * people,
      sev: 15 * people,
      greenChutney: 7 * people,
      tamarindChutney: 7 * people,
      lemonJuice: 2 * people,
      corianderLeaves: 2 * people,
    };
    return result;
  },

  SamosaChaat(people) {
    let result = {
      samosa: 70 * people,
      chickpeas: 45 * people,
      curd: 35 * people,
      tamarindChutney: 12 * people,
      greenChutney: 5 * people,
      onion: 8 * people,
      sev: 8 * people,
      roastedCuminPowder: 0.5 * people,
      blackSalt: 1 * people,
    };
    return result;
  },

  PavBhaji(people) {
    let result = {
      potato: 65 * people,
      cauliflower: 20 * people,
      peas: 15 * people,
      capsicum: 10 * people,
      tomato: 25 * people,
      onion: 15 * people,
      pav: 60 * people,
      butter: 10 * people,
      cookingOil: 5 * people,
      pavBhajiMasala: 2 * people,
      lemonJuice: 3 * people,
      salt: 2 * people,
    };
    return result;
  },

  ChaatPapdi(people) {
    let result = {
      papdi: 30 * people,
      potato: 25 * people,
      chickpeas: 12 * people,
      onion: 8 * people,
      curd: 30 * people,
      tamarindChutney: 10 * people,
      greenChutney: 5 * people,
      sev: 8 * people,
      chaatMasala: 1 * people,
    };
    return result;
  },

  // Snacks & Farsan
  BreadPakora(people) {
    let result = {
      bread: 50 * people,
      potato: 35 * people,
      besan: 25 * people,
      greenChilli: 1 * people,
      ajwain: 0.3 * people,
      cookingOil: 15 * people,
      salt: 2 * people,
      redChilliPowder: 0.3 * people,
    };
    return result;
  },

  Dhokla(people) {
    let result = {
      besan: 45 * people,
      curd: 15 * people,
      water: 20 * people,
      sugar: 3 * people,
      lemonJuice: 2 * people,
      cookingOil: 3 * people,
      mustardSeeds: 0.5 * people,
      sesameSeeds: 0.5 * people,
      salt: 2 * people,
      eno: 1 * people,
    };
    return result;
  },

  FrenchFries(people) {
    let result = {
      potato: 150 * people,
      cookingOil: 18 * people,
      salt: 2 * people,
      blackPepper: 0.2 * people,
    };
    return result;
  },

  Gulgule(people) {
    let result = {
      wheatFlour: 45 * people,
      jaggery: 18 * people,
      water: 15 * people,
      fennelSeeds: 0.5 * people,
      cookingOil: 12 * people,
    };
    return result;
  },

  Handvo(people) {
    let result = {
      rice: 25 * people,
      mixedDal: 20 * people,
      bottleGourd: 25 * people,
      curd: 15 * people,
      sesameSeeds: 1 * people,
      mustardSeeds: 0.5 * people,
      cookingOil: 5 * people,
      sugar: 2 * people,
      salt: 2 * people,
    };
    return result;
  },

  Kachori(people) {
    let result = {
      maida: 35 * people,
      moongDal: 18 * people,
      besan: 5 * people,
      cookingOil: 15 * people,
      fennelSeeds: 0.5 * people,
      corianderPowder: 0.5 * people,
      redChilliPowder: 0.3 * people,
      salt: 2 * people,
    };
    return result;
  },

  Khaman(people) {
    let result = {
      besan: 45 * people,
      sugar: 4 * people,
      lemonJuice: 2 * people,
      water: 25 * people,
      cookingOil: 3 * people,
      mustardSeeds: 0.5 * people,
      greenChilli: 0.5 * people,
      salt: 2 * people,
      eno: 1 * people,
    };
    return result;
  },

  MirchiVada(people) {
    let result = {
      greenChilli: 35 * people,
      potato: 35 * people,
      besan: 25 * people,
      ajwain: 0.3 * people,
      cookingOil: 15 * people,
      salt: 2 * people,
      redChilliPowder: 0.2 * people,
    };
    return result;
  },

  MoongDalPakoda(people) {
    let result = {
      moongDal: 40 * people,
      onion: 8 * people,
      greenChilli: 1 * people,
      ginger: 1 * people,
      corianderLeaves: 2 * people,
      cookingOil: 15 * people,
      salt: 2 * people,
      cuminSeeds: 0.3 * people,
    };
    return result;
  },

  NamakPare(people) {
    let result = {
      maida: 35 * people,
      semolina: 5 * people,
      ghee: 5 * people,
      ajwain: 0.3 * people,
      salt: 1 * people,
      cookingOil: 12 * people,
    };
    return result;
  },

  Nankhatai(people) {
    let result = {
      maida: 25 * people,
      besan: 8 * people,
      sugar: 15 * people,
      ghee: 12 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  OnionPakora(people) {
    let result = {
      onion: 55 * people,
      besan: 25 * people,
      riceFlour: 5 * people,
      greenChilli: 1 * people,
      corianderLeaves: 2 * people,
      ajwain: 0.3 * people,
      cookingOil: 15 * people,
      salt: 2 * people,
    };
    return result;
  },

  Poha(people) {
    let result = {
      poha: 55 * people,
      onion: 15 * people,
      potato: 20 * people,
      peanuts: 6 * people,
      peas: 8 * people,
      cookingOil: 5 * people,
      mustardSeeds: 0.5 * people,
      turmericPowder: 0.3 * people,
      lemonJuice: 3 * people,
      corianderLeaves: 2 * people,
      salt: 2 * people,
    };
    return result;
  },

  Samosa(people) {
    let result = {
      maida: 35 * people,
      potato: 55 * people,
      peas: 8 * people,
      cookingOil: 15 * people,
      ajwain: 0.3 * people,
      cuminSeeds: 0.3 * people,
      corianderPowder: 0.5 * people,
      salt: 2 * people,
    };
    return result;
  },

  SabudanaKhichdi(people) {
    let result = {
      sabudana: 60 * people,
      potato: 20 * people,
      peanuts: 8 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      greenChilli: 1 * people,
      lemonJuice: 2 * people,
      salt: 2 * people,
    };
    return result;
  },

  Upma(people) {
    let result = {
      semolina: 50 * people,
      onion: 12 * people,
      carrot: 8 * people,
      peas: 8 * people,
      ghee: 4 * people,
      mustardSeeds: 0.5 * people,
      uradDal: 2 * people,
      cashews: 3 * people,
      water: 100 * people,
      salt: 2 * people,
    };
    return result;
  },

  VadaPav(people) {
    let result = {
      pav: 60 * people,
      potato: 55 * people,
      besan: 18 * people,
      garlic: 2 * people,
      greenChilli: 1 * people,
      cookingOil: 15 * people,
      mustardSeeds: 0.3 * people,
      turmericPowder: 0.3 * people,
      salt: 2 * people,
    };
    return result;
  },

  CheeseSandwich(people) {
    let result = {
      bread: 60 * people,
      cheese: 25 * people,
      butter: 5 * people,
      cucumber: 12 * people,
      tomato: 12 * people,
      capsicum: 8 * people,
      blackPepper: 0.2 * people,
      salt: 1 * people,
    };
    return result;
  },

  Sandwich(people) {
    let result = {
      bread: 60 * people,
      potato: 25 * people,
      cucumber: 12 * people,
      tomato: 12 * people,
      onion: 8 * people,
      butter: 5 * people,
      greenChutney: 5 * people,
      salt: 1 * people,
      blackPepper: 0.2 * people,
    };
    return result;
  },

  JumboSandwich(people) {
    let result = {
      bread: 90 * people,
      potato: 35 * people,
      cucumber: 15 * people,
      tomato: 15 * people,
      onion: 10 * people,
      capsicum: 10 * people,
      cheese: 18 * people,
      butter: 7 * people,
      greenChutney: 6 * people,
      salt: 2 * people,
    };
    return result;
  },

  Toast(people) {
    let result = {
      bread: 40 * people,
      butter: 5 * people,
      sugar: 2 * people,
    };
    return result;
  },

  Rusk(people) {
    let result = {
      rusk: 35 * people,
    };
    return result;
  },

  // Salad
  CucumberSalad(people) {
    let result = {
      cucumber: 100 * people,
      lemonJuice: 3 * people,
      salt: 1 * people,
      blackPepper: 0.2 * people,
      corianderLeaves: 1 * people,
    };
    return result;
  },

  FruitChaat(people) {
    let result = {
      apple: 25 * people,
      banana: 20 * people,
      papaya: 25 * people,
      pomegranate: 15 * people,
      orange: 20 * people,
      lemonJuice: 3 * people,
      chaatMasala: 1 * people,
      blackSalt: 0.5 * people,
    };
    return result;
  },

  GreenSalad(people) {
    let result = {
      cucumber: 35 * people,
      tomato: 25 * people,
      carrot: 20 * people,
      lettuce: 15 * people,
      lemonJuice: 3 * people,
      salt: 1 * people,
    };
    return result;
  },

  IndianSalad(people) {
    let result = {
      cucumber: 35 * people,
      onion: 25 * people,
      tomato: 25 * people,
      carrot: 15 * people,
      lemonJuice: 3 * people,
      salt: 1 * people,
      chaatMasala: 0.5 * people,
    };
    return result;
  },

  OnionSalad(people) {
    let result = {
      onion: 75 * people,
      lemonJuice: 4 * people,
      greenChilli: 1 * people,
      corianderLeaves: 1 * people,
      salt: 1 * people,
    };
    return result;
  },

  SproutsSalad(people) {
    let result = {
      mixedSprouts: 75 * people,
      onion: 10 * people,
      tomato: 10 * people,
      cucumber: 15 * people,
      lemonJuice: 4 * people,
      chaatMasala: 1 * people,
      corianderLeaves: 2 * people,
    };
    return result;
  },

  TossedSalad(people) {
    let result = {
      lettuce: 30 * people,
      cucumber: 20 * people,
      carrot: 20 * people,
      capsicum: 15 * people,
      tomato: 15 * people,
      lemonJuice: 3 * people,
      oliveOil: 3 * people,
      salt: 1 * people,
      blackPepper: 0.2 * people,
    };
    return result;
  },

  WatermelonSalad(people) {
    let result = {
      watermelon: 100 * people,
      cucumber: 15 * people,
      mintLeaves: 2 * people,
      lemonJuice: 3 * people,
      blackSalt: 0.5 * people,
    };
    return result;
  },

  // Raita & Dahi Items
  BoondiRaita(people) {
    let result = {
      curd: 100 * people,
      boondi: 15 * people,
      water: 10 * people,
      roastedCuminPowder: 0.5 * people,
      blackSalt: 0.5 * people,
      salt: 0.5 * people,
    };
    return result;
  },

  CucumberRaita(people) {
    let result = {
      curd: 100 * people,
      cucumber: 35 * people,
      water: 10 * people,
      roastedCuminPowder: 0.5 * people,
      cuminPowder: 0.3 * people,
      salt: 1 * people,
    };
    return result;
  },

  PineappleRaita(people) {
    let result = {
      curd: 100 * people,
      pineapple: 35 * people,
      sugar: 2 * people,
      roastedCuminPowder: 0.3 * people,
      blackSalt: 0.5 * people,
      salt: 0.3 * people,
    };
    return result;
  },

  PlainRaita(people) {
    let result = {
      curd: 110 * people,
      water: 10 * people,
      roastedCuminPowder: 0.5 * people,
      salt: 1 * people,
      corianderLeaves: 1 * people,
    };
    return result;
  },

  Dahi(people) {
    let result = {
      curd: 120 * people,
    };
    return result;
  },

  YogurtRaita(people) {
    let result = {
      curd: 100 * people,
      cucumber: 20 * people,
      carrot: 10 * people,
      roastedCuminPowder: 0.5 * people,
      salt: 1 * people,
      corianderLeaves: 1 * people,
    };
    return result;
  },

  // Chutney, Achar & Papad
  CoconutChutney(people) {
    let result = {
      coconut: 25 * people,
      roastedChanaDal: 5 * people,
      greenChilli: 1 * people,
      ginger: 1 * people,
      water: 20 * people,
      lemonJuice: 2 * people,
      mustardSeeds: 0.3 * people,
      curryLeaves: 0.2 * people,
      cookingOil: 2 * people,
      salt: 1 * people,
    };
    return result;
  },

  GreenChutney(people) {
    let result = {
      corianderLeaves: 15 * people,
      mintLeaves: 8 * people,
      greenChilli: 1 * people,
      lemonJuice: 3 * people,
      water: 8 * people,
      roastedChanaDal: 3 * people,
      salt: 1 * people,
    };
    return result;
  },

  TamarindChutney(people) {
    let result = {
      tamarind: 8 * people,
      jaggery: 12 * people,
      water: 20 * people,
      roastedCuminPowder: 0.3 * people,
      dryGingerPowder: 0.2 * people,
      blackSalt: 0.5 * people,
    };
    return result;
  },

  TomatoChutney(people) {
    let result = {
      tomato: 45 * people,
      onion: 8 * people,
      garlic: 1 * people,
      cookingOil: 3 * people,
      mustardSeeds: 0.3 * people,
      redChilli: 0.3 * people,
      salt: 1 * people,
    };
    return result;
  },

  MangoPickle(people) {
    let result = {
      rawMango: 10 * people,
      mustardOil: 3 * people,
      mustardSeeds: 0.5 * people,
      fenugreekSeeds: 0.3 * people,
      redChilliPowder: 0.5 * people,
      turmericPowder: 0.3 * people,
      salt: 2 * people,
    };
    return result;
  },

  MixedPickle(people) {
    let result = {
      mixedVegetables: 10 * people,
      mustardOil: 3 * people,
      mustardSeeds: 0.3 * people,
      fenugreekSeeds: 0.2 * people,
      redChilliPowder: 0.3 * people,
      turmericPowder: 0.2 * people,
      salt: 2 * people,
    };
    return result;
  },

  Papad(people) {
    let result = {
      papad: 12 * people,
      cookingOil: 1 * people,
    };
    return result;
  },

  MasalaPapad(people) {
    let result = {
      papad: 12 * people,
      onion: 8 * people,
      tomato: 8 * people,
      corianderLeaves: 1 * people,
      lemonJuice: 2 * people,
      chaatMasala: 0.5 * people,
    };
    return result;
  },

  UdadPapad(people) {
    let result = {
      uradPapad: 12 * people,
      cookingOil: 1 * people,
    };
    return result;
  },

  // Sabji
  AlooDum(people) {
    let result = {
      potato: 150 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
    };
    return result;
  },

  AlooGobi(people) {
    let result = {
      potato: 65 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
      cauliflower: 70 * people,
    };
    return result;
  },

  AlooJeera(people) {
    let result = {
      potato: 150 * people,
      onion: 15 * people,
      tomato: 25 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 8 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 15 * people,
      hing: 0.2 * people,
    };
    return result;
  },

  AlooMatar(people) {
    let result = {
      potato: 75 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
      peas: 40 * people,
    };
    return result;
  },

  Avial(people) {
    let result = {
      mixedVegetables: 130 * people,
      curd: 25 * people,
      coconut: 12 * people,
      coconutOil: 4 * people,
      curryLeaves: 0.5 * people,
      greenChilli: 1 * people,
      mustardSeeds: 0.3 * people,
      turmericPowder: 0.3 * people,
      salt: 2 * people,
      water: 20 * people,
    };
    return result;
  },

  BainganBharta(people) {
    let result = {
      brinjal: 140 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
    };
    return result;
  },

  BhindiMasala(people) {
    let result = {
      okra: 140 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
    };
    return result;
  },

  ChilliPaneer(people) {
    let result = {
      paneer: 70 * people,
      capsicum: 25 * people,
      onion: 20 * people,
      cornflour: 8 * people,
      soySauce: 5 * people,
      tomatoKetchup: 8 * people,
      chilliSauce: 4 * people,
      vinegar: 2 * people,
      cookingOil: 10 * people,
      garlic: 2 * people,
      ginger: 1 * people,
      salt: 1 * people,
    };
    return result;
  },

  GatteKiSabzi(people) {
    let result = {
      besanGatta: 90 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
    };
    return result;
  },

  GobhiMasala(people) {
    let result = {
      cauliflower: 140 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
    };
    return result;
  },

  GobiManchurian(people) {
    let result = {
      cauliflower: 100 * people,
      maida: 12 * people,
      cornflour: 15 * people,
      capsicum: 10 * people,
      onion: 10 * people,
      soySauce: 4 * people,
      tomatoKetchup: 6 * people,
      chilliSauce: 3 * people,
      vinegar: 2 * people,
      cookingOil: 15 * people,
      garlic: 2 * people,
      salt: 2 * people,
    };
    return result;
  },
  HingAloo(people) {
    let result = {
      potato: 150 * people,
      onion: 15 * people,
      tomato: 25 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 8 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 15 * people,
      hing: 0.2 * people,
    };
    return result;
  },

  KadaiPaneer(people) {
    let result = {
      paneer: 65 * people,
      capsicum: 25 * people,
      onion: 25 * people,
      tomato: 40 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      corianderSeeds: 1 * people,
      kadaiMasala: 1.5 * people,
      redChilliPowder: 0.5 * people,
      freshCream: 5 * people,
      salt: 2 * people,
      water: 25 * people,
    };
    return result;
  },

  KajuCurry(people) {
    let result = {
      cashews: 35 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
      freshCream: 8 * people,
      milk: 15 * people,
    };
    return result;
  },

  KarelaMasala(people) {
    let result = {
      bitterGourd: 130 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
    };
    return result;
  },

  LaukiKofta(people) {
    let result = {
      bottleGourd: 80 * people,
      besan: 15 * people,
      potato: 15 * people,
      onion: 25 * people,
      tomato: 35 * people,
      gingerGarlicPaste: 3 * people,
      cookingOil: 12 * people,
      freshCream: 5 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.3 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1 * people,
      salt: 2 * people,
      water: 35 * people,
    };
    return result;
  },

  MalaiKofta(people) {
    let result = {
      potato: 30 * people,
      paneer: 45 * people,
      cornflour: 8 * people,
      onion: 20 * people,
      tomato: 30 * people,
      cashews: 5 * people,
      freshCream: 12 * people,
      milk: 15 * people,
      ghee: 5 * people,
      gingerGarlicPaste: 2 * people,
      salt: 2 * people,
      sugar: 2 * people,
      water: 25 * people,
    };
    return result;
  },

  MatarPaneer(people) {
    let result = {
      paneer: 60 * people,
      peas: 40 * people,
      onion: 25 * people,
      tomato: 40 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      freshCream: 5 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.3 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 30 * people,
    };
    return result;
  },

  MethiMalaiMutter(people) {
    let result = {
      peas: 55 * people,
      fenugreekLeaves: 25 * people,
      onion: 20 * people,
      freshCream: 18 * people,
      milk: 20 * people,
      cashews: 5 * people,
      ginger: 2 * people,
      garlic: 1 * people,
      ghee: 5 * people,
      cuminSeeds: 0.3 * people,
      salt: 2 * people,
      sugar: 1 * people,
    };
    return result;
  },

  MixVeg(people) {
    let result = {
      mixedVegetables: 145 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
      peas: 15 * people,
    };
    return result;
  },

  MushroomMasala(people) {
    let result = {
      mushroom: 130 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
      freshCream: 5 * people,
    };
    return result;
  },

  NavratanKorma(people) {
    let result = {
      mixedVegetables: 80 * people,
      paneer: 20 * people,
      pineapple: 10 * people,
      cashews: 8 * people,
      raisins: 3 * people,
      onion: 20 * people,
      curd: 12 * people,
      freshCream: 10 * people,
      milk: 15 * people,
      ghee: 6 * people,
      gingerGarlicPaste: 2 * people,
      salt: 2 * people,
      sugar: 2 * people,
      water: 25 * people,
    };
    return result;
  },

  PalakPaneer(people) {
    let result = {
      spinach: 90 * people,
      paneer: 55 * people,
      onion: 18 * people,
      tomato: 20 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 6 * people,
      freshCream: 5 * people,
      cuminSeeds: 0.4 * people,
      garamMasala: 0.3 * people,
      salt: 2 * people,
      water: 15 * people,
    };
    return result;
  },

  PaneerBhurji(people) {
    let result = {
      paneer: 75 * people,
      onion: 25 * people,
      tomato: 25 * people,
      capsicum: 10 * people,
      ginger: 2 * people,
      greenChilli: 1 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.4 * people,
      turmericPowder: 0.3 * people,
      redChilliPowder: 0.4 * people,
      corianderLeaves: 2 * people,
      salt: 2 * people,
    };
    return result;
  },

  PaneerButterMasala(people) {
    let result = {
      paneer: 65 * people,
      onion: 20 * people,
      tomato: 45 * people,
      cashews: 5 * people,
      butter: 8 * people,
      cookingOil: 4 * people,
      freshCream: 8 * people,
      gingerGarlicPaste: 3 * people,
      kashmiriChilliPowder: 0.5 * people,
      garamMasala: 0.4 * people,
      sugar: 2 * people,
      salt: 2 * people,
      water: 25 * people,
    };
    return result;
  },

  PaneerDoPyaza(people) {
    let result = {
      paneer: 65 * people,
      onion: 45 * people,
      tomato: 25 * people,
      capsicum: 8 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.4 * people,
      corianderPowder: 1.2 * people,
      redChilliPowder: 0.4 * people,
      garamMasala: 0.3 * people,
      salt: 2 * people,
      water: 20 * people,
    };
    return result;
  },

  PaneerLababdar(people) {
    let result = {
      paneer: 65 * people,
      onion: 20 * people,
      tomato: 40 * people,
      cashews: 5 * people,
      butter: 5 * people,
      cookingOil: 4 * people,
      freshCream: 8 * people,
      gingerGarlicPaste: 3 * people,
      kashmiriChilliPowder: 0.5 * people,
      garamMasala: 0.3 * people,
      salt: 2 * people,
      water: 25 * people,
    };
    return result;
  },

  ShahiPaneer(people) {
    let result = {
      paneer: 65 * people,
      onion: 20 * people,
      tomato: 20 * people,
      cashews: 10 * people,
      melonSeeds: 3 * people,
      freshCream: 10 * people,
      milk: 20 * people,
      ghee: 5 * people,
      ginger: 2 * people,
      cardamom: 0.2 * people,
      sugar: 2 * people,
      salt: 2 * people,
      water: 15 * people,
    };
    return result;
  },

  TindaMasala(people) {
    let result = {
      tinda: 140 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
    };
    return result;
  },

  TuraiSabzi(people) {
    let result = {
      ridgeGourd: 140 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
    };
    return result;
  },

  Undhiyu(people) {
    let result = {
      mixedVegetables: 120 * people,
      purpleYam: 20 * people,
      surtiPapdi: 20 * people,
      methiMuthiya: 25 * people,
      coconut: 8 * people,
      peanuts: 5 * people,
      sesameSeeds: 2 * people,
      corianderLeaves: 3 * people,
      cookingOil: 8 * people,
      corianderPowder: 1 * people,
      garamMasala: 0.5 * people,
      salt: 2 * people,
      water: 20 * people,
    };
    return result;
  },

  YamFry(people) {
    let result = {
      yam: 140 * people,
      onion: 15 * people,
      tomato: 25 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 8 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 15 * people,
      hing: 0.2 * people,
    };
    return result;
  },

  ZucchiniStirFry(people) {
    let result = {
      zucchini: 140 * people,
      onion: 15 * people,
      tomato: 25 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 8 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 15 * people,
      hing: 0.2 * people,
    };
    return result;
  },

  BainganMasala(people) {
    let result = {
      brinjal: 140 * people,
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1.5 * people,
      garamMasala: 0.4 * people,
      salt: 2.5 * people,
      water: 35 * people,
    };
    return result;
  }, // Dal, Chole & Kadhi
  ArharDal(people) {
    let result = {
      arharDal: 45 * people,
      onion: 15 * people,
      tomato: 20 * people,
      ginger: 1 * people,
      garlic: 2 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 160 * people,
    };
    return result;
  },

  ChanaDal(people) {
    let result = {
      chanaDal: 45 * people,
      onion: 15 * people,
      tomato: 20 * people,
      ginger: 1 * people,
      garlic: 2 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 160 * people,
    };
    return result;
  },

  ChanaMasala(people) {
    let result = {
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      chickpeas: 55 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      choleMasala: 1.5 * people,
      redChilliPowder: 0.5 * people,
      turmericPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 100 * people,
    };
    return result;
  },

  Chole(people) {
    let result = {
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      chickpeas: 55 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      choleMasala: 1.5 * people,
      redChilliPowder: 0.5 * people,
      turmericPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 100 * people,
    };
    return result;
  },

  AmritsariChole(people) {
    let result = {
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      chickpeas: 55 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      teaBag: 0.1 * people,
      choleMasala: 1.5 * people,
      redChilliPowder: 0.5 * people,
      turmericPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 100 * people,
    };
    return result;
  },

  DalFry(people) {
    let result = {
      toorDal: 45 * people,
      onion: 15 * people,
      tomato: 20 * people,
      ginger: 1 * people,
      garlic: 2 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 160 * people,
    };
    return result;
  },

  DalMakhani(people) {
    let result = {
      wholeBlackUradDal: 40 * people,
      rajma: 10 * people,
      onion: 20 * people,
      tomato: 30 * people,
      ginger: 2 * people,
      garlic: 3 * people,
      butter: 8 * people,
      freshCream: 8 * people,
      ghee: 3 * people,
      cuminSeeds: 0.4 * people,
      redChilliPowder: 0.4 * people,
      garamMasala: 0.4 * people,
      kasuriMethi: 0.3 * people,
      salt: 2.5 * people,
      water: 170 * people,
    };
    return result;
  },

  DalTadka(people) {
    let result = {
      toorDal: 42 * people,
      onion: 15 * people,
      tomato: 20 * people,
      ginger: 1 * people,
      garlic: 2 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 160 * people,
    };
    return result;
  },

  DhabaDal(people) {
    let result = {
      mixedDal: 45 * people,
      onion: 15 * people,
      tomato: 20 * people,
      ginger: 1 * people,
      garlic: 2 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 160 * people,
    };
    return result;
  },

  GujaratiKadhi(people) {
    let result = {
      curd: 55 * people,
      besan: 8 * people,
      water: 130 * people,
      ghee: 4 * people,
      sugar: 4 * people,
      ginger: 1 * people,
      greenChilli: 0.5 * people,
      curryLeaves: 0.3 * people,
      mustardSeeds: 0.3 * people,
      cuminSeeds: 0.3 * people,
      salt: 2 * people,
    };
    return result;
  },

  KadhiPakora(people) {
    let result = {
      curd: 65 * people,
      besan: 18 * people,
      onion: 10 * people,
      water: 130 * people,
      cookingOil: 8 * people,
      ghee: 2 * people,
      ginger: 1 * people,
      greenChilli: 0.5 * people,
      turmericPowder: 0.3 * people,
      mustardSeeds: 0.3 * people,
      cuminSeeds: 0.3 * people,
      salt: 2 * people,
    };
    return result;
  },

  LobhiaMasala(people) {
    let result = {
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      lobhia: 50 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      choleMasala: 1.5 * people,
      redChilliPowder: 0.5 * people,
      turmericPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 100 * people,
    };
    return result;
  },

  PanchmelDal(people) {
    let result = {
      mixedDal: 45 * people,
      onion: 15 * people,
      tomato: 20 * people,
      ginger: 1 * people,
      garlic: 2 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 160 * people,
    };
    return result;
  },

  PindiChole(people) {
    let result = {
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      chickpeas: 55 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      teaBag: 0.1 * people,
      choleMasala: 1.5 * people,
      redChilliPowder: 0.5 * people,
      turmericPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 100 * people,
    };
    return result;
  },

  Rajma(people) {
    let result = {
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      rajma: 50 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      choleMasala: 1.5 * people,
      redChilliPowder: 0.5 * people,
      turmericPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 100 * people,
    };
    return result;
  },

  RajmaMasala(people) {
    let result = {
      onion: 25 * people,
      tomato: 35 * people,
      ginger: 2 * people,
      garlic: 2 * people,
      rajma: 50 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      choleMasala: 1.5 * people,
      redChilliPowder: 0.5 * people,
      turmericPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 100 * people,
    };
    return result;
  },

  RajasthaniKadhi(people) {
    let result = {
      curd: 60 * people,
      besan: 10 * people,
      water: 135 * people,
      ghee: 4 * people,
      redChilliPowder: 0.3 * people,
      curryLeaves: 0.2 * people,
      mustardSeeds: 0.3 * people,
      fenugreekSeeds: 0.2 * people,
      salt: 2 * people,
    };
    return result;
  },

  YellowDal(people) {
    let result = {
      moongDal: 42 * people,
      onion: 15 * people,
      tomato: 20 * people,
      ginger: 1 * people,
      garlic: 2 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 160 * people,
    };
    return result;
  },

  UradDal(people) {
    let result = {
      uradDal: 45 * people,
      onion: 15 * people,
      tomato: 20 * people,
      ginger: 1 * people,
      garlic: 2 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 160 * people,
    };
    return result;
  },

  // Rice, Pulao & Biryani
  Biryani(people) {
    let result = {
      basmatiRice: 65 * people,
      mixedVegetables: 35 * people,
      curd: 20 * people,
      onion: 20 * people,
      cookingOil: 7 * people,
      ghee: 4 * people,
      gingerGarlicPaste: 3 * people,
      biryaniMasala: 2 * people,
      mintLeaves: 1 * people,
      corianderLeaves: 2 * people,
      saffron: 0.05 * people,
      water: 100 * people,
      salt: 2 * people,
    };
    return result;
  },

  VegBiryani(people) {
    let result = {
      basmatiRice: 65 * people,
      mixedVegetables: 60 * people,
      curd: 18 * people,
      onion: 18 * people,
      cookingOil: 7 * people,
      ghee: 4 * people,
      gingerGarlicPaste: 3 * people,
      biryaniMasala: 2 * people,
      mintLeaves: 1 * people,
      corianderLeaves: 2 * people,
      water: 100 * people,
      salt: 2 * people,
    };
    return result;
  },

  NonVegBiryani(people) {
    let result = {
      basmatiRice: 65 * people,
      chicken: 65 * people,
      curd: 18 * people,
      onion: 20 * people,
      cookingOil: 7 * people,
      ghee: 4 * people,
      gingerGarlicPaste: 4 * people,
      biryaniMasala: 2 * people,
      mintLeaves: 1 * people,
      corianderLeaves: 2 * people,
      water: 95 * people,
      salt: 2 * people,
    };
    return result;
  },

  EggFriedRice(people) {
    let result = {
      rice: 60 * people,
      egg: 25 * people,
      carrot: 10 * people,
      capsicum: 8 * people,
      springOnion: 8 * people,
      soySauce: 4 * people,
      vinegar: 1 * people,
      cookingOil: 6 * people,
      garlic: 1 * people,
      salt: 1 * people,
    };
    return result;
  },

  FriedRice(people) {
    let result = {
      rice: 60 * people,
      carrot: 12 * people,
      cabbage: 12 * people,
      capsicum: 10 * people,
      springOnion: 8 * people,
      soySauce: 4 * people,
      vinegar: 1 * people,
      cookingOil: 6 * people,
      garlic: 1 * people,
      salt: 1 * people,
    };
    return result;
  },

  GheeRice(people) {
    let result = {
      basmatiRice: 60 * people,
      ghee: 8 * people,
      cashews: 4 * people,
      onion: 5 * people,
      bayLeaf: 0.1 * people,
      cinnamon: 0.1 * people,
      water: 120 * people,
      salt: 2 * people,
    };
    return result;
  },

  JeeraRice(people) {
    let result = {
      basmatiRice: 60 * people,
      ghee: 5 * people,
      cuminSeeds: 1 * people,
      bayLeaf: 0.1 * people,
      water: 120 * people,
      salt: 2 * people,
    };
    return result;
  },

  LemonRice(people) {
    let result = {
      rice: 60 * people,
      peanuts: 5 * people,
      lemonJuice: 5 * people,
      cookingOil: 5 * people,
      mustardSeeds: 0.4 * people,
      uradDal: 2 * people,
      chanaDal: 2 * people,
      curryLeaves: 0.3 * people,
      turmericPowder: 0.3 * people,
      salt: 2 * people,
    };
    return result;
  },

  MutterPulao(people) {
    let result = {
      basmatiRice: 60 * people,
      peas: 25 * people,
      onion: 8 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      wholeGaramMasala: 0.5 * people,
      water: 120 * people,
      salt: 2 * people,
    };
    return result;
  },

  PeasPulao(people) {
    let result = {
      basmatiRice: 60 * people,
      peas: 30 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      bayLeaf: 0.1 * people,
      water: 120 * people,
      salt: 2 * people,
    };
    return result;
  },

  PlainRice(people) {
    let result = {
      rice: 60 * people,
      water: 150 * people,
      salt: 1 * people,
    };
    return result;
  },

  Pulao(people) {
    let result = {
      basmatiRice: 60 * people,
      mixedVegetables: 30 * people,
      onion: 8 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      wholeGaramMasala: 0.5 * people,
      water: 120 * people,
      salt: 2 * people,
    };
    return result;
  },

  QuinoaPulao(people) {
    let result = {
      quinoa: 55 * people,
      mixedVegetables: 30 * people,
      onion: 8 * people,
      cookingOil: 5 * people,
      cuminSeeds: 0.5 * people,
      water: 130 * people,
      salt: 2 * people,
    };
    return result;
  },

  SchezwanFriedRice(people) {
    let result = {
      rice: 60 * people,
      carrot: 10 * people,
      capsicum: 10 * people,
      cabbage: 10 * people,
      springOnion: 8 * people,
      schezwanSauce: 8 * people,
      soySauce: 3 * people,
      vinegar: 1 * people,
      cookingOil: 6 * people,
      garlic: 1 * people,
      salt: 1 * people,
    };
    return result;
  },

  TawaPulao(people) {
    let result = {
      rice: 60 * people,
      potato: 15 * people,
      peas: 12 * people,
      capsicum: 10 * people,
      onion: 12 * people,
      tomato: 12 * people,
      butter: 5 * people,
      pavBhajiMasala: 1.5 * people,
      cookingOil: 3 * people,
      salt: 2 * people,
    };
    return result;
  },

  YellowRice(people) {
    let result = {
      rice: 60 * people,
      ghee: 4 * people,
      turmericPowder: 0.5 * people,
      cuminSeeds: 0.3 * people,
      water: 145 * people,
      salt: 2 * people,
    };
    return result;
  },

  ZafraniPulao(people) {
    let result = {
      basmatiRice: 60 * people,
      milk: 15 * people,
      sugar: 4 * people,
      ghee: 7 * people,
      saffron: 0.05 * people,
      almonds: 3 * people,
      raisins: 3 * people,
      cardamom: 0.2 * people,
      water: 110 * people,
      salt: 1 * people,
    };
    return result;
  },

  YakhniPulao(people) {
    let result = {
      basmatiRice: 60 * people,
      chicken: 35 * people,
      curd: 15 * people,
      onion: 10 * people,
      ghee: 6 * people,
      gingerGarlicPaste: 2 * people,
      wholeGaramMasala: 1 * people,
      water: 115 * people,
      salt: 2 * people,
    };
    return result;
  }, // Roti, Naan & Indian Breads
  BajraRoti(people) {
    let result = {
      bajraFlour: 55 * people,
      water: 30 * people,
      ghee: 4 * people,
      salt: 1 * people,
    };
    return result;
  },

  Bhatura(people) {
    let result = {
      maida: 55 * people,
      curd: 12 * people,
      semolina: 5 * people,
      sugar: 2 * people,
      cookingOil: 15 * people,
      salt: 1 * people,
    };
    return result;
  },

  ButterNaan(people) {
    let result = {
      maida: 55 * people,
      curd: 8 * people,
      milk: 10 * people,
      water: 15 * people,
      butter: 7 * people,
      sugar: 1 * people,
      yeast: 0.5 * people,
      salt: 1 * people,
    };
    return result;
  },

  GarlicNaan(people) {
    let result = {
      maida: 55 * people,
      curd: 8 * people,
      milk: 8 * people,
      water: 15 * people,
      garlic: 3 * people,
      butter: 6 * people,
      corianderLeaves: 1 * people,
      yeast: 0.5 * people,
      salt: 1 * people,
    };
    return result;
  },

  JowarRoti(people) {
    let result = {
      jowarFlour: 55 * people,
      water: 32 * people,
      salt: 1 * people,
      ghee: 3 * people,
    };
    return result;
  },

  LachhaParatha(people) {
    let result = {
      wheatFlour: 55 * people,
      water: 25 * people,
      ghee: 8 * people,
      salt: 1 * people,
    };
    return result;
  },

  Naan(people) {
    let result = {
      maida: 55 * people,
      curd: 8 * people,
      milk: 8 * people,
      water: 15 * people,
      ghee: 4 * people,
      yeast: 0.5 * people,
      salt: 1 * people,
    };
    return result;
  },

  Paratha(people) {
    let result = {
      wheatFlour: 55 * people,
      water: 25 * people,
      cookingOil: 7 * people,
      salt: 1 * people,
    };
    return result;
  },

  Puri(people) {
    let result = {
      wheatFlour: 40 * people,
      water: 18 * people,
      cookingOil: 15 * people,
      salt: 1 * people,
    };
    return result;
  },

  RoomaliRoti(people) {
    let result = {
      maida: 30 * people,
      wheatFlour: 20 * people,
      water: 25 * people,
      milk: 5 * people,
      salt: 1 * people,
      cookingOil: 2 * people,
    };
    return result;
  },

  Roti(people) {
    let result = {
      wheatFlour: 40 * people,
      water: 23 * people,
      ghee: 2 * people,
      salt: 0.5 * people,
    };
    return result;
  },

  StuffedParatha(people) {
    let result = {
      wheatFlour: 45 * people,
      potato: 30 * people,
      onion: 5 * people,
      greenChilli: 0.5 * people,
      corianderLeaves: 1 * people,
      ghee: 8 * people,
      salt: 1 * people,
    };
    return result;
  },

  TandooriNaan(people) {
    let result = {
      maida: 55 * people,
      curd: 8 * people,
      milk: 8 * people,
      water: 15 * people,
      butter: 5 * people,
      yeast: 0.5 * people,
      salt: 1 * people,
    };
    return result;
  },

  TandooriRoti(people) {
    let result = {
      wheatFlour: 50 * people,
      water: 25 * people,
      salt: 1 * people,
      ghee: 2 * people,
    };
    return result;
  },

  Kulcha(people) {
    let result = {
      maida: 50 * people,
      curd: 10 * people,
      milk: 8 * people,
      water: 12 * people,
      butter: 4 * people,
      bakingPowder: 0.5 * people,
      salt: 1 * people,
    };
    return result;
  },

  Thepla(people) {
    let result = {
      wheatFlour: 45 * people,
      besan: 8 * people,
      fenugreekLeaves: 8 * people,
      curd: 8 * people,
      cookingOil: 5 * people,
      turmericPowder: 0.3 * people,
      redChilliPowder: 0.3 * people,
      salt: 1 * people,
    };
    return result;
  },

  Litti(people) {
    let result = {
      wheatFlour: 45 * people,
      sattu: 25 * people,
      mustardOil: 3 * people,
      pickleMasala: 1 * people,
      ajwain: 0.2 * people,
      ghee: 5 * people,
      salt: 1 * people,
      water: 20 * people,
    };
    return result;
  },

  // South Indian Food
  Dosa(people) {
    let result = {
      dosaBatter: 110 * people,
      cookingOil: 5 * people,
      salt: 1 * people,
    };
    return result;
  },

  Idli(people) {
    let result = {
      idliBatter: 100 * people,
      cookingOil: 1 * people,
      salt: 1 * people,
    };
    return result;
  },

  IdliSambhar(people) {
    let result = {
      idliBatter: 90 * people,
      toorDal: 15 * people,
      mixedVegetables: 25 * people,
      tamarind: 2 * people,
      sambharPowder: 1 * people,
      cookingOil: 2 * people,
      mustardSeeds: 0.3 * people,
      curryLeaves: 0.2 * people,
      water: 100 * people,
      salt: 2 * people,
    };
    return result;
  },

  MasalaDosa(people) {
    let result = {
      dosaBatter: 100 * people,
      potato: 45 * people,
      onion: 8 * people,
      mustardSeeds: 0.3 * people,
      turmericPowder: 0.3 * people,
      cookingOil: 6 * people,
      salt: 2 * people,
    };
    return result;
  },

  MysoreDosa(people) {
    let result = {
      dosaBatter: 110 * people,
      potato: 30 * people,
      redChutney: 8 * people,
      onion: 8 * people,
      cookingOil: 6 * people,
      salt: 2 * people,
    };
    return result;
  },

  Pesarattu(people) {
    let result = {
      wholeMoong: 65 * people,
      ginger: 1 * people,
      greenChilli: 1 * people,
      onion: 8 * people,
      cookingOil: 5 * people,
      cuminSeeds: 0.3 * people,
      salt: 2 * people,
      water: 15 * people,
    };
    return result;
  },

  Rasam(people) {
    let result = {
      tomato: 25 * people,
      tamarindWater: 20 * people,
      water: 150 * people,
      rasamPowder: 1 * people,
      toorDal: 5 * people,
      garlic: 1 * people,
      mustardSeeds: 0.2 * people,
      curryLeaves: 0.2 * people,
      ghee: 2 * people,
      salt: 2 * people,
    };
    return result;
  },

  RavaDosa(people) {
    let result = {
      semolina: 35 * people,
      riceFlour: 25 * people,
      maida: 10 * people,
      curd: 8 * people,
      water: 65 * people,
      cuminSeeds: 0.3 * people,
      greenChilli: 0.5 * people,
      cookingOil: 5 * people,
      salt: 2 * people,
    };
    return result;
  },

  Sambhar(people) {
    let result = {
      toorDal: 25 * people,
      mixedVegetables: 35 * people,
      tamarind: 3 * people,
      sambharPowder: 1.5 * people,
      water: 120 * people,
      cookingOil: 3 * people,
      mustardSeeds: 0.3 * people,
      curryLeaves: 0.2 * people,
      turmericPowder: 0.3 * people,
      salt: 2 * people,
    };
    return result;
  },

  Uttapam(people) {
    let result = {
      dosaBatter: 110 * people,
      onion: 10 * people,
      tomato: 10 * people,
      capsicum: 8 * people,
      carrot: 5 * people,
      cookingOil: 6 * people,
      salt: 1 * people,
    };
    return result;
  },

  // Chinese & Continental
  HakkaNoodles(people) {
    let result = {
      noodles: 65 * people,
      cabbage: 15 * people,
      carrot: 12 * people,
      capsicum: 10 * people,
      springOnion: 8 * people,
      soySauce: 4 * people,
      vinegar: 2 * people,
      cookingOil: 6 * people,
      garlic: 1 * people,
      salt: 1 * people,
    };
    return result;
  },

  Noodles(people) {
    let result = {
      noodles: 65 * people,
      mixedVegetables: 35 * people,
      soySauce: 3 * people,
      cookingOil: 6 * people,
      garlic: 1 * people,
      salt: 1 * people,
      blackPepper: 0.2 * people,
    };
    return result;
  },

  VegManchurian(people) {
    let result = {
      cabbage: 35 * people,
      carrot: 20 * people,
      capsicum: 8 * people,
      maida: 8 * people,
      cornflour: 12 * people,
      onion: 10 * people,
      soySauce: 4 * people,
      tomatoKetchup: 6 * people,
      chilliSauce: 3 * people,
      vinegar: 2 * people,
      cookingOil: 12 * people,
      garlic: 2 * people,
      salt: 2 * people,
    };
    return result;
  },

  GobhiManchurian(people) {
    let result = {
      cauliflower: 100 * people,
      maida: 12 * people,
      cornflour: 15 * people,
      capsicum: 10 * people,
      onion: 10 * people,
      soySauce: 4 * people,
      tomatoKetchup: 6 * people,
      chilliSauce: 3 * people,
      vinegar: 2 * people,
      cookingOil: 15 * people,
      garlic: 2 * people,
      salt: 2 * people,
    };
    return result;
  },

  HoneyChilliPotato(people) {
    let result = {
      potato: 100 * people,
      cornflour: 15 * people,
      honey: 8 * people,
      soySauce: 4 * people,
      chilliSauce: 4 * people,
      sesameSeeds: 1 * people,
      garlic: 2 * people,
      springOnion: 3 * people,
      cookingOil: 15 * people,
      salt: 1 * people,
    };
    return result;
  },

  WhiteSaucePasta(people) {
    let result = {
      pasta: 65 * people,
      milk: 70 * people,
      butter: 7 * people,
      maida: 6 * people,
      cheese: 15 * people,
      capsicum: 10 * people,
      corn: 10 * people,
      garlic: 1 * people,
      blackPepper: 0.2 * people,
      salt: 2 * people,
    };
    return result;
  },

  Waffles(people) {
    let result = {
      maida: 45 * people,
      milk: 35 * people,
      butter: 8 * people,
      sugar: 8 * people,
      bakingPowder: 1 * people,
      vanillaEssence: 0.2 * people,
      chocolateSyrup: 8 * people,
    };
    return result;
  },

  // Non-Veg Main Course
  ButterChicken(people) {
    let result = {
      chicken: 120 * people,
      tomato: 45 * people,
      onion: 15 * people,
      curd: 15 * people,
      butter: 10 * people,
      freshCream: 10 * people,
      gingerGarlicPaste: 4 * people,
      cookingOil: 3 * people,
      kasuriMethi: 0.3 * people,
      redChilliPowder: 0.5 * people,
      garamMasala: 0.5 * people,
      sugar: 2 * people,
      salt: 2 * people,
      water: 20 * people,
    };
    return result;
  },

  EggCurry(people) {
    let result = {
      egg: 60 * people,
      onion: 25 * people,
      tomato: 35 * people,
      gingerGarlicPaste: 3 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.3 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1 * people,
      salt: 2 * people,
      water: 35 * people,
    };
    return result;
  },

  MuttonCurry(people) {
    let result = {
      mutton: 120 * people,
      onion: 30 * people,
      tomato: 30 * people,
      curd: 15 * people,
      gingerGarlicPaste: 5 * people,
      cookingOil: 8 * people,
      wholeGaramMasala: 1 * people,
      corianderPowder: 1 * people,
      redChilliPowder: 0.5 * people,
      turmericPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 55 * people,
    };
    return result;
  },

  Qeema(people) {
    let result = {
      mincedMutton: 110 * people,
      onion: 25 * people,
      tomato: 25 * people,
      peas: 12 * people,
      gingerGarlicPaste: 4 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.4 * people,
      corianderPowder: 1 * people,
      redChilliPowder: 0.5 * people,
      garamMasala: 0.4 * people,
      salt: 2 * people,
      water: 25 * people,
    };
    return result;
  },

  ChickenCurry(people) {
    let result = {
      chicken: 120 * people,
      onion: 25 * people,
      tomato: 30 * people,
      curd: 10 * people,
      gingerGarlicPaste: 4 * people,
      cookingOil: 7 * people,
      cuminSeeds: 0.4 * people,
      turmericPowder: 0.3 * people,
      redChilliPowder: 0.5 * people,
      corianderPowder: 1 * people,
      garamMasala: 0.4 * people,
      salt: 2 * people,
      water: 45 * people,
    };
    return result;
  },

  ChickenKorma(people) {
    let result = {
      chicken: 120 * people,
      onion: 20 * people,
      curd: 20 * people,
      cashews: 6 * people,
      melonSeeds: 2 * people,
      freshCream: 5 * people,
      ghee: 6 * people,
      gingerGarlicPaste: 4 * people,
      wholeGaramMasala: 0.8 * people,
      salt: 2 * people,
      water: 35 * people,
    };
    return result;
  },

  Xacuti(people) {
    let result = {
      chicken: 120 * people,
      onion: 20 * people,
      coconut: 12 * people,
      poppySeeds: 2 * people,
      corianderSeeds: 1 * people,
      dryRedChilli: 0.5 * people,
      gingerGarlicPaste: 4 * people,
      cookingOil: 7 * people,
      tamarind: 2 * people,
      turmericPowder: 0.3 * people,
      salt: 2 * people,
      water: 40 * people,
    };
    return result;
  }, // Sweets & Mithai
  AngooriRabdi(people) {
    let result = {
      milk: 110 * people,
      sugar: 18 * people,
      paneer: 25 * people,
      saffron: 0.03 * people,
      cardamomPowder: 0.2 * people,
      almonds: 3 * people,
      pistachios: 2 * people,
    };
    return result;
  },

  AttaHalwa(people) {
    let result = {
      wheatFlour: 35 * people,
      ghee: 15 * people,
      sugar: 25 * people,
      water: 65 * people,
      almonds: 3 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  Basundi(people) {
    let result = {
      milk: 150 * people,
      sugar: 22 * people,
      almonds: 3 * people,
      pistachios: 2 * people,
      cardamomPowder: 0.2 * people,
      saffron: 0.03 * people,
    };
    return result;
  },

  ElaichiKheer(people) {
    let result = {
      milk: 140 * people,
      rice: 15 * people,
      sugar: 18 * people,
      cardamomPowder: 0.3 * people,
      almonds: 3 * people,
      raisins: 2 * people,
    };
    return result;
  },

  GajarHalwa(people) {
    let result = {
      carrot: 85 * people,
      milk: 35 * people,
      khoya: 15 * people,
      sugar: 18 * people,
      ghee: 8 * people,
      almonds: 2 * people,
      raisins: 2 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  Gujiya(people) {
    let result = {
      maida: 30 * people,
      khoya: 20 * people,
      sugar: 12 * people,
      coconut: 5 * people,
      semolina: 3 * people,
      ghee: 5 * people,
      cookingOil: 10 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  GulabJamun(people) {
    let result = {
      khoya: 35 * people,
      maida: 8 * people,
      sugar: 25 * people,
      water: 25 * people,
      ghee: 2 * people,
      cookingOil: 8 * people,
      cardamomPowder: 0.2 * people,
      roseWater: 1 * people,
    };
    return result;
  },

  Imarti(people) {
    let result = {
      uradDal: 25 * people,
      sugar: 25 * people,
      water: 25 * people,
      saffron: 0.02 * people,
      cardamomPowder: 0.1 * people,
      cookingOil: 12 * people,
    };
    return result;
  },

  Jalebi(people) {
    let result = {
      maida: 25 * people,
      curd: 8 * people,
      sugar: 25 * people,
      water: 20 * people,
      saffron: 0.02 * people,
      cardamomPowder: 0.1 * people,
      cookingOil: 12 * people,
    };
    return result;
  },

  KajuKatli(people) {
    let result = {
      cashews: 35 * people,
      sugar: 14 * people,
      water: 8 * people,
      ghee: 2 * people,
      cardamomPowder: 0.1 * people,
    };
    return result;
  },

  Kheer(people) {
    let result = {
      milk: 140 * people,
      rice: 15 * people,
      sugar: 18 * people,
      almonds: 3 * people,
      raisins: 2 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  Laddoo(people) {
    let result = {
      besan: 30 * people,
      ghee: 12 * people,
      sugar: 18 * people,
      almonds: 2 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  Lapsi(people) {
    let result = {
      brokenWheat: 35 * people,
      ghee: 10 * people,
      jaggery: 20 * people,
      water: 65 * people,
      almonds: 2 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  MalaiSandwich(people) {
    let result = {
      paneer: 40 * people,
      milk: 45 * people,
      sugar: 18 * people,
      freshCream: 5 * people,
      cardamomPowder: 0.2 * people,
      saffron: 0.02 * people,
    };
    return result;
  },

  Malpua(people) {
    let result = {
      maida: 25 * people,
      semolina: 8 * people,
      milk: 25 * people,
      sugar: 20 * people,
      fennelSeeds: 0.3 * people,
      ghee: 5 * people,
      cookingOil: 8 * people,
      cardamomPowder: 0.1 * people,
    };
    return result;
  },

  MoongDalHalwa(people) {
    let result = {
      moongDal: 30 * people,
      ghee: 15 * people,
      sugar: 22 * people,
      milk: 20 * people,
      water: 25 * people,
      almonds: 2 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  MysorePak(people) {
    let result = {
      besan: 22 * people,
      ghee: 18 * people,
      sugar: 20 * people,
      water: 8 * people,
    };
    return result;
  },

  Peda(people) {
    let result = {
      khoya: 40 * people,
      sugar: 12 * people,
      cardamomPowder: 0.2 * people,
      pistachios: 1 * people,
    };
    return result;
  },

  Pinni(people) {
    let result = {
      wheatFlour: 25 * people,
      ghee: 12 * people,
      jaggery: 15 * people,
      edibleGum: 2 * people,
      almonds: 3 * people,
      gond: 2 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  Rabdi(people) {
    let result = {
      milk: 160 * people,
      sugar: 18 * people,
      almonds: 3 * people,
      pistachios: 2 * people,
      cardamomPowder: 0.2 * people,
      saffron: 0.02 * people,
    };
    return result;
  },

  Rasgulla(people) {
    let result = {
      chenna: 45 * people,
      sugar: 22 * people,
      water: 45 * people,
      semolina: 1 * people,
    };
    return result;
  },

  Rasmalai(people) {
    let result = {
      chenna: 35 * people,
      milk: 80 * people,
      sugar: 18 * people,
      saffron: 0.02 * people,
      cardamomPowder: 0.2 * people,
      almonds: 2 * people,
      pistachios: 2 * people,
    };
    return result;
  },

  Seviyan(people) {
    let result = {
      vermicelli: 25 * people,
      milk: 120 * people,
      sugar: 15 * people,
      ghee: 4 * people,
      almonds: 2 * people,
      raisins: 2 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  ShahiTukda(people) {
    let result = {
      bread: 35 * people,
      milk: 65 * people,
      sugar: 18 * people,
      ghee: 8 * people,
      freshCream: 5 * people,
      almonds: 2 * people,
      saffron: 0.02 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  SheerKhurma(people) {
    let result = {
      milk: 130 * people,
      vermicelli: 18 * people,
      dates: 8 * people,
      sugar: 12 * people,
      ghee: 4 * people,
      almonds: 3 * people,
      pistachios: 2 * people,
      raisins: 2 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  Shrikhand(people) {
    let result = {
      curd: 100 * people,
      sugar: 22 * people,
      saffron: 0.02 * people,
      cardamomPowder: 0.2 * people,
      almonds: 2 * people,
      pistachios: 2 * people,
    };
    return result;
  },

  TilLaddoo(people) {
    let result = {
      sesameSeeds: 25 * people,
      jaggery: 22 * people,
      ghee: 2 * people,
      cardamomPowder: 0.1 * people,
    };
    return result;
  },

  WheatHalwa(people) {
    let result = {
      wheatFlour: 35 * people,
      ghee: 15 * people,
      sugar: 22 * people,
      water: 65 * people,
      cardamomPowder: 0.2 * people,
      almonds: 2 * people,
    };
    return result;
  },

  Zarda(people) {
    let result = {
      basmatiRice: 35 * people,
      sugar: 25 * people,
      ghee: 7 * people,
      milk: 12 * people,
      saffron: 0.02 * people,
      cardamom: 0.2 * people,
      almonds: 2 * people,
      raisins: 2 * people,
    };
    return result;
  },

  ZafraniKheer(people) {
    let result = {
      milk: 140 * people,
      rice: 15 * people,
      sugar: 18 * people,
      saffron: 0.04 * people,
      cardamomPowder: 0.2 * people,
      almonds: 3 * people,
      pistachios: 2 * people,
    };
    return result;
  },

  QubaniKaMeetha(people) {
    let result = {
      driedApricot: 55 * people,
      sugar: 12 * people,
      water: 40 * people,
      lemonJuice: 1 * people,
      freshCream: 10 * people,
      almonds: 2 * people,
    };
    return result;
  },

  DryFruitKheer(people) {
    let result = {
      milk: 140 * people,
      rice: 12 * people,
      sugar: 16 * people,
      almonds: 4 * people,
      cashews: 3 * people,
      pistachios: 2 * people,
      raisins: 2 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  // Ice Cream & Frozen Desserts
  IceCream(people) {
    let result = {
      iceCream: 100 * people,
    };
    return result;
  },

  VanillaIceCream(people) {
    let result = {
      vanillaIceCream: 100 * people,
    };
    return result;
  },

  ChocolateIceCream(people) {
    let result = {
      chocolateIceCream: 100 * people,
    };
    return result;
  },

  KesarPistaKulfi(people) {
    let result = {
      milk: 90 * people,
      khoya: 20 * people,
      sugar: 15 * people,
      pistachios: 3 * people,
      saffron: 0.03 * people,
      cardamomPowder: 0.2 * people,
    };
    return result;
  },

  Kulfi(people) {
    let result = {
      milk: 100 * people,
      khoya: 18 * people,
      sugar: 15 * people,
      cardamomPowder: 0.2 * people,
      almonds: 2 * people,
    };
    return result;
  },

  Falooda(people) {
    let result = {
      milk: 100 * people,
      faloodaSev: 10 * people,
      basilSeeds: 2 * people,
      roseSyrup: 12 * people,
      sugar: 8 * people,
      iceCream: 30 * people,
      vermicelli: 5 * people,
    };
    return result;
  },

  // Bakery & Western Desserts
  EgglessCake(people) {
    let result = {
      maida: 35 * people,
      sugar: 22 * people,
      milk: 20 * people,
      cookingOil: 10 * people,
      curd: 8 * people,
      bakingPowder: 1 * people,
      vanillaEssence: 0.2 * people,
    };
    return result;
  },

  EgglessPastry(people) {
    let result = {
      spongeCake: 45 * people,
      freshCream: 25 * people,
      sugar: 8 * people,
      fruit: 12 * people,
      vanillaEssence: 0.1 * people,
    };
    return result;
  },

  FruitCream(people) {
    let result = {
      freshCream: 45 * people,
      mixedFruit: 55 * people,
      sugar: 8 * people,
      vanillaEssence: 0.1 * people,
    };
    return result;
  },

  FruitCustard(people) {
    let result = {
      milk: 100 * people,
      mixedFruit: 55 * people,
      sugar: 12 * people,
      custardPowder: 5 * people,
    };
    return result;
  },

  WalnutBrownie(people) {
    let result = {
      maida: 20 * people,
      sugar: 18 * people,
      butter: 12 * people,
      chocolate: 15 * people,
      walnuts: 8 * people,
      curd: 8 * people,
      bakingPowder: 0.5 * people,
    };
    return result;
  },

  Cake(people) {
    let result = {
      maida: 35 * people,
      sugar: 22 * people,
      milk: 18 * people,
      butter: 10 * people,
      egg: 10 * people,
      bakingPowder: 1 * people,
      vanillaEssence: 0.2 * people,
    };
    return result;
  },

  Pastry(people) {
    let result = {
      spongeCake: 45 * people,
      freshCream: 22 * people,
      sugar: 8 * people,
      chocolate: 8 * people,
    };
    return result;
  },

  OreoDessert(people) {
    let result = {
      oreoBiscuits: 25 * people,
      milk: 25 * people,
      freshCream: 18 * people,
      chocolate: 8 * people,
      sugar: 5 * people,
    };
    return result;
  },

  // Regional & Special Dishes
  Khichdi(people) {
    let result = {
      rice: 30 * people,
      moongDal: 25 * people,
      ghee: 5 * people,
      cuminSeeds: 0.4 * people,
      turmericPowder: 0.3 * people,
      water: 140 * people,
      salt: 2 * people,
    };
    return result;
  },

  LittiChokha(people) {
    let result = {
      wheatFlour: 40 * people,
      sattu: 22 * people,
      brinjal: 35 * people,
      potato: 25 * people,
      tomato: 15 * people,
      mustardOil: 5 * people,
      garlic: 2 * people,
      greenChilli: 1 * people,
      ghee: 5 * people,
      salt: 2 * people,
      water: 20 * people,
    };
    return result;
  },

  ZunkaBhakri(people) {
    let result = {
      besan: 35 * people,
      onion: 20 * people,
      greenChilli: 1 * people,
      garlic: 2 * people,
      mustardSeeds: 0.4 * people,
      cookingOil: 5 * people,
      jowarFlour: 35 * people,
      water: 30 * people,
      salt: 2 * people,
    };
    return result;
  },

  GujaratiHandvo(people) {
    let result = {
      rice: 22 * people,
      mixedDal: 18 * people,
      bottleGourd: 25 * people,
      curd: 12 * people,
      sesameSeeds: 1 * people,
      mustardSeeds: 0.3 * people,
      cookingOil: 5 * people,
      sugar: 2 * people,
      salt: 2 * people,
    };
    return result;
  },

  RajasthaniDal(people) {
    let result = {
      moongDal: 40 * people,
      onion: 15 * people,
      tomato: 20 * people,
      ginger: 1 * people,
      garlic: 2 * people,
      ghee: 5 * people,
      cuminSeeds: 0.5 * people,
      turmericPowder: 0.4 * people,
      redChilliPowder: 0.3 * people,
      salt: 2.5 * people,
      water: 160 * people,
    };
    return result;
  },

  Usal(people) {
    let result = {
      mixedSprouts: 55 * people,
      onion: 20 * people,
      tomato: 20 * people,
      coconut: 5 * people,
      godaMasala: 1 * people,
      cookingOil: 5 * people,
      mustardSeeds: 0.3 * people,
      curryLeaves: 0.2 * people,
      water: 55 * people,
      salt: 2 * people,
    };
    return result;
  },
};

// Example: dishIngredients.MatarPaneer(120) returns ingredient quantities for 120 expected consumers.
