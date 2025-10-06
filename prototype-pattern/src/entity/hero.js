class Hero{
  constructor(name, health, damage, defense){
    this.name = name;
    this.health = health;
    this.damage = damage;
    this.defense = defense;
  }

  clone(){
    return new Hero(this.name, this.health, this.damage, this.defense);
  }

  describe(){
    return `${this.name} - Health: ${this.health}, Damage: ${this.damage}, Defense: ${this.defense}`;
  }
}

export {
  Hero
}