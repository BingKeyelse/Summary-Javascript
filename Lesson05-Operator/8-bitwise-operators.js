// Bitwise Operators là toán tử bit để dùng trong các hệ nhị phân bit

let x = 5; // 0101 ( hệ nhị phân bit)
let y = 3; // 0011 ( hệ nhị phân bit)

console.log('x & y: ', x & y); // AND 
console.log('x | y: ', x | y); // OR
console.log('x ^ y: ', x ^ y); // XOR
console.log('~x: ', ~x); // NOT
console.log('x << 1: ', x << 1); // LEFT SHIFT
console.log('x >> 1: ', x >> 1); // RIGHT SHIFT

// Cì làm việc trực tiếp trên các bit cua dữ liệu nên toán tử bitwise có thể thực hiện các phép toán nhanh hơn so với
// các phép toán số ọc thông thường 

// Ứng dụng nhiều trong các lĩnh vực đòi hỏi hiệu suất cao như trò chơi, xử lý đồ họa, lập tình hệ thống...