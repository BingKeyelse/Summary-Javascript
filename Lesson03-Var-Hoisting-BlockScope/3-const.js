// 3 cách để khai báo biến trong Js var-let-const

// 1. const
// Hoisting : biến khai báo bằng let cũng đưo hoặc được Hoisting ( di chuyển lên đầu pham vi khối scpoe của nó)
// nhưng lại không được khởi tạo giá trị mặc định ban đầu nào cả, Nên không thể sử dụng biến trước khi mà khao báo

// console.log('nameconst: ', nameconst);
// Khai báo
const nameconst = 'Trung Quan Dev';
console.log('nameconst: ', nameconst);

// Tái khai báo: Không thể tái khai báo cùng một biến nhiều lần với const
// const nameconst = 'Trung Quan Dev 01';
// console.log('nameconst: ', nameconst);

// Gán lại: không thể gán lại giá trị của biến const
// nameconst = 'Trung Quan Dev 01';
// console.log('nameconst: ', nameconst);