window.requestAnimationFrame=()=>0;let t0=Date.now();
for(let d of [2,4,7,10,15,20,28,40,50,62,72])for(let c of ['k','m','r']){await walls([[c,'c',d,1.05]],2);for(let w of W)await log(w+' @'+((Date.now()-t0)/1000|0))}return 'end'
