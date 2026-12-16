// Fictional examples used only to test the prototype.
// These are not real listings, current market prices, or verified vehicle specifications.
(function(root){
  const cars=[
    {id:"a",name:"Honda Civic",brand:"Honda",year:2016,mileage:98000,price:11500,engine:"2.0L"},
    {id:"b",name:"Toyota Corolla",brand:"Toyota",year:2018,mileage:85000,price:14000,engine:"1.8L"},
    {id:"c",name:"Ford Fusion",brand:"Ford",year:2017,mileage:108000,price:9000,engine:"2.5L"},
    {id:"d",name:"Dodge Charger",brand:"Dodge",year:2015,mileage:120000,price:12500,engine:"3.6L"},
    {id:"e",name:"Mazda 3",brand:"Mazda",year:2019,mileage:72000,price:15500,engine:"2.5L"},
    {id:"f",name:"Hyundai Elantra",brand:"Hyundai",year:2017,mileage:94000,price:10500,engine:"2.0L"}
  ];
  if(typeof module!=="undefined")module.exports=cars;else root.CARS=cars;
})(globalThis);
