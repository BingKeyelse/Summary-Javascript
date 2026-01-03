// Sự khác nhau về Scope - Phạm vi giữa let, const, var
// Scope được xác định bởi cặp dấu ngoặc vuông ( { } )

const testScope = () => {
    // Khai báo biến
    let name = 'Trung Quan Dev';
    const age = 20;
    var hobby = 'Coding';

    // Khai báo biến trong block scope
    {
        let name = 'Trung Quan Dev 01';
        const age = 21;
        var hobby = 'Coding 01';
    }

    console.log('name: ', name);
    console.log('age: ', age);
    console.log('hobby: ', hobby);
};

testScope();

// Kết luận
// Biến var và const có phạm vi trong một khối block scope, nghĩa là no chỉ tồn tại trong khối mã mà nó 
// được khai báo, không có phạm vi nào trong khối block khác

// Biến khai báo bằng var có 2 trường hợp
// * Phạm vi toàn cục nó được khải báo bên ngoài bất kỳ hàm nào( ngoài cùng của file)
//* Phạm vi cụ thể trong một hàm nếu nó dược khai báo bên trong một hàm. Điều này khiến cho var có scope lỏng lẻo
//  vậy nên thực tế hiejn tại chủ yếu chúng ta dùng const và let đẻ khai báo biến tránh các vấn đề liên quan với scope của var

