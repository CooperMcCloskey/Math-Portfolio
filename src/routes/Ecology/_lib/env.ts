import { type Environment, type EventGeneratorRecord, type Individual, type SpeciesLabel, type SpeciesRecord, type Domain, type Event } from "./types";
import { moveRate, predationThreshold, reproductionThreshold } from "./constants";
import { ObjectUtils } from "#lib/utils/object.js";
import { type Vec, Vector } from "#lib/utils/vector.js";

let species: SpeciesRecord = {
  prey: {
    color: "#3dc468",
    diffusionCoefficient: .001,
    prey: []
  },
  predator: {
    color: "#aa3131",
    diffusionCoefficient: .001,
    prey: ["prey"]
  },
}

const stepLengths : Record<SpeciesLabel, number> = ObjectUtils.mapValues(species, (p)=>Math.sqrt(4* p.diffusionCoefficient / moveRate));

function genCommunity(popSizes: Record<SpeciesLabel, number>): Individual[]{
  const populations = Object.entries(popSizes)
    .map(([type, n])=>
      Array.from(
        {length: n}, 
        ()=>({type, position: Vector.random(2)} as Individual)
      )
    )
  return populations.flat();
}

const individuals = new Set<Individual>(genCommunity({
  predator: 5,
  prey: 20
}))

const eventGenerators: EventGeneratorRecord = {
  move: (env, i)=>[{
    rate: moveRate,
    apply: ()=>{
      const theta = Math.random() * Math.PI * 2;
      const step: Vec<2> = [stepLengths[i.type] * Math.cos(theta), stepLengths[i.type] * Math.sin(theta)]
      const newPosition = Vector.add(i.position, step);
      if(env.domain.in(newPosition)) i.position = newPosition;
    }
  }],
  reproduce: (env, a)=>
    [...env.individuals].filter((b)=>
      Vector.distance(a.position, b.position) < reproductionThreshold &&
      a.type === b.type && 
      a !== b
    ).map<Event>((b)=>({
      rate: 0.05,
      apply: ()=>{
        env.individuals.add({
          type: a.type, 
          position: Vector.midpoint(a.position, b.position)
        })
      }
    })),
  predate: (env, a)=>
    [...env.individuals].filter((b)=>
      Vector.distance(a.position, b.position) < predationThreshold &&
      env.species[a.type].prey.includes(b.type) &&
      a !== b
    ).map<Event>((b)=>({
      rate: 0.2,
      apply: ()=>env.individuals.delete(b)
    }))
  }

const domain: Domain = {
  in: (p)=>{return p[0] >= 0 && p[0] <= 1 && p[1] >= 0 && p[1] <= 1},
  random: ()=>Vector.random(2)
}

export function newEnv(): Environment{
  return {time: 0, species, individuals, events: eventGenerators, domain}
}