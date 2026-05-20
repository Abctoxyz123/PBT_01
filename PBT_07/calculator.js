const op=["+","-","*","/","%","**"];
function calculate(num1,operator,num2){
    if (typeof num1 !== "number" || typeof num2 !== "number" || Number.isNaN(num1) || Number.isNaN(num2)) {
        return "Lỗi: Input không phải số";
    }
    else{
        if(!(op.includes(operator))){
            console.log("Operator không hợp lệ");
        }
        else{
            if(operator==="+"){
                return num1+num2;
            }
            else if(operator==="-"){
                return num1-num2;
            }
            else if(operator==="*"){
                return num1*num2;
            }
            else if(operator==="/"){
                if(num2===0){
                    console.log("Không thể chia cho 0");
                    return;
                }
                return num1/num2;
            }
            else if(operator==="%"){
                return num1%num2;
            }
            else if(operator==="**"){
                return num1**num2;
            }
        }
    }
};

// console.log(calculate(10, "+", 5));    // → 15
// console.log(calculate(10, "/", 0));    // → "Lỗi: Không thể chia cho 0"
// console.log(calculate(10, "^", 5));    // → "Lỗi: Operator '^' không hợp lệ"
// console.log(calculate("abc", "+", 5)); // → "Lỗi: Input không phải số"
console.log(calculate(2, "**", 10));   // → 1024
// console.log(Number.isNaN("à"))
// console.log(Number.isNaN("1"))
// console.log(Number.isNaN(1))