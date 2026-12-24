<script lang="ts">
  import { stepEnv } from "./_lib/engine";
  import { newEnv } from "./_lib/env";
  import type { Environment } from "./_lib/types";
  import { drawEnv } from "./_lib/graphics";

  let canvas: HTMLCanvasElement;
  let ctx: CanvasRenderingContext2D;

  let state: "running" | "paused" | "uninitialized" = $state("uninitialized")
  let start: DOMHighResTimeStamp;
  let prev: DOMHighResTimeStamp;

  let speed = 10;
  let env: Environment;
  
  function init(timestamp: DOMHighResTimeStamp){
    ctx = canvas.getContext("2d")!;
    start = timestamp;
    prev = timestamp;
    env = newEnv();
    state = "running";
  }

  function step(timestamp: DOMHighResTimeStamp){
    if(state === "uninitialized") init(timestamp)

    let timeElapsed = timestamp - prev
    let envTimeElapsed = 0;
    while(envTimeElapsed/speed < timeElapsed/1000){
      envTimeElapsed += stepEnv(env);
    }
    
    drawEnv(canvas, ctx, env);
    
    prev = timestamp;
    if(state==="running") requestAnimationFrame(step);
  }
</script>


<h1>EcoSim</h1>

<canvas 
  bind:this={canvas}
  width="500px"
  height="500px"
></canvas>

<button 
  onclick={()=>{
    if(state === "running") state = "paused";
    else{
      if(state === "paused") state = "running";
      requestAnimationFrame(step);
    }
  }}
>
  {state === "running" ? "Pause" : "Start"}
</button>

