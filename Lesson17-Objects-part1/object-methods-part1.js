/**
 * Có khá nhiều Methods- Phương thức xử lý dữ liệu Object trong Javascript
 * Dưới đây chúng ta tập chung và những phương thức quan trọng và được dùng nhiều nhất trong thực tế mà có thể bạn chưa biết
 * Phần 1: creat(), assign(), defineProperty(), defineProperties(), keys(), values(), entries(), fromEntries()
 */

// Object.create(): tạo ra một đói tượng mới dựa trên một đối tượng cho trước làm nguyên mẫu - prototype
const person = {
    greet() {
        console.log('Hello World');
    }
};

const trungquandev = Object.create(person); // tạo ra một đối tượng mới trungquandev với person là prototype . Vì
// vậy, trungquandev sẽ kế thừa phương greet() từ person
trungquandev.name = 'Trung Quan Dev lap trinh vien';

trungquandev.greet(); // => Hello World
console.log('trungquandev.name: ', trungquandev.name); // => Trung Quan Dev lap trinh vien
console.log("=================================");

// Object.assign(): sao chép tất cả các thuộc tính của một hoặc nhiều đối tượng nguồn ban đầu vào đối tượng đích.
// Kết quả trả về đối tượng đích
// - Nếu một thuộc tính đã tồn tại trong đối tượng đích thì nó sẽ bị ghi đề lên
// - Phương thức này sẽ làm thay đổi đối tượng đích, không làm thay đổi đối tượng nguồn
const targetObj = { a: 1, b: 2 };
const originalObj = { b: 4, c: 5 };
const result = Object.assign(targetObj, originalObj);
console.log('Object.assign() -> result: ', result); // => { a: 1, b: 4, c: 5 }
console.log("Object.assign() -> originalObj: ", originalObj); // => { b: 4, c: 5 } - đối tượng nguồn không bị thay đổi
console.log('Object.assign() -> targetObj: ', targetObj); // => { a: 1, b: 4, c: 5 } - đối tượng đích đã bị thay đổi
console.log("=================================");

// Object.defineProperty(): thêm hoặc sửa đổi 'Một' thuojc tính trên một đối tượng, và có thể kiểm soát chính xác hành vi của thuộc tính đó
const obj1= {};
Object.defineProperty(obj1, 'name', {
    value: 'Trung Quan Dev',
    writable: false,// không cho phép thay đổi giá trị
});
console.log('Object.defineProperty(): ', obj1.name); // "TrungQuanDev"
obj1.name = 'Một lập trình viên';// khong có tác dụng vì writable là false
console.log('Object.defineProperty(): ', obj1.name); // "Một lập trình viên"
console.log("=================================");


// Object.defineProperties(): thêm hoặc sửa đổi nhiều thuộc tính trên một đối tượng cùng lúc, 
// và có thể kiểm soát chính xác hành vi của thuộc tính đó
const obj2 = {};
Object.defineProperties(obj2, {
    firstName: {
        value: 'Quan',
        writable: true,// không cho phép thay đổi giá trị
    },
    lastName: {
        value: 'Dev',    
        writable: false,// không cho phép thay đổi giá trị      
    }
});
console.log('Object.defineProperties(): ', obj2.firstName); // "Quan"
console.log('Object.defineProperties(): ', obj2.lastName); // "Dev"
obj2.firstName = 'Trung Quan';
obj2.lastName = 'Developer';
console.log('Object.defineProperties(): ', obj2.firstName); // "Trung Quan"
console.log('Object.defineProperties(): ', obj2.lastName); // "Dev"
console.log("=================================");

// Object.keys(): lấy tất cả các thuộc tính của một đối tượng và trả vể một mảng array
const obj3 = {a: 1, b: 2, c: 3};
console.log('Object.keys(): ', Object.keys(obj3)); // ["a", "b", "c"]
console.log("=================================");


// Object.values(): lấy tất cả các giá trị của một đối tượng và trả về một mảng array
const obj4 = {a: 1, b: 2, c: 3};
console.log('Object.values(): ', Object.values(obj4)); // [1, 2, 3]
console.log("=================================");

// Object.entries(): trả về một mảng gồm các cặp key-value của một đối tượng cảu các thuộc tính của một đối tượng
const obj5 = {a: 1, b: 2, c: 3};
console.log('Object.entries(): ', Object.entries(obj5)); // [["a", 1], ["b", 2], ["c", 3]]
console.log("=================================");

// Object.fromEntries(): tạo ra một đối tượng mới dựa trên một mảng array của các cặp key-value ( ngược lại của Object.entries() )
const entries = [['a', 1], ['b', 2], ['c', 3]];
console.log('Object.fromEntries(): ', Object.fromEntries(entries)); // {a: 1, b: 2, c: 3}
console.log("=================================");



