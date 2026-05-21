const foods = [
  { name: "Phở bò", price: 65000, quantity: 2 },
  { name: "Trà đá", price: 5000, quantity: 3 },
  { name: "Bún chả", price: 55000, quantity: 1 }
];

const vat = 0.08;
const tip = 0.05;

const today = new Date().getDay(); // Wednesday = 3

let tongtien = 0;

console.log("======================================");
console.log("         HÓA ĐƠN NHÀ HÀNG");
console.log("======================================");

for (let i = 0; i < foods.length; i++) {

  let food = foods[i];

  let thanhtien = food.price * food.quantity;

  tongtien += thanhtien;

  console.log(
    `${i + 1}. ${food.name} x${food.quantity} @${food.price / 1000}k = ${thanhtien.toLocaleString()}đ`
  );
}

console.log("======================================");


let discountPercent = 0;

if (tongtien > 1000000) {
  discountPercent = 15;
}

else if (tongtien > 500000) {
  discountPercent = 10;
}

if (today === 3) {
  discountPercent += 5;
}

let giamgia = tongtien * discountPercent / 100;

let sau_triet_khau = tongtien - giamgia;

let tien_vat = sau_triet_khau * vat;

let tien_tip = sau_triet_khau * tip;

let thanhtoan = sau_triet_khau + tien_vat + tien_tip;


console.log(`Tổng cộng: ${tongtien.toLocaleString()}đ`);

console.log(
  `Giảm giá (${discountPercent}%): -${giamgia.toLocaleString()}đ`
);

console.log(`VAT (8%): ${tien_vat.toLocaleString()}đ`);

console.log(`Tip (5%): ${tien_tip.toLocaleString()}đ`);

console.log("======================================");

console.log(`THANH TOÁN: ${thanhtoan.toLocaleString()}đ`);

console.log("======================================");