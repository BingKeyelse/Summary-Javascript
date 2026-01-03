// Method Function: hàm phương thức - là một hàm được định nghĩa/ khai báo bên trong đối tượng, được coi là một phương thức của đối tượng

// Nhớ lại lesson 04 reference-types.js

let obj = {
    name: 'Trung Quan Dev',
    age: 20,
    hobby: 'Coding',
    greet: function () {
        console.log('Hello World, I am ' + this.name + ' from the planet Earth');
        console.log(`Hello World, I am ${this.name} from the planet Earth`); // string literal
    },
    greetArrowFn: () => {
        console.log('Hello World, I am ' + this.name + ' from the planet Earth'); // điểm khác nhau - arrow function sẽ không có this
    }
};

obj.greet();
// console.log('obj.name: ', obj.name);
obj.greetArrowFn(); 