### Câu A1

```javascript
// 1. Function Declaration
function tinhThueBaoHiem(luong) {
  let tax;
  if (luong > 11000000) {
    tax = 0.1;
  } else {
    tax = 0;
  }
  return {
    thuong: luong,
    thuc_nhan: luong * (1 - tax),
  };
}
// 2. Function Expression
const tinhThueBaoHiem = function (luong) {
  let tax;
  if (luong > 11000000) {
    tax = 0.1;
  } else {
    tax = 0;
  }
  return {
    thuong: luong,
    thuc_nhan: luong * (1 - tax),
  };
};
// 3. Arrow Function
const tinhThueBaoHiem = (luong) => {
  let tax;
  if (luong > 11000000) {
    tax = 0.1;
  } else {
    tax = 0;
  }
  return {
    thuong: luong,
    thuc_nhan: luong * (1 - tax),
  };
};
```

Khác nhau về hoisting

Function Declaration

Được hoisting toàn bộ function, gọi trước vẫn chạy

```javascript
hello();

function hello() {
  console.log("Hi");
}
```

Function Expression

Lỗi vì const hello chưa được khởi tạo

```javascript
hello();

const hello = function () {
  console.log("Hi");
};
```

Arrow Function

Lỗi vì const hello chưa được khởi tạo

```javascript
hello();

const hello = () => {
  console.log("Hi");
};
```

### Câu A2

```javascript
// Đoạn 1:
function counter() {
    let count = 0;
  return {
      increment: () => ++count,
    decrement: () => --count,
    getCount: () => count,
  };
}
const c = counter();
console.log(c.increment()); // 1
console.log(c.increment()); // 2
console.log(c.increment()); // 3
console.log(c.decrement()); // 2
console.log(c.getCount()); // 2

// Đoạn 2:
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log("var:", i), 100);
}
for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let:", j), 200);
}
// Output sau 200ms:
var: 3
var: 3
var: 3
let: 0
let: 1
let: 2
```

giải thích: var dùng chung một biến trong toàn bộ vòng lặp, nên khi setTimeout chạy thì i đã thành 3. let tạo biến mới cho mỗi lần lặp, nên mỗi setTimeout nhớ đúng giá trị 0, 1, 2.

### Câu A3

```javascript
1. Lấy các số chẵn
const sochan = nums.filter(num => num % 2 === 0);

2. Nhân mỗi số với 3
const nhan3 = nums.map(num => num * 3);

3. Tính tổng tất cả
const tinh_tong = nums.reduce((sum, num) => sum + num, 0);

4. Tìm số đầu tiên lớn hơn 7
const dau_tien_lon_hon_7 = nums.find(num => num > 7);

5. Kiểm tra có số lớn hơn 10 không
const co_lon_hon_10 = nums.some(num => num > 10);

6. Kiểm tra tất cả đều lớn hơn 0
const all_lon_hon_0 = nums.every(num => num > 0);

7. Tạo mảng "Số X là [chẵn/lẻ]"
const labels = nums.map(num => `Số ${num} là ${num % 2 === 0 ? "chẵn" : "lẻ"}`);

8. Đảo ngược mảng, không mutate mảng gốc
const reversedNums = [...nums].reverse();



```

### CâuA4

```javascript
const product = {
  name: "iPhone 16",
  price: 25990000,
  specs: { ram: 8, storage: 256, color: "Titan" },
};

// Destructuring
const {
  name,
  price,
  specs: { ram, color },
} = product;
console.log(name, price, ram, color); // iPhone 16 25990000 8 Titan
console.log(specs); // ReferenceError: specs is not defined .Vì destructuring không tạo ra biến specs, nó chỉ tạo ra biến name, price, ram, color

// Spread
const updated = { ...product, price: 23990000, sale: true };
console.log(updated.price); // 23990000
console.log(updated.sale); // true
console.log(product.price); // 25990000  (gốc không đổi)

// Spread gotcha
const copy = { ...product };
copy.specs.ram = 16;
console.log(product.specs.ram); // 16 vì spread là shallow copy. nó không copy được object con nên vẫn dùng chung với product (copy.specs === product.specs là true)nên khi sửa copy.specs.ram =16 nó cũng sửa product.specs.ram =16
```
