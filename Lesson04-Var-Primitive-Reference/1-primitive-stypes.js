// Nhóm các kiểu dữ liệu nguyên thủy - Primitive Types - nguyên thủy

// Các giá trị nguyên thủy được lưu trữ trực tiếp trong các ngăn xếp (stack)
// Khi một giá trị nguyên thủy được gán cho một biến, giá trị này không thể thay đổi
// Khi thay điểm gia trị của biến, một bản sao độc lập của giá trị đó sẽ được tạo ra 
// Primitive Types bao gồm các loại bổ phiến như sau

// Number: đại diện cho các số, bao gồm cả số nguyên dương, số thập phân, số nguyên tối đa, số nguyên số dương
let age = 20;
let product = 100;
console.log('age: ', age);
console.log('product: ', product);  
console.log("type of age: ", typeof age);

console.log("=================================");

// String: đại diện cho các chuỗi ký tự, bao gồm các chuỗi, chuỗi ngẫu nhiên, chuỗi đầu vào, chuỗi ngẫu nhiên đầu vào
let userName = 'Trung Quan Dev';
console.log('userName: ', userName);
console.log("type of userName: ", typeof userName);
console.log("=================================");


// Boolean: đại diện cho các giá trị true, false
let isAvailable = true;
console.log('isAvailable: ', isAvailable);
console.log("type of isAvailable: ", typeof isAvailable);
console.log("=================================");


// Null: đại diện cho các giá trị null, giá trị 'rỗng' hay ''không có gì cả'
let nullValue = null;
console.log('nullValue: ', nullValue);
console.log("type of nullValue: ", typeof nullValue);   
console.log("typeof is Null: ",nullValue === null);
console.log("=================================");

// Undefined: đại diện cho các giá trị undefined, giá trị không xác định, chưa được gán giá trị
let undefinedValue;
console.log('undefinedValue: ', undefinedValue);
console.log("type of undefinedValue: ", typeof undefinedValue);   
console.log("typeof is Undefined: ",undefinedValue === undefined);
console.log("=================================");

// Symbol: đại diện cho một giá trị Unique, đọc nhất và bất biến thường được sử dụng làm khóa hoặc id cho các đối tượng -- Object
// Xuất hiện từ ES6 ( ECMAScript 2015 ): giá trị độc nhất và bất biến
let uniqueId = Symbol('id-7025-xya-kmm');
console.log('uniqueId: ', uniqueId);
console.log("type of uniqueId: ", typeof uniqueId);   
console.log("=================================");

// BigInt: đại diện cho các số nguyên lớn, bao gồm các số nguyên lớn của JavaScript
let bigNumber = BigInt(1004213246541321);
let bigNumber2= 1202345534234234n;
console.log('bigNumber: ', bigNumber);
console.log('bigNumber2: ', bigNumber2);
console.log("type of bigNumber: ", typeof bigNumber);   
console.log("type of bigNumber2: ", typeof bigNumber2);   
console.log("=================================");