/**
 * Trong JavaScript, vòng lặp (loop) là một cấu trúc điều khiển dùng đẻ lặp lại đoạn code nhiều lần
 * Thường sử dụng khi cần thực hiện một hành đọng nhiều lần cho đến khi một điều kiện nào đó được thỏa mãn.
 * 
 */

// for...of: dùng để lặp qua các giá trị của một iterable object ( những đối tượng có thể lặp lại), phổ biến như Array, Map, Set, String, Object

let colors = ['red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink'];

for (let color of colors) {
    console.log(`The color is ${color}`);
}   
console.log("=================================");

let userName= 'Trung Quan Dev - Mobile Developer';
for (let char of userName) {
    console.log(`The char is ${char}`);
}
console.log("=================================");   