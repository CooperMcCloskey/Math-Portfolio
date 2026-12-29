import { type Environment, type EventGeneratorRecord, type Individual, type SpeciesLabel, type SpeciesRecord, type Domain, type Event } from "./types";
import { dt, predationThreshold, reproductionThreshold } from "./constants";
import { ObjectUtils } from "#lib/utils/object.js";
import { Vector } from "#lib/utils/vector.js";;

let species: SpeciesRecord = {
  prey: {
    color: "#3dc468",
    diffusionCoefficient: 1e-6,
    prey: []
  },
  predator: {
    color: "#aa3131",
    diffusionCoefficient: 1e-6,
    prey: ["prey"]
  },
}

const stepSD : Record<SpeciesLabel, number> = ObjectUtils.mapValues(species, (p)=>Math.sqrt(2 * p.diffusionCoefficient * dt));

function genCommunity(popSizes: Record<SpeciesLabel, number>): Individual[]{
  const populations = Object.entries(popSizes)
    .map(([type, n])=>
      Array.from(
        {length: n}, 
        ()=>({type, position: Vector.uniformRandom(2)} as Individual)
      )
    )
  return populations.flat();
}

const individuals = new Set<Individual>(genCommunity({
  predator: 50,
  prey: 200
}))

const eventGenerators: EventGeneratorRecord = {
  move: (env, i)=>[{
    p: 1,
    apply: ()=>{
      const step = Vector.normalRandom(2, stepSD[i.type])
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
      p: 0.01,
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
      p: 0.01,
      apply: ()=>env.individuals.delete(b)
    }))
  }

const domain: Domain = {
  in: (p)=>{return p[0] >= 0 && p[0] <= 1 && p[1] >= 0 && p[1] <= 1},
  random: ()=>Vector.uniformRandom(2)
}

export function newEnv(): Environment{
  return {time: 0, species, individuals, events: eventGenerators, domain}
}