// Trong javascript, đối tượng (object) là một loại dữ liệu linh hoạt và mạnh mẽ, cho phép lưu trữ và quản lý các 
// dữ liệu phức tạp. Đối tượng bao gồm các cặp key-value, . Mỗi khóa là một chuỗi string và giá trị có thể là bất kì kiểu dữ liệu
// nào  bao gồm cả các đối tượng khác (nested object)

// 2 cách tạo object với cú pháp object literal và từ khóa new Object

// cú pháp object literal
let developer = {
    name: 'Trung Quan Dev',
    age: 20,
    hobby: 'Coding',
    greet: function () {
        console.log(`Hello World, I am ${this.name} from the planet Earth`); // string literal
    },
    skills: ['JavaScript', 'react', 'node', 'express', 'mongodb', 'mysql'],
    position: {
        frontEnd:['react', 'vue', 'angular'],
        backEnd: ['node', 'express'],
        fullstack: true
    },
};
// 

console.log('developer: ', developer);

console.log("=================================");

// Từ khóa new Object
let developer2 = new Object();
developer2.name = 'Trung Quan Dev';
developer2.age = 20;
developer2.hobby = 'Coding';
developer2.greet = function () {
    console.log(`Hello World, I am ${this.name} from the planet Earth`); // string literal
};
developer2.skills = ['JavaScript', 'react', 'node', 'express', 'mongodb', 'mysql'];
developer2.position = {
    frontEnd:['react', 'vue', 'angular'],
    backEnd: ['node', 'express'],
    fullstack: true
};

console.log('developer2: ', developer2);
console.log("=================================");

// 2 cách để truy cập và thay đổi giá trị của object
console.log('developer.name: ', developer.name);
console.log('developer.name: ', developer['name']);

// Thêm, sửa, xóa thuộc tính
developer.gender = 'Male';

developer.age = 31;

delete developer.greet
console.log('developer: ', developer);
console.log("=================================");

// Lặp qua các thuộc tính của object: lesson 07 for-in.js
// Đối tượng chứa các thuộc tính là method function: lesson 08 method-function.js