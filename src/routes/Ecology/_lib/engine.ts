import { ArrayUtils } from "#lib/utils/array.js";
import { type Environment, type Individual } from "./types";

function sampleWaitingDistribution(rate: number): number{
  const u = Math.random();
  return -Math.log(1-u)/rate
}

function generateEvents(env: Environment, i: Individual){ return Object.values(env.events).map((eventGenerator)=>eventGenerator(env, i)).flat() }

export function stepEnv(env: Environment): number{
  const individuals = [...env.individuals];
  const events = individuals.map((i)=>generateEvents(env, i)).flat()
  const eventTimes = events.map((e)=>sampleWaitingDistribution(e.rate))
  const [chosenEvent, timeElapsed] = ArrayUtils.min(eventTimes);
  events[chosenEvent].apply();
  env.time += timeElapsed
  return timeElapsed;
}
