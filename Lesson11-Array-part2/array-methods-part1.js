// Có khá nhiều methods - Phương thức xử lý mảng dữ liệu trong JavaScript
/**
 * Dưới đây chúng ta sẽ tập chung vào những phướng thức quan trọng và được dùng nhiều trong thực tế
 * Phần 1: push, pop, shift, unshift, forEach, map, filter, find, reduce, some
 */

let arr = [1, 2, 3, 4, 5];
console.log('length: ', arr.length);

// push: thêm một phần tử mới vào cuối cùng của mảng
arr.push(6);
console.log('arr push: ', arr);

// pop: xóa một phần tử mới vào cuối cùng của mảng
arr.pop();
console.log('arr pop: ', arr);

// shift: xóa một phần tử mới vào đầu của mảng
arr.shift();
console.log('arr shift: ', arr);

// unshift: thêm một phần tử mới vào đầu của mảng
arr.unshift(0);
console.log('arr unShift: ', arr);

// forEach: lặp qua các phần tử của mảng
arr.forEach( (number, index) => {
    console.log(`The number is ${number} and the index is ${index}`);
});

// map: Tạo một mảng mới với các phần tử được biến đói từ mang gốc, ví dụ bình phương thức xử lý mảng
let squareArr = arr.map( (number) => {
    return number * 2;
});
console.log('squareArr: ', squareArr);

// filter: tạo một mảng mới với các phần tử thỏa mãn điều kiện, ví dụ như lấy sỗ chẵn
let evenArr = arr.filter( (number) => {
    return number % 2 === 0;
});
console.log('evenArr: ', evenArr);

// find: tìm phần tử đầu tiên có thỏa mãn điều kiện, ví dụ như lấy số chẵn
let findArr = arr.find( (number) => {
    return number >3;
});
console.log('findArr: ', findArr);

// reduce: Tính toán giá trị duy nhất từ mảng, ví dụ tính tổng các số trong mảng
let sum = arr.reduce( (total, number) => {
    return total + number;
}, 0);
console.log('sum: ', sum);

// some : Kiểm tra xem mảng có ít nhất một phần tử có thỏa mãn điều kiện, trả về boolean true hoặc false
// Nó sẽ không chạy hết mà chạy đến điều kiện thỏa mãn là break
let someArr = arr.some( (number) => {
    console.log(`The number is ${number}`);
    return number %2 === 0;
});
console.log('someArr: ', someArr);

