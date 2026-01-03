// 3 cách để khai báo biến trong Js var-let-const

// 1. Var
// Hoisting : biến khai báo bằng var sẽ được Hoisted ( di chuyển lên đầu pham vi khối scpoe của nó)
// và đồng thời biến đó được khởi tạo giá trị mặc định ban đầu là undefined. Cho nên chúng ta có thể 
// sử dụng biến trước khi khai báo mà nó không gặp lỗi

console.log('namevar: ', namevar);

// Khai báo
var namevar = 'Trung Quan Dev';

// Tái khai báo: có thể tái khai báo cùng một biến var nhiều lần trong cùng một phạm vi mà không gặp lõi
var namevar = 'Trung Quan Dev 01';
console.log('namevar: ', namevar);

// Gán lại: có thể gán lại giá trị của biến var
namevar = 'Trung Quan Dev 02';
console.log('namevar: ', namevar);