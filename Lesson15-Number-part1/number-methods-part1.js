// Có khá nhiều methods - Phương thức xử lý số - dữ liệu Number trong JavaScript
/**
 * Dưới đây chúng ta sẽ tập chung vào những phương thức quan trọng và được dùng nhiều trong thực tế mà có thể bạn chưa biết
 * Phần 1: toFixed(), toPrecision(), toString(radix), isFinite(), Number.isInteger(), Number.isSafeInteger(), Number.NaN(), isNaN()
 */

// toFixed: Làm tròn một số theo số lượng chữ số thập phân được chỉ định. Kết quả trả về là String và sẽ làm tròn lên như trong
// toán học
const num1 = 3.125456789;
const fixedNum = num1.toFixed(2); // giữ lại 2 chữ số thập phân sau dấu thập phân
console.log('num1.toFixed(2): ', fixedNum); 
console.log("fixedNum type: ", typeof fixedNum);
console.log("=================================");

// toPrecision: Làm tròn một số theo số lượng chữ số chỉ định trước( bao gồm phần số nguyên và thập phân)
const num2 = 123.456;
const precisionNum = num2.toPrecision(4); // làm tròn số với 4 chữ số bao gồm cả trước phần thập phân
console.log('num2.toPrecision(2): ', precisionNum); 
console.log("precisionNum type: ", typeof precisionNum);
console.log("=================================");

// toString(radix): chuyển đổi một số thành chuỗi các cơ số (redix) được chỉ định trước
// Danh sách các hệ đếm(cơ số) trong toán học : https://vi.wikipedia.org/wiki/Danh_s%C3%A1ch_h%E1%BB%87_%C4%91%E1%BA%BFm
const num3 = 255;
const binaryNum = num3.toString(2); // chuyển số thành chuỗi các cơ số binary
const hexNum = num3.toString(16); // chuyển số thành chuỗi các cơ số hex
console.log('num3.toString(2): ', binaryNum); 
console.log('num3.toString(16): ', hexNum);
console.log("binaryNum type: ", typeof binaryNum);
console.log("hexNum type: ", typeof hexNum);
console.log("=================================");

// isFinite: kiểm tra xem số là số hữu hạn hay không. Trả về True / False
console.log('isFinite(123): ', isFinite(123)); //True
console.log('isFinite(Infinity): ', isFinite(Infinity)); // False
console.log('isFinite(-Infinity): ', isFinite(-Infinity)); //False
console.log('isFinite("123): ', isFinite("123"));//True , tự chuyển thành số 
console.log('isFinite(NaN): ', isFinite(NaN)); //False
console.log("=================================");


// Number.isInteger: kiểm tra xem số là số nguyên hay không. Trả về True / False
console.log('Number.isInteger(123): ', Number.isInteger(123)); //True
console.log('Number.isInteger(123.456): ', Number.isInteger(123.456)); //False
console.log('Number.isInteger(Infinity): ', Number.isInteger(Infinity)); // False
console.log('Number.isInteger(-Infinity): ', Number.isInteger(-Infinity)); //False
console.log('Number.isInteger("123): ', Number.isInteger("123"));//False
console.log('Number.isInteger(NaN): ', Number.isInteger(NaN)); //False
console.log("=================================");


// Number.isSafeInteger: kiểm tra xem số là số nguyên và có thể được chuyển thành số nguyên. 
// Và so nguyên đó an toàn hay không -(2^53-1) và (2^53+1). Trả về True / False
console.log('Number.isSafeInteger(123): ', Number.isSafeInteger(123)); //True
console.log('Number.isSafeInteger(Math.pow(2, 53)): ', Number.isSafeInteger(Math.pow(2, 53))); //True
console.log('Number.isSafeInteger(123.456): ', Number.isSafeInteger(123.456)); // False
console.log('Number.isSafeInteger(4444444444444444444444444444444444): ', Number.isSafeInteger(4444444444444444444444444444444444)); // False
console.log('Number.isSafeInteger(-Infinity): ', Number.isSafeInteger(-Infinity)); //False
console.log('Number.isSafeInteger("123): ', Number.isSafeInteger("123"));//False
console.log("=================================");

// Number.NaN: trả về số NaN, 
console.log('Number.NaN: ', Number.NaN);
console.log("Number.NaN type: ", typeof Number.NaN);    
console.log('0/0: ', 0/0);  
console.log('parseInt("abc"): ', parseInt("abc"));
console.log('parseFloat("abc123"):' , parseFloat("abc123"));

console.log('Number.Nan === NaN: ', Number.NaN === NaN); //false vì Nan không thể bằng chính nó, không so sánh được
console.log('Number.Nan === NaN: ', NaN === NaN); //false vì Nan không thể bằng chính nó, không so sánh được
console.log('Nan.toString(): ', NaN.toString()); // có thể chuyển đổi được thành chuỗi NaN và có thể so sánh
console.log("=================================");

// isNaN: kiểm tra xem số là NaN hay không. Trả về True / False
console.log('isNaN(123): ', isNaN(123)); //False
console.log('isNaN(NaN): ', isNaN(NaN)); //True
console.log('isNaN(Infinity): ', isNaN(Infinity)); // False
console.log('isNaN(-Infinity): ', isNaN(-Infinity)); //False
console.log('isNaN("123): ', isNaN("123"));//False
console.log("=================================");
