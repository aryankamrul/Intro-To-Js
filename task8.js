let price =200;
let quantity =3;
let discount = 10; // percent
let totalPrice =price*quantity
let  discountAmount = (totalPrice*discount)/100;

let finalPrice =totalPrice -discountAmount;
console.log('total price :', price*quantity)
console.log('Discount Amount:',totalPrice /discount )
console.log('final price :', finalPrice)