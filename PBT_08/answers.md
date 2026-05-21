### Câu A1


```javascript
// 1. Function Declaration
function tinhThueBaoHiem(luong){
    let tax;
    if(luong>11000000){
        tax=0.1;
    }
    else{
        tax=0;
    }
    return{
        thuong:luong,
        thuc_nhan:luong*(1-tax)
    };
}
// 2. Function Expression
const tinhThueBaoHiem = function (luong) {
    let tax;
    if(luong>11000000){
        tax=0.1;
    }else{
        tax=0;
    }
    return{
        thuong:luong,
        thuc_nhan:luong*(1-tax)
    }

};
// 3. Arrow Function
const tinhThueBaoHiem = (luong) =>{
    let tax;
    if(luong>11000000){
        tax=0.1;
    }else{
        tax=0;
    }
    return{
        thuong:luong,
        thuc_nhan:luong*(1-tax)
    }
}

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