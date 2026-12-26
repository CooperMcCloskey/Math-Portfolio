import { type Vec } from "#lib/utils/vector.js"

export type SpeciesLabel = "predator" | "prey"
export type SpeciesParameters = {
  color: string,
  diffusionCoefficient: number
  prey: SpeciesLabel[]
}
export type SpeciesRecord = Record<SpeciesLabel, SpeciesParameters>

export type Individual = {
  type: SpeciesLabel
  position: Vec<2>
}

export type EventLabel = "move" | "reproduce" | "predate"
export type Event = {rate: number, apply: ()=>void}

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