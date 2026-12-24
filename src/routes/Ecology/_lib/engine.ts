import { arrMin } from "#lib/utils.ts";
import { moveRate } from "./constants";
import type { Environment } from "./types";

function sampleEvent(rate: number): number{
  const u = Math.random();
  return -Math.log(1-u)/rate
}

export function stepEnv(env: Environment): number{
  const eventTimes = env.individuals.map((i)=>sampleEvent(moveRate));
  const [chosenEvent, timeElapsed] = arrMin(eventTimes);
  env.events.move.apply(chosenEvent);
  env.time += timeElapsed
  return timeElapsed;
}
