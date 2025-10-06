import { Hero } from './entity/hero.js'
import { Enemy } from './entity/enemy.js'

const bulma = new Hero('Bulma', 100, 10, 5);
const mouse = new Enemy('Mouse', 100, 5, 2);

while(mouse.health > 0 && bulma.health > 0){
  mouse.health -= (bulma.damage - mouse.defense);
  bulma.health -= (mouse.damage - bulma.defense);
  console.log(bulma.describe());
  console.log(mouse.describe());
  console.log('---');
}