import React from 'react'
import { useRef, useEffect, useState } from 'react'
const App = () => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const [isDrawing,setIsDrawing]=useState(false);

  useEffect(()=>{
    const canvas = canvasRef.current;
    canvas.width = window.innerWidth*2;
    canvas.height = window.innerHeight*2;
    canvas.style.width=`${window.innerWidth}px`;
    canvas.style.height=`${window.innerHeight}px`;
    const ctx = canvas.getContext('2d');
    ctx.scale(2,2);
    ctx.lineWidth=7;
    ctx.strokeStyle="white";
    contextRef.current = ctx;
  },[])
  function startDraw({nativeEvent}) {
    const {x,y}=nativeEvent;
    contextRef.current.beginPath();
    contextRef.current.moveTo(x,y);
    setIsDrawing(true);
  }

  function stopDraw() {
    contextRef.current.closePath(); 
    setIsDrawing(false);
  }

  function draw({nativeEvent}) {
    if(!isDrawing) return;
    const {x,y}=nativeEvent;
    contextRef.current.lineTo(x,y);
    contextRef.current.stroke();
  }

  return (
    <div>
      <canvas
        onMouseDown={startDraw}
        onMouseUp={stopDraw}
        onMouseMove={draw}
        ref={canvasRef}
      />
    </div>
  )
}

export default App
