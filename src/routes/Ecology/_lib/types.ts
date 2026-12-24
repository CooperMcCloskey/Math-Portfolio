export type SpeciesLabel = "predator" | "prey"
export type SpeciesParameters = {
  diffusionCoefficient: number
}
export type SpeciesRecord = Record<SpeciesLabel, SpeciesParameters>

export class Vec2 {
  x: number;
  y: number;
  constructor(x: number, y: number){this.x = x; this.y = y}
  
  add(p: Vec2): Vec2{return new Vec2(this.x + p.x, this.y + p.y)}
}

export type Individual = {
  type: SpeciesLabel
  position: Vec2
}

export type EventLabel = "move"
export type Event = {
  rate: number |(()=>number),
  apply: (...params: any[])=>void,
}
export type EventRecord = Record<EventLabel, Event>

export type Domain = {
  in: (p: Vec2)=>boolean;
  random: ()=>Vec2;
}

export type Environment = {
  time: number,
  species: SpeciesRecord,
  individuals: Individual[],
  events: EventRecord,
  domain: Domain,
}