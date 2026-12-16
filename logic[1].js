(function(root){
  function filterCars(cars,query,max){
    const term=String(query||"").trim().toLowerCase();
    const price=max===""||max==null?Infinity:Number(max);
    if(Number.isNaN(price)||price<0)return [];
    return cars.filter(c=> (c.name+" "+c.brand).toLowerCase().includes(term)&&c.price<=price);
  }
  function toggleCompare(ids,id,cars){
    if(!cars.some(c=>c.id===id))return {ids:[...ids],message:"Unknown car."};
    if(ids.includes(id))return {ids:ids.filter(x=>x!==id),message:"Car removed."};
    if(ids.length>=2)return {ids:[...ids],message:"Choose up to two cars. Remove one first."};
    return {ids:[...ids,id],message:"Car added to comparison."};
  }
  function getComparison(cars,ids){return ids.map(id=>cars.find(c=>c.id===id)).filter(Boolean);}
  const api={filterCars,toggleCompare,getComparison};
  if(typeof module!=="undefined")module.exports=api;else root.CarFinder=api;
})(globalThis);
