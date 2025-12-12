/*
* Objekt => key, value paarid (võtmega kollektsioon) 
* Andmetüüp, mida märgime { } märkidega.
* */

const carProperties = {
  brand: "Porche",
  color: "Black",
  model: "Cayanne",
  motor: "V6",
  IsUsed: false,
  print: function(){
console.log(this.brand + " " + this.model)
  }
};

console.log(carProperties);

console.log(carProperties);
console.log(carProperties.brand);
console.log(carProperties.color);
console.log(carProperties.model);
console.log(carProperties.motor);
carProperties.print();


// Objektile  võtmete lisamine
carProperties.kill =240;
console.log(carProperties.kill);


// Objektist võimete kustutamine 
delete carProperties.color;
console.log(carProperties);

/*
* Built-in objects
* Number,  Path, Date, String, Error, Function, Boolean
* Built - in objektide kiljes on väga palju erinevaid gettereid ja settereid.    
* */
const currentDate = new Date(); 
console.log(currentDate);

const randomNumber = Math.random();
console.log(randomNumber);

const numberisString = 25;
console.log(Number(Numberasstring));

