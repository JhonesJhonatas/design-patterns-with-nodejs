import { Hero } from './entity/hero.js'
import { Enemy } from './entity/enemy.js'

const baseHero = new Hero()
const baseEnemy = new Enemy()

const bulma = baseHero.clone()
  bulma.name = 'Bulma'
  bulma.health = 200
  bulma.damage = 15
  bulma.defense = 5


const mouse = baseEnemy.clone()
  mouse.name = 'Mouse'
  mouse.health = 100
  mouse.damage = 10
  mouse.defense = 2

const bengalo = baseHero.clone()
  bengalo.name = 'Bengalo'
  bengalo.health = 200
  bengalo.damage = 15
  bengalo.defense = 5


const butterfly = baseEnemy.clone()
  butterfly.name = 'Butterfly'
  butterfly.health = 100
  butterfly.damage = 2
  butterfly.defense = -10

while(mouse.health > 0 && bulma.health > 0){
  console.log('--- Bulma vs Mouse ---');
  mouse.health -= (bulma.damage - mouse.defense);
  bulma.health -= (mouse.damage - bulma.defense);
  console.log(bulma.describe());
  console.log(mouse.describe());
  console.log('--- xxx --- \n');
}

while(butterfly.health > 0 && bengalo.health > 0){
  console.log('--- Butterfly vs Bengalo ---');
  butterfly.health -= (bengalo.damage - butterfly.defense);
  bengalo.health -= (butterfly.damage - bengalo.defense);
  console.log(bengalo.describe());
  console.log(butterfly.describe());
  console.log('--- xxx --- \n');
}