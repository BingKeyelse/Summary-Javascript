// Nhóm các kiểu dữ liệu tham chiếu - Reference Types?

// Các giá trị tham chiếu không được lưu trữ trực tiếp trong ngăn xếp (stack), nó được lưu trữ trong một vùng nhớ đệm - hay nói cách 
// khác là sẽ tham chiếu đến địa chỉ của đối tượng trong Heap Memory
/**
 * Các giá trị tham chiếu có thể được thay đổi sau khi chúng tạo ra
 * Khi gán một đối tượng A và B, thì cẩ và b sẽ tham chiếu đén cùng một đối tượng , chứ khoong tạo ra bản sao độc lập riêng
 * Reference Types bao gồm các loại bổ sung như sau
*/

// Object (đối tượng): đjai diện cho một tập hợp các thuojc tính và phương thức
let develpoer = {
    name: 'Trung Quan Dev',
    age: 20,

    greet: function () {
        console.log('Hello World, I am ' + this.name + ' from the planet Earth');
        console.log(`Hello World, I am ${this.name} from the planet Earth`); // string literal
    }

};

develpoer.greet();
console.log('develpoer.name: ', develpoer.name);
console.log('develpoer.age: ', develpoer.age);
console.log("=================================");

// Array ( mảng): một loại đối tượng đặc biệt để lưu trữ danh sách các giá trị
let colors = ['red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink'];
console.log('colors: ', colors);
console.log('colors.length: ', colors.length);
console.log('colors[0]: ', colors[0]);
console.log('colors[1]: ', colors[1]);
console.log('colors[2]: ', colors[2]);
console.log('colors[3]: ', colors[3]);
console.log('colors[4]: ', colors[4]);
console.log('colors[5]: ', colors[5]);
console.log('colors[6]: ', colors[6]);
console.log("=================================");

// Function: đại diện cho các hàm xử lý, cũng được coi là một loại đối tượng đặc biệt
function weather(city) {
    console.log(`The weather in ${city} is really hot!`);
}
weather('New York');
console.log("=================================");