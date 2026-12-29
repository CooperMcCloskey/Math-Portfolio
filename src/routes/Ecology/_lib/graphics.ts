import { type Vec, Vector } from "#lib/utils/vector.js";
import { type Environment } from "./types";

const individualSize = 4;
const canvasBufferSize = 0.05

export function drawEnv(
  canvas: HTMLCanvasElement, 
  ctx: CanvasRenderingContext2D, 
  env: Environment
){
  const canvasSize: Vec<2> = [canvas.width, canvas.height]
  const canvasBox = Vector.scale(canvasSize, 1 - 2*canvasBufferSize)
  const canvasBuffer = Vector.scale(canvasSize, canvasBufferSize);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  for(let i of env.individuals){
    const [x, y] = Vector.add(Vector.hadamard(i.position, canvasBox), canvasBuffer)
    ctx.beginPath();
    ctx.arc(x, y, individualSize, 0, 2*Math.PI)
    ctx.fillStyle = env.species[i.type].color;
    ctx.fill();
  }
}