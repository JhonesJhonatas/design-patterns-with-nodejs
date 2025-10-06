class ChampionBuilder {
  constructor() {
    this.champion = {
      name: "",
      apDamage: 0,
      adDamage: 0,
      apResist: 0,
      adResist: 0,
    };
  }

  setName(name) {
    this.champion.name = name;
    return this;
  }

  setAPDamage(apDamage) {
    this.champion.apDamage = apDamage;
    return this;
  }

  setADDamage(adDamage) {
    this.champion.adDamage = adDamage;
    return this;
  }

  setAPResist(apResist) {
    this.champion.apResist = apResist;
    return this;
  }

  setADResist(adResist) {
    this.champion.adResist = adResist;
    return this;
  }

  build() {
    return this.champion;
  }
}

export { ChampionBuilder };