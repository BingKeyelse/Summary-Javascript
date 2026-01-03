/**
 * javascript cung cấp cho chúng ta một đói tượng Build-in ( tích hợp sẵn) là Date để làm việc với ngày tháng và
 * thời gian
 * Đối tượng Date này có thể thao tác rất nhiều với thời gian, ví dụ: tạo, định dạng ngày tháng, thực hiện các phép toán với 
 * thời gian ...vv
 */

// Phần 1: Có khá nhiều cách để khởi tạo một đối tượng Date trong Javascript với sự khác nhau như sau:
// Cách 1: Không có tham số: tạo đối tượng Date với ngày và thời gian tại thời điểm hiện tại
const now = new Date();
console.log( 'type of now: ', typeof now); // object
console.log('now Object: ', now); // 2023-03-01T05:00:00.000Z
console.log('now String: ', now.toLocaleString()); // 1/1/2023, 12:00:00 AM
console.log("=================================");

// Cách 2: Với chuỗi ngày tháng (ISO hoặc các định dạng khác):
const specificDate = new Date('2024-11-07 17:17:00');
console.log('specificDate Object: ', specificDate.toLocaleString()); // 7/11/2024, 5:17:00 PM\
console.log("=================================");

// Cách 3: với năm, tháng, ngày, giờ và giây
const specificDate2 = new Date(2024, 11, 7, 17, 17, 0);
console.log('specificDate2 Object: ', specificDate2.toLocaleString()); // 7/11/2024, 5:17:00 PM // Lưu ý tháng chạy từ 0 đến 11
console.log("=================================");

// Cách 4: Dùng thời gian (timestamp) hiện tại: số mili giây từ thời điểm đầu tiên được định nghĩa là Thursday, 1 January 1970 00:00:00 UTC
const specificDate3 = new Date(1766797770110);
console.log('specificDate3 Object: ', specificDate3.toLocaleString()); // 1/1/2023, 12:00:00 AM
console.log("=================================");

console.log(Date.now()); // 1672531200000
console.log("=================================");


// Phần 2: Cách lấy từng phần thời gian dữ liệu cụ thể từ một đối tượng Date
const currentDate = new Date();
console.log('currentDate.getFullYear(): ', currentDate.getFullYear()); // year
console.log('currentDate.getMonth(): ', currentDate.getMonth()); // month (0 - 11)
console.log('currentDate.getDate(): ', currentDate.getDate()); // day of month (1 - 31)
console.log('currentDate.getDay(): ', currentDate.getDay()); // day of week (0 - 6)

console.log('currentDate.getHours(): ', currentDate.getHours()); // hours (0 - 23)
console.log('currentDate.getMinutes(): ', currentDate.getMinutes()); // minutes (0 - 59)
console.log('currentDate.getSeconds(): ', currentDate.getSeconds()); // seconds (0 - 59)
console.log('currentDate.getMilliseconds(): ', currentDate.getMilliseconds()); // milliseconds (0 - 999)

console.log('Before update curentDate: ', currentDate.toLocaleString()); // 1/1/2023, 12:00:00 AM
console.log("=================================");

// Phần 3: Cập nhập lại các thành phần của đối tượng Date
currentDate.setFullYear(2026);

currentDate.setMonth(0); // Update month
currentDate.setDate(1); // Update date
currentDate.setHours(12); //Update hours
currentDate.setMinutes(0); // Update minutes
currentDate.setSeconds(0); // Update second              

console.log('After update curentDate: ', currentDate.toLocaleString()); // 1/1/2025, 12:00:00 AM

// Phần 4: Tính toán ngày tháng với Date
// Ví dụ 1: tính khoảng cách giữa 2 ngày
const startDate = new Date('2023-01-01');
const endDate = new Date('2023-01-07');
const difference = endDate - startDate;
console.log('difference: ', difference); // 2629745999  
const diffDays= Math.ceil(difference / (1000 * 60 * 60 * 24));
console.log('diffDays: ', diffDays); // 365
console.log("=================================");

// Ví dụ 2: Thêm hoặc bớt khoảng thời gian
const date = new Date('2023-01-01');
date.setDate(date.getDate() + 5); // Add 5 days
console.log('date.toLocaleString(): ', date.toLocaleString()); // 1/6/2023, 12:00:00 AM
console.log("=================================");

// Phần 5: ĐỊnh dạng dữ liệu Object Data thành chuỗi String
const formatDate = new Date();
// toISOString(): định dạng dữ liệu thành chuỗi string theo chuẩn ISO 8601
console.log('formatDate.toLocaleString(): ', formatDate.toLocaleString()); // 1/1/2023, 12:00:00 AM
console.log('formatDate.toISOString(): ', formatDate.toISOString()); // 2023-03-01T05:00:00.000Z use in backend
console.log("=================================");

// toLocaleDateString(): định dạng dữ liệu thành chuỗi string theo chuẩn ngày tháng
console.log('toLocaleDateString(): ', formatDate.toLocaleDateString()); // 1/1/2023
console.log("toLocaleTimeString(): ", formatDate.toLocaleTimeString()); // 12:00:00 AM
console.log("=================================");

// toDateString() và toTimeString() trả về ngày hoặc thời gian theo định dạng ngắn gọn
console.log('toDateString(): ', formatDate.toDateString()); // 1/1/2023 
console.log('toTimeString(): ', formatDate.toTimeString()); // 12:00:00 AM
console.log("=================================");