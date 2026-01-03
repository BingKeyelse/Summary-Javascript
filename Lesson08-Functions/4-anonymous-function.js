// 4-Anonymous Function: hàm không có tên - Thường được sử dụng để làm đối số cho các hàm khác. ví dụ
// như trong các hàm xử lý sự kiện click, mouseover,... hoặc cách hàm gọi lại callback

setTimeout(function() {
    console.log('After 1 second show message');
}, 1000);

setTimeout(() => {
    console.log('After 1 second show message');
}, 1000);