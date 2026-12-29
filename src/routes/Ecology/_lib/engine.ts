import { dt } from "./constants";
import { type Environment, type Individual } from "./types";

function generateEvents(env: Environment, i: Individual){ return Object.values(env.events).map((eventGenerator)=>eventGenerator(env, i)).flat() }

export function stepEnv(env: Environment) {
  const individuals = [...env.individuals];
  const possibleEvents = individuals.map((i)=>generateEvents(env, i)).flat();
  const realEvents = possibleEvents.filter((e)=>Math.random() < e.p);
  for(let e of realEvents) e.apply();
  env.time += dt;
}
