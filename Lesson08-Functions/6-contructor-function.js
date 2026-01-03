// 5-Constructor Function: hàm khởi tạo - thường được kết hợp với từ khóa New để tạo ra đối tượng mới

function Developer(userName) {
    this.userName = userName;
    this.greet = function () {
        console.log(`Hello World, I am ${this.userName} from the planet Earth`);
    }
}

const TrungquanDevReal = new Developer('Trung Quan Dev (real)');
TrungquanDevReal.greet();

const TrungquanDevFake = new Developer('Trung Quan Dev (fake)');
TrungquanDevFake.greet();