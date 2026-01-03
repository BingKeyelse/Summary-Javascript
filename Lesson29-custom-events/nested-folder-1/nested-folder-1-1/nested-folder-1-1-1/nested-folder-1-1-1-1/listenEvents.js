/**
 * Nội dung bài học:
 * 1. Custom Event là gì?
 * 2. Cách tạo và Dispatch( gửi hay phát) một Custom Event
 * 3. Truyền dữ liệu vào Custom Event
 * 4. Ứng dụng thực tế cảu Custom Event
 */

document.addEventListener('user:callToNestedEvent', (event) => {
    console.log('User callToNestedEvent > Đã lắng nghe sự kiện từ nested folder/file với data nhận dược là: ', event.detail.username)
})  