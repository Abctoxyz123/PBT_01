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
