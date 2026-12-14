// TODO: inferred from build. Independent, bounded gesture semantics.
export const SWIPE_MIN=56, AXIS_RATIO=1.4;
export function swipeDirection(start,end,{threshold=SWIPE_MIN,axisRatio=AXIS_RATIO}={}) {
 if(!start||!end||![start.x,start.y,end.x,end.y,threshold,axisRatio].every(Number.isFinite)||threshold<=0||axisRatio<=1)return 0;
 const dx=end.x-start.x,dy=end.y-start.y;
 return Math.abs(dx)>=threshold&&Math.abs(dx)>=Math.abs(dy)*axisRatio?(dx<0?1:-1):0;
}
export function stepIndex(index,direction,count){if(!Number.isInteger(count)||count<=0)return 0;const current=Number.isInteger(index)?Math.max(0,Math.min(count-1,index)):0;return [-1,1].includes(direction)?Math.max(0,Math.min(count-1,current+direction)):current;}
