import { Vec2, type Environment } from "./types";

const individualSize = 8;
const canvasBuffer = 0.1 //percent of canvas that is buffer

export function drawEnv(
  canvas: HTMLCanvasElement, 
  ctx: CanvasRenderingContext2D, 
  env: Environment
){
  const scale = (simCord: Vec2)=>{
    return new Vec2(
      simCord.x*canvas.width*(1-canvasBuffer) + canvas.width*canvasBuffer/2,
      simCord.y*canvas.height*(1-canvasBuffer) + canvas.height*canvasBuffer/2
    )
  }; 
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  for(let individual of env.individuals){
    const {x,y} = scale(individual.position)
    ctx.beginPath();
    ctx.arc(x, y, individualSize, 0, 2*Math.PI)
    ctx.fillStyle = "red";
    ctx.fill();
  }
}