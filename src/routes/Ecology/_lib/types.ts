import type { Vec } from "utils/math"

export type SpeciesLabel = "predator" | "prey"
export type SpeciesParameters = {
  color: string,
  diffusionCoefficient: number //average squared difference from the start after t (ms).
  prey: SpeciesLabel[]
}
export type SpeciesRecord = Record<SpeciesLabel, SpeciesParameters>

export type Individual = {
  type: SpeciesLabel
  position: Vec<2>
}

export type EventLabel = "move" | "reproduce" | "predate"
export type Event = {p: number, apply: ()=>void} //p is probability of the event occuring in a given timestep if it is valid.

type eventGenerators = (env: Environment, i: Individual)=>Event[]
export type EventGeneratorRecord = Record<EventLabel, eventGenerators>

export type Domain = {
  in: (p: Vec<2>)=>boolean;
  random: ()=>Vec<2>;
}

export type Environment = {
  time: number,
  species: SpeciesRecord,
  individuals: Set<Individual>,
  events: EventGeneratorRecord,
  domain: Domain,
}