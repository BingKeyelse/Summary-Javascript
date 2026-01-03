// 3 cách để khai báo biến trong Js var-let-const

// 1. Let
// Hoisting : biến khai báo bằng let cũng đưo hoặc được Hoisting ( di chuyển lên đầu pham vi khối scpoe của nó)
// nhưng lại không được khởi tạo giá trị mặc định ban đầu nào cả, Nên không thể sử dụng biến trước khi mà khao báo

// console.log('namelet: ', namelet);

// Khai báo
let namelet = 'Trung Quan Dev';
console.log('namelet: ', namelet);


// Tái khai báo: Không thể tái khai báo cùng một biến nhiều lần với let
// let namelet = 'Trung Quan Dev 01';
// console.log('namelet: ', namelet);

// Gán lại: có thể gán lại giá trị của biến Let
namelet = 'Trung Quan Dev 02';
console.log('namelet: ', namelet);