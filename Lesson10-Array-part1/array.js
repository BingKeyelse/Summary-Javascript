/**
 * Trong javscript, mảng (array) là một kiểu dữ liệu dùng để lưu trữ danh sách các giá trị.
 * Các giá trị trong mảng có thể là bất kỳ kiểu dữ liệu nào, number, string, object, thậm chí là các mảng khác.
 *  Mảng trong javascript có các chỉ số và bắt đầu từ số 0
 */

let arr = [1, 2, 3, 4, 5];
console.log('arr: ', arr);

// Truy cập phần tử của mảng
console.log('arr[0]: ', arr[0]);
console.log('arr[-1]: ', arr[arr.length - 1]);

// Mảng có thể chứa bất kì kiểu dữ liệu nào
let  mixedArr = [1, 'hello', true, null, undefined, {name: 'Trung Quan Dev'}, [1, 2, 3]];
console.log('mixedArr: ', mixedArr);
