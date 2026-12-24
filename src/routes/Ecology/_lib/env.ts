import { mapValues } from "#lib/utils.js";
import { moveRate } from "./constants";
import { type Environment, type EventRecord, type Individual, type SpeciesLabel, type SpeciesRecord, Vec2, type Domain } from "./types";

const species: SpeciesRecord = {
  prey: {diffusionCoefficient: .001},
  predator: {diffusionCoefficient: .001},
}
const stepLengths : Record<SpeciesLabel, number> = mapValues(species, (p)=>Math.sqrt(4* p.diffusionCoefficient / moveRate));

const individuals: Individual[] = [
  {type: "prey", position: new Vec2(0, 0)},
  {type: "prey", position: new Vec2(0.2, 0.2)},
  {type: "prey", position: new Vec2(0.4, 0.4)},
  {type: "prey", position: new Vec2(0.6, 0.6)},
  {type: "prey", position: new Vec2(0.8, 0.8)},
  {type: "predator", position: new Vec2(0.5, 0.5)},
]

const events: EventRecord = {
  move: {
    rate: moveRate,
    apply: (i: number)=>{
      const idv = individuals[i]
      const theta = Math.random() * Math.PI * 2;
      const step = new Vec2(stepLengths[idv.type] * Math.cos(theta), stepLengths[idv.type] * Math.sin(theta))
      const newPosition = idv.position.add(step);
      if(domain.in(newPosition)) idv.position = newPosition;
    }
  }
}

const domain: Domain = {
  in: (p: Vec2)=>{return p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1},
  random: ()=>new Vec2(Math.random(), Math.random())
}

export function newEnv(): Environment{
  return {time: 0, species, individuals, events, domain}
}