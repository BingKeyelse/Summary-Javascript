/**
 * Trong JavaScript, vòng lặp (loop) là một cấu trúc điều khiển dùng đẻ lặp lại đoạn code nhiều lần
 * Thường sử dụng khi cần thực hiện một hành đọng nhiều lần cho đến khi một điều kiện nào đó được thỏa mãn.
 * 
 */

// for...in: lặp qua các thuộc tính của một object

let obj = {
    name: 'Trung Quan Dev',
    age: 20,
    hobby: 'Coding'
};

for (let key in obj) {
    console.log(`${key}: ${obj[key]}`);
}
