(function(){
  const $=id=>document.getElementById(id);
  const money=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);
  let selected=[];
  function renderComparison(){
    const cars=CarFinder.getComparison(CARS,selected);
  $("compare-count").textContent = cars.length === 2 ? "2 of 2 cars selected. Remove one to change your comparison." : cars.length + " of 2 cars selected. Choose " + (2 - cars.length) + " more.";
    $("clear-compare").disabled=cars.length===0;
    $("comparison").replaceChildren();
    if(!cars.length)return;
    const table=document.createElement("table");
    const header=document.createElement("tr");
    for(const text of ["Feature",...cars.map(c=>c.name)]){const th=document.createElement("th");th.scope="col";th.textContent=text;header.append(th)}
    const thead=document.createElement("thead");thead.append(header);table.append(thead);
    const body=document.createElement("tbody");
    for(const [label,fn] of [["Sample price",c=>money(c.price)],["Year",c=>c.year],["Mileage",c=>c.mileage.toLocaleString("en-US")+" miles"],["Engine",c=>c.engine]]){
      const tr=document.createElement("tr");const th=document.createElement("th");th.scope="row";th.textContent=label;tr.append(th);
      for(const c of cars){const td=document.createElement("td");td.textContent=fn(c);tr.append(td)}body.append(tr);
    }
    table.append(body);$("comparison").append(table);
  }
  function render(){
    const cars=CarFinder.filterCars(CARS,$("search").value,$("budget").value);
    $("count").textContent=cars.length+" sample cars";
    $("results").replaceChildren();renderComparison();
    if(!cars.length){let p=document.createElement("p");p.className="empty";p.textContent="No cars match. Try changing the search or price."; $("results").append(p);return;}
    for(const c of cars){
      const card=document.createElement("article");card.className="car";
      const h=document.createElement("h3");h.textContent=c.name;card.append(h);
      const price=document.createElement("p");price.className="price";price.textContent=money(c.price);card.append(price);
      const dl=document.createElement("dl");
      for(const [label,value] of [["Year",c.year],["Mileage",c.mileage.toLocaleString("en-US")+" miles"],["Engine",c.engine]]){
        const dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=label;dd.textContent=value;dl.append(dt,dd);
      }
      const btn=document.createElement("button");btn.type="button";btn.textContent=selected.includes(c.id)?"Remove from comparison":"Compare";
      btn.setAttribute("aria-label",(selected.includes(c.id)?"Remove ":"Compare ")+c.name);
      btn.setAttribute("aria-pressed",String(selected.includes(c.id)));
      btn.addEventListener("click",()=>{const result=CarFinder.toggleCompare(selected,c.id,CARS);selected=result.ids;$("compare-message").textContent=result.message;render();const replacement=[...$("results").querySelectorAll("button")].find(b=>b.getAttribute("aria-label")===((selected.includes(c.id)?"Remove ":"Compare ")+c.name));replacement?.focus()});
      card.append(dl,btn);$("results").append(card);
    }
  }
  $("clear-compare").addEventListener("click",()=>{selected=[];$("compare-message").textContent="Comparison cleared.";render()});
  $("search").addEventListener("input",render);$("budget").addEventListener("input",render);
  $("clear").addEventListener("click",()=>{$("search").value="";$("budget").value="";render()});render();
})();
