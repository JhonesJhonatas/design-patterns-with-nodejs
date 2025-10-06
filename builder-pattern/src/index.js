import { ChampionBuilder } from "./builder/champion-builder.js";

const ethan = new ChampionBuilder()
  .setName("Ethan")
  .setAPDamage(300)
  .setADDamage(200)
  .setAPResist(100)
  .setADResist(50)
  .build();

const bulma = new ChampionBuilder()
  .setName("Bulma")
  .setAPDamage(100)
  .setADDamage(400)
  .setAPResist(50)
  .setADResist(200)
  .build();

const miu = new ChampionBuilder()
  .setName("Miu")
  .setAPDamage(150)
  .setADDamage(150)
  .setAPResist(150)
  .setADResist(150)
  .build();

const bengalo = new ChampionBuilder()
  .setName("Bengalo")
  .setAPDamage(50)
  .setADDamage(500)
  .setAPResist(25)
  .setADResist(300)
  .build();

const amumu = new ChampionBuilder()
  .setName("Amumu")
  .setAPDamage(400)
  .setADDamage(100)
  .setAPResist(300)
  .setADResist(100)
  .build();

console.table([ethan, bulma, miu, bengalo, amumu]);