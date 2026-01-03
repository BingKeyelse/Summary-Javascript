/**
 * Trong JavaScript, vòng lặp (loop) là một cấu trúc điều khiển dùng đẻ lặp lại đoạn code nhiều lần
 * Thường sử dụng khi cần thực hiện một hành đọng nhiều lần cho đến khi một điều kiện nào đó được thỏa mãn.
 * 
 */

// for: dùng khi muốn lặp lại một đoạn code khi điều kiện không còn đúng nữa

let i = 0;
while (i < 11) {
    console.log(`Count: ${i}`);
    i++;
}

console.log("=================================");

// reverse while: dùng khi muốn lặp lại một đoạn code khi điều kiện không còn đúng nữa

let a = 10;
while (a > 0) {
    console.log(`Count: ${a}`);
    a--;
}