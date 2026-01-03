/**
 * Nội dung bài học:
 * 1. Custom Event là gì?
 * 2. Cách tạo và Dispatch( gửi hay phát) một Custom Event
 * 3. Truyền dữ liệu vào Custom Event
 * 4. Ứng dụng thực tế cảu Custom Event
 */

/**
 * 1. Custom Event là gì?
 * Như đã học ở cuối buổi trước, các sự kiện như click, keyup, scroll,... là trình duyệt định nghĩa cho chúng ta sử dụng.
 * Custom Event cho phép chúng ta tự định nghĩa một sự kiện mới, đặt tên tùy ý và dispatch - gửi nó
   đi bằng Javascript.
 */

/**
 * 2. Cách tạo và Dispatch( gửi hay phát) một Custom Event
 * Tạo custom event
 * Thêm sự kiện lắng nghe cho custom event
 * Dispatch custom event
 */

// Tạo custom event
const userLoggedInEvent = new CustomEvent('user:LoggedIn')

// Thêm sự kiện lắng nghe cho custom event
document.addEventListener('user:LoggedIn', () => {
    console.log('User logged in!')
})

// Dispatch custom event
document.dispatchEvent(userLoggedInEvent)

/**
 * 3. Truyền dữ liệu vào Custom Event
 * Custom Event hỗ trợ thuộc tính "detail" để chúng ta chứa dữ liệu (payload)
 */
const userLoggedWithData = new CustomEvent('user:LoggedInWithData', {
    detail: {
        username: 'TrungQuanDev',
        time: new Date().toLocaleTimeString('vi-VN')
    }
})

document.addEventListener('user:LoggedInWithData', (event) => {
    console.log('User LoggedInWithData > User đã đăng nhập thành công là: ', event.detail.username)
    console.log('User LoggedInWithData > Thời gian đăng nhập là: ', event.detail.time)
})

document.dispatchEvent(userLoggedWithData)

/**
 * 4. Ứng dụng thực tế cảu Custom Event
 * Dĩ nhiên đầu tiên có thể nhận thấy đó là khi cần một sự kiện mà mặc định trình duyệt không có, thì 
 * chúng ta cần phải tạo Custom Event.
 * Giao tiếp giữa các component đọc lập nằm ở những cấu trúc thư mực cách xa nhau, không cần phải import chéo vào nhau.
 * Gieo tiếp dữ các phần tử con và cha, giao tiếp giữa các file
 */

/**
 * Ví dụ dispatch một custom event và ở nested folder/filie lắng nghe nó.
 */
document.dispatchEvent(
    new CustomEvent('user:callToNestedEvent', {
        detail: { username: 'TrungQuanDev' }
    })
)

