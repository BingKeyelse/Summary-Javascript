/**
 * Những bài học liên tiếp về Bất đồng bộ trong Javascript (
    * Asynchronous, 
    * Callback(Callback Hell), 
    * Promise(Promise Hell), 
    * Async/Await, 
    * Event Loop)
 * Video 2o này sẽ tập chung vào khái niệm Async: bất đồng bộ trong Javascript
 * Giải thích cực kì dễ hiểu 
 */

// Bài toán đồng bộ là gì : Synchronous
console.log("Dòng 1 này chạy đầu tiên")
console.log("Dòng 2 này chạy sau dòng 1")
console.log("Dòng 3 này chạy sau dòng 2")

// Bài toán bất đồng bộ Asynchronous: đọc file dữ liệu và hiển thị dữ liệu của file ra ngoài.
// Trong thực tế sẽ cần phải tốn thời gian để hoàn thành tùy theo dung lượng file

// B1: Khởi tạo biến để lưu trữ dữ liệu sau khi file đọc xong
let fileData = null;
console.log('B1: Bắt đầu học file dữ liệu, dự kiến sẽ tốn 3s...')

// B2: Bắt đàu học file dữ liệu
console.log('B2: Giả lập đang đọc file dữ liệu, bắt đầu thực thi hàm readFileData...')

// B3: Khởi tạo một hàm readFileData có nhiệm vụ đọc file, giả lập sẽ tốn 3 giây ( thực tế sẽ còn tùy vào dung lượng file)
const readFileData = async () => {
    setTimeout(() => {
        console.log('B3: đọc file dữ liệu xong, gán dữ liệu vào biến fileData')
        fileData = 'Trung Quan Dev';
    }, 3000);
}

// B4: Thực thi hàm
readFileData()

// B5:In ra kết quả
console.log('B4: Kết thúc quá trình đọc file dữ liệu thành công với data nhận được là: ', fileData)  

