// Có khá nhiều methods - Phương thức xử lý mảng dữ liệu trong JavaScript
/**
 * Dưới đây chúng ta sẽ tập chung vào những phướng thức quan trọng và được dùng nhiều trong thực tế
 * Phần 1: push, pop, shift, unshift, forEach, map, filter, find, reduce, some
 * Phần 2: concat, slicce, splice, every, findIndex, toString, join
 */

// concat dùng để nối 2 hay nhiều mảng lại với nhau. Không làm thay đổi mảng gốc mà trả lại về một mảng mới 
// chứa tất cả các phần tử được nối
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const concatArr = arr1.concat(arr2);
console.log('concatArr: ', concatArr);
console.log("=================================");   

// slice(): trả về một mảng con của mảng ban đầu từ vị trí startIndex đến vị trí endIndex( không bao gồm endIndex)
// Không làm thay đổi mang gốc mà trả lại về một mảng mới
const arr3 = [1, 2, 3, 4, 5, 6];
const sliceArr = arr3.slice(1, 4);
console.log('sliceArr: ', sliceArr);
console.log("=================================");

//splice(): dùng để thay đổi nội dung của mảng bằng cách xóa, thay thế và thêm các phần tử mới. Sẽ làm thay đổi
// mảng gốc ban đầu
const arr4 = [1, 2, 3, 4, 5, 6];
const spliceArr = arr4.splice(2, 3, 'a', 'b', 'c');// bắt đầu từ vị trí 2, xóa 3 phần tử và thêm 3 phần tử mới a b c
console.log('spliceArr: ', spliceArr); // kết quả 3 4 5
console.log('arr4: ', arr4); // kết quả 1 2 3 a b c 6
console.log("=================================");

// every(): kiểm tra xem tất cả các phần tử trong mảng có thỏa mãn điều kiện của hàm callback hay không, trả về True
// nếu tất cả đều thỏa mãn, ngược lại false
const arr5 = [1, 2, 3, 4, 5, 6];
// const allPositive = arr5.every( (number) => {
//     return number > 0;
// });
// console.log('everyArr: ', allPositive); // kết quả true
// console.log("=================================");

// Cách ngắn hơn
const allPositive = arr5.every(number => number > 0);
console.log('everyArr: ', allPositive); // kết quả true
console.log("=================================");

// findIndex(): trả về chỉ số Index của phần tử đầu tiên trong mảng thoải mãn điều kiện của hàm callback. Nếu không có 
// phần tử nào thỏa mãn điều kiện thì trả về -1
const arr6 = [1, 2, 3, 4, 5, 6];
const findIndex = arr6.findIndex(number => number > 3);
console.log('findIndex: ', findIndex); // kết quả 2
console.log("=================================");

// toString(): nối tất cả các phần tử trong mảng thành một chuỗi string
const arr7 = [1, 2, 3, 4, 5, 6];
const toStringResult = arr7.toString();
console.log('toString: ', toStringResult); // kết quả "1,2,3,4,5,6"
console.log("toString type: ", typeof toStringResult); // kết quả string
console.log("=================================");   

// join(): Nối tất cả các phần tử trong mảng thành một chuỗi string( khác với toString() ở điểm có thể chỉ định thêm dấu phân cách)
const arr8 = [1, 2, 3, 4, 5, 6];
const joinResult = arr8.join(' - ');
console.log('joinResult: ', joinResult); // kết quả "1,2,3,4,5,6"
console.log("joinResult type: ", typeof joinResult); // kết quả string  
console.log("=================================");