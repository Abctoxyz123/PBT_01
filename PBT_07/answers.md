### Câu A1

Dự đoán:

- Đoạn 1: không in ra gì cả
- Đoạn 2: không in ra gì cả
- Đoạn 3: bị lỗi khi chạy đến dòng thứ 2, nên cũng in ra gì cả
- đoạn 4: [ 1, 2, 3, 4 ]
- đoạn 5: Trong block: 2, Ngoài block: 1

Chạy thực tế:

- đoạn 1: undefined
- đoạn 2: ReferenceError: Cannot access 'y' before initialization
- đoạn 3: TypeError: Assignment to constant variable.
- đoạn 4: [ 1, 2, 3, 4 ]
- đoạn 5: Trong block: 2, Ngoài block: 1

### Câu A2

Dự đoán:

```javascript
console.log(typeof null);              // null
console.log(typeof undefined);         // undefined
console.log(typeof NaN);              // number
console.log("5" + 3);                 // 53
console.log("5" - 3);                 // 2
console.log("5" * "3");              // 15
console.log(true + true);            // true
console.log([] + []);                // ""
console.log([] + {});                // ???
console.log({} + []);                // ???
```

Sau khi kiểm tra:

```
object
undefined
number
53
2
15
2

[object Object]
[object Object]
```

### Câu A3

```javascript
console.log(5 == "5");                // true
console.log(5 === "5");               // false
console.log(null == undefined);       // true
console.log(null === undefined);      // false
console.log(NaN == NaN);             // false
console.log(0 == false);             // false
console.log(0 === false);            // false
console.log("" == false);            // true
```

Quy tắc: nên dùng === khi so sánh chặt chẽ, "==" sẽ tự động ép kiểu khi so sánh
### Câu A4 (5đ) — Truthy & Falsy

```javascript
// 6 giá trị FALSY (bị coi là false trong điều kiện):
false
0           // zero
0n          // BigInt zero
""          // empty string
null
undefined
NaN
```

```javascript
if ("0") console.log("A");           // in
if ("") console.log("B");            // không in
if ([]) console.log("C");            // in
if ({}) console.log("D");            // In
if (null) console.log("E");          // không in
if (0) console.log("F");             // không in
if (-1) console.log("G");            // In 
if (" ") console.log("H");           // In 
```

### Câu A5

```javascript
//cách 1
var greeting = `Xin chào ${name}! Bạn ${age} tuổi.`;
//cach 2
var url = `https://api.example.com/users/${userID}/orders?page=${page}`;
//cách 3
var html = `
<div class="card">
    <h2>${title}</h2>
    <p>${description}</p>
    <span>Giá: ${price}đ</span>
</div>
`;
```

### Câu C1


```javascript
function tinhGiaGiamGia(giaBan, phanTramGiam) {
    if (phanTramGiam < 0 || phanTramGiam > 100) {
        return "Phần trăm giảm không hợp lệ"
    }
    
    var giamGia = giaBan * phanTramGiam / 100
    let giaSauGiam = giaBan - giamGia
    
    if (giaSauGiam = 0) {
        console.log("Sản phẩm miễn phí!")
    }
    
    return giaSauGiam
}

// Test
const gia = tinhGiaGiamGia("100000", 20)
console.log("Giá sau giảm: " + gia + "đ")

const gia2 = tinhGiaGiamGia(50000, 110)
console.log("Giá: " + gia2)

for (var i = 0; i < 5; i++) {
    setTimeout(function() {
        console.log("Item " + i)
    }, 1000)
}
```
1. Thiếu dấu ;
2. Không kiểm tra giaban có phải số hay không
3. không dùng var giamGia, dùng let giamGia
4. giaSauGiam = 0 là sai, phải dùng ===
5. Vòng lặp dùng var i với setTimeout sẽ in sai.
6. nên óp "100000" sang số bằng Number(giaBan)
