/**
 * Có khá nhiều Methods - Phương thức khi xử lý dữ liệu Object trong Javascript
 * Dưới đây chúng ta tập chung và những phương thức quan trọng và được dùng nhiều nhất trong thực tế mà có thể bạn chưa biết
 * Phần 2: freeze(), isFrozen(), seal(), isSealed(), is(), hasOwn(), groupBy()
 */

// Object.freeze(): đóng bằng một đối tượng, nghĩa là không cho phép thêm, sửa, xóa các thuộc tính cảu đối tượng đó.
const obj1 = { a: 1, b: 2 };
Object.freeze(obj1);
// 3 trường hợp sửa xóa dưới đây đều không có tác dụng
obj1.c = 4; // thêm
obj1.a = 3; // sửa
delete obj1.b; // xóa
console.log('Object.freeze() -> obj1: ', obj1); // => { a: 3, b: 2 }
console.log("=================================");

// Object.isFrozen(): kiểm tra xem một đối tượng đã được đóng bằng Object.freeze() hay không
const obj2 = { a: 1, b: 2 };
console.log('Object.isFrozen() -> obj2: ', Object.isFrozen(obj2)); // false
Object.freeze(obj2);
console.log('Object.isFrozen() -> obj2: ', Object.isFrozen(obj2)); // true
console.log("=================================");

// Object.seal(): niêm phong lại một đối tượng, không cho phép thêm hoặc xóa các thuộc tính, nhưng vẫn cho phép sửa đổi các giá trị object
const obj3 = { a: 1, b: 2 };
Object.seal(obj3);
obj3.c = 4; // thêm -> không
obj3.a = 3; // sửa -> ok
delete obj3.b; // xóa -> không
console.log('Object.seal() -> obj3: ', obj3); // => { a: 3, b: 2 }
console.log("=================================");

// Object.isSealed(): kiểm tra xem một đối tượng đã được niêm phong lại hay không
const obj4 = { a: 1, b: 2 };
console.log('Object.isSealed() -> obj4: ', Object.isSealed(obj4)); // false
Object.seal(obj4);
console.log('Object.isSealed() -> obj4: ', Object.isSealed(obj4)); // true
console.log("=================================");

// Object.is(): so sánh xem hai giá trị có giống nhau hay không
//- Tương tự như toán tử === tuy nhiên sẽ có một số khác biệt trong việc so sánh NaN và ( -0 với +0)
console.log ('Object.is(17,17): ', Object.is(17, 17)); // true
console.log ('Object.is("17","17"): ', Object.is("17", "17")); // true
console.log ('Object.is(null,undefined): ', Object.is(null, undefined)); // false

console.log ('Object.is(NaN,NaN): ', Object.is(NaN, NaN)); // true
console.log ('NaN===NaN: ', NaN === NaN); // false
console.log ('NaN.toString() === NaN.toString(): ', NaN.toString() === NaN.toString()); // true

console.log ('Object.is(0,-0): ', Object.is(0, -0)); // false
console.log ('0===-0: ', 0 === -0); //true
console.log("=================================");

// Object.hasOwn(): kiểm tra xem một đối tượng có chứa một thuộc tính cụ thể hay không
const obj5 = {name : 'Trung Quan Dev', age:30};
console.log('Object.hasOwn() -> obj3: ', Object.hasOwn(obj5, 'name')); // true
console.log('Object.hasOwn() -> obj3: ', Object.hasOwn(obj5, 'hobby')); // false
console.log("=================================");

// Object.groupBy(): sử dụng để nhóm các gái trị trong một đối tượng dựa trên một tiêu chí cụ thể.
// - Lưu ý: Object.groupBy() mới xuất hiện, cụ thể từ tháng 3 năm 2024 nó mới chỉ hoạt đọng trên một 
// số trình duyệt phổ biến đã update phiên bản mới nhất. Hoặc môi trường Nodejs từ version v22.x.x trở lên
// Chi tiết https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy
// Node version: https://github.com/nodejs/node/tags
// Object destructuring: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment
const inventories = [
    { name: 'asparagus', type: 'vegetable', quantity: 5},
    { name: 'banana', type: 'fruit', quantity: 0},
    { name: 'goat', type: 'meat', quantity: 23},
    { name: 'cherries', type: 'fruit', quantity: 5},
    { name: 'fish', type: 'meat', quantity: 22},
];
// Test thử trên trình duyệt mới nhất theo hướng dẫn trong video của mình. Hoặc Nodejs version >= v22.x.x
const groupByResult = Object.groupBy(inventories, ({type}) => type); // này là kiểu object destructuring
// const groupByResult = Object.groupBy(inventories, (item) => item.type );
console.log('Object.groupBy(inventories, ({type}) => type): ', groupByResult);
console.log("=================================");
