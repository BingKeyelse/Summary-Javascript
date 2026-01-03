/**
 * Nôi dung bài học:
 * 1. Hiểu câu chuyện lưu trữ dữ liệu phía client trong trình duyệt.
 * 2. Phân biệt 3 hình thức lưu trữ: LocalStorage, SessionStorage, Cookie
 * 3. Demo CRUD với LocalStorage, SessionStorage, Cookie
 * 4. Tổng kết ưu nhược điểm của từng loại/ khi nào thì sử dụng chúng
 */

/**
 * 1. Hiểu câu chuyện lưu trữ dữ liệu phía client trong trình duyệt.
 * Lưu trữ dữ liệu trong trình duyệt là cách để lưu trữ dữ liệu của người dùng trên các thiết bị của người dùng đó.
 * Mục đích > Vài ví dụ dễ hiểu:
 * - Giữ trạng thái đăng nhập của người dùng
 * - Giữ những các cài đặt của người dùng đó: theme, dark-light mode, i18m ngôn ngữ, giỏ hàng ...vv
 * - Nhiều trang web còn lưu các thông tin nhạy cảm hơn để theo dõi bạn và tối ưu quảng cáo =))
 * - Hoặc câu chuyện affiliate, trình duyệt lưu mã affiliate_code của bạn để xử lý tính năng commission
 * - Phần nào giảm sự phụ thuộc vào phía server => tối ưu tốc độ trải nghiệm người dùng.
 */

/**
 * 2. Phân biệt 3 hình thức lưu trữ: LocalStorage, SessionStorage, Cookie
 * LocalStorage: 
 * - Dung ượng: ~5MB - 10MB (tùy vào trình duyệt)
 * - Hết hạn: không bao giờ , chỉ mất khi bị xóa bằng tay từ user hoạc xóa từ code.
 * - Tự động gửi lên Back-end Server: không
 * -----------------------------------------------------------------------------
 * SessionStorage:
 * - Dung ượng: ~5MB 
 * - Hết hạn: Khi đóng tab của trình duyệt. Kiểu lưu trữ dạng phiên.
 * - Tự động gửi lên Back-end Server: không
 * -----------------------------------------------------------------------------
 * Cookie:
 * - Dung ượng: ~4kB
 * - Hết hạn: tùy theo giá trị expires do dev của chúng ta chỉ định.
 * - Tự động gửi lên Back-end Server: có ( gửi kèm tỏng mỗi request )
 */

/**
 * 3. Demo CRUD với LocalStorage, SessionStorage, Cookie
 */
/** ------------ */
/** LocalStorage: Dữ liệu dạng chuỗi(string) key-value */
// Create/ Update
localStorage.setItem('username', 'TrungQuanDev')
localStorage.setItem('username', 'TrungQuanDev01')
localStorage.setItem('role', 'admin')

// Get
console.log(localStorage.getItem('username'))

// Delete one item
localStorage.removeItem('username')
// Delete all items
localStorage.clear()

// Quan trọng: Trường hợp bạn muốn lưu trữ liệu dạng Json, rất phổ biến trong các trang web hiện đại.
const userJson = {
    username: 'TrungQuanDev',
    role: 'admin',
    age: 30,
}
// Khi lưu dữ liệu phải convert về dạng String
localStorage.setItem('user', JSON.stringify(userJson))

// Khi get dữ liệu ra thì convert về Json Object
const userJsonFromLocalStorage = JSON.parse(localStorage.getItem('user'))
console.log(userJsonFromLocalStorage)
console.log('userJsonFromLocalStorage type: ', typeof userJsonFromLocalStorage)

/** ------------ */
/** SessionStorage: tương tự với LocalStorage, nhưng dữ liệu chỉ được lưu trong một tab của trình duyệt */
const saveUsernameToSessionStorage = () => {
    const inputUsername = document.getElementById('session-username')
    const sessionUsername = inputUsername.value
    if (!sessionUsername)  return alert('Bạn chưa nhập username')

    // Lưu vào trong SessionStorage
    sessionStorage.setItem('sessionUsername', sessionUsername)
    console.log(sessionStorage.getItem('sessionUsername'))
    // => Khi đóng/ mở một tab mới , nếu chưa set dữ liệu thì sẽ chưa có trong sessionStorage

    // => Còn nếu dùng localStorage ở đây thì sẽ luôn có kể cả khi đóng mở tab mới
    // localStorage.setItem('sessionUsername', sessionUsername)
}

/** ------------ */
/** Cookie: Một đoạn dữ liệu string nhở( tối đa 4kB), tự động gửi lên server mỗi lần gửi request */
// Cú pháp cơ bản
document.cookie = 'username01=TrungQuanDev01'
document.cookie = 'username02=TrungQuanDev02'

// 2 cách set thời gian cho Cookie
/** Cách 1: Dùng 'expires' - ngày hết hạn cụ thể */
const date= new Date()
date.setDate(date.getDate() + 1) // hết hạn sau 1 ngày

/**
 * Cần chuyển object Date thành chuỗi ngày giờ theo một chuẩn UTC/GMT (giờ quốc tế UTC. Ví dụ (2026-01-03T10:35:36.000Z)
 * Do cookie được gửi kèm trong HTTP Header (Set-Cookie), và HTTP là giao thức quốc tế, Nếu bạn để giờ local tùy quốc gia
 * thì cookie có thể hết hạn sớm hơn hoặc muộn hơn tùy múi giờ.
 * Vì vậy cần đến giờ chuẩn UTC/GMT để mọi loại trình duyệt ở bất kì quốc gia nào trên thế giới đều hiểu chính xác thời điểm cookie hết hạn.
 */
const expires = date.toUTCString()
document.cookie = `theme=dark; expires=${expires}`

/** Cách 2: Dùng max-age thời gian sống tính bằng giây */
document.cookie = 'isAuthenticated=true; max-age=60' // hết hạn 60 giây

/**
 * Thuộc tính path(đường dẫn áp dụng) của Cookie, Ví dụ dễ hiểu:
 * Nếu path=/ , cookie có hiệu lực trên toàn trang web
 * Nếu path=/admin, cookie chỉ có hiệu lực và được gửi kèm trong các request có url bắt đầu bằng /admin
 */
document.cookie = 'isAuthenticatedAdmin=true; max-age=120; path=/Lesson32-localstorage-sessionstorage-cookie/admin'

/**
 * Lấy tất cả Cookie hiện có
 */
console.log(document.cookie)

/**
 * Xóa cookie: đặt thời gian sống của cookie về ngày trong quá khứ.
 * Cụ thể ngày default mặc định là: Thu, 01 Jan 1970 00:00:00 GMT
 */
document.cookie = 'isAuthenticated=true; max-age=Thu, 01 Jan 1970 00:00:00 GMT'

