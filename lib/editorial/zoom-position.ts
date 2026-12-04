type ImageBox={left:number;top:number;width:number;height:number};
type Size={width:number;height:number};

/** The visible bitmap is smaller than its CSS box when object-fit is contain. */
export function editorialZoomInsets(viewport:Size,box:ImageBox,natural:Size,fit:string,position:string){
 let width=box.width,height=box.height,left=box.left,top=box.top;
 if(fit==='contain'&&natural.width>0&&natural.height>0){
  const scale=Math.min(box.width/natural.width,box.height/natural.height);
  width=natural.width*scale;height=natural.height*scale;
  const [x='50%',y='50%']=position.split(/\s+/);
  const fraction=(value:string)=>value.endsWith('%')?Number.parseFloat(value)/100:.5;
  left+=(box.width-width)*fraction(x);top+=(box.height-height)*fraction(y);
 }
 // Keep the 48px touch target. On very narrow images, centre it instead of
 // pushing the visible plus out into the surrounding letterbox.
 const inset=(dimension:number)=>Math.min(16,(dimension-48)/2);
 return {right:Math.max(0,viewport.width-left-width+inset(width)),bottom:Math.max(0,viewport.height-top-height+inset(height))};
}
