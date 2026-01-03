/**
 * Nội dung bài học:
 * 1. Vấn đề trước khi có ES6 Module
 * 2. ES6 Module là gì?
 * 3. Ưu điểm của ES6 Module
 * 4. Cách sử dụng ES6 Module và Import/ Export trong trình duyệt
 */

/**
 * 1. Vấn đề trước khi có ES6 Module
 * Nhớ lại câu chuyện cần nhúng script đúng thứ tự ở bài số 29
 * Và giả sử nếu nhiều file script cùng có những tên biến, tên hàm global giống nhau => gây ra xung đột
 * trong một dự án lớn
 * - Ví dụ dễ hiểu: ultils-01.js, ultils-02.js
 */

// Lúc này hàm showUtilsMessage  của ultils-02,js đã âm thầm ghi đè hàm showUtilsMessage của ultils-01.js
showUtilsMessage('File trungquandev.js > Đây là message ví dụ')

/**
 * 2. ES6 Module là gì?
 * - Mỗi file code sẽ là một module đọc lập ( có scope riêng)
 * - Có thể import/export các biến, function, class, object giữa các module.
 * - Chỉ chạy trong môi trường hỗ trợ ES Modules ( các trình duyệt hiện đại đều hỗ trợ rồi, hoặc làm việc với 
 * Node.js thì khai báo "type": "module" trong package.json )
 */

/**
 * 3. Ưu điểm của ES6 Module
 * - Không bị lệ thuộc thứ tự file JS khi laod trang web
 * - Không bị conflict như ví dụ ở học phần 1 phía trên
 * - Dễ dàng tái sử dụng lại code
 * - Dễ dàng bảo trì/ tách biệt code
 */

console.log("--------------------------------------")

/**
 * 4. Cách sử dụng ES6 Module và Import/ Export trong trình duyệt
 * - Nếu import cùng một module nhiều lần, nó chỉ chạy 1 lần duy nhất, kết quả sẽ được cache lại.
 * - Lưu ý import/export chỉ hoạt động ở top-level ( không được viết trong if, for, while,...vv hay trong function )
 */

import * as Helper01 from './helper-01.js'
import * as Helper02 from './helper-02.js'
Helper01.showHelperMessage('File trungquandev.js helper-01 > Đây là message ví dụ')
Helper02.showHelperMessage('File trungquandev.js helper-02 > Đây là message ví dụ')

// Import nhiều này sẽ bị lỗi do trùng tên
// import { showHelperMessage} from './helper-01.js'
// import { showHelperMessage} from './helper-01.js'

import { showHelperMessage as showHelperMessage01 } from './helper-01.js'
import { showHelperMessage as showHelperMessage02 } from './helper-02.js'
showHelperMessage01('File trungquandev.js helper-01 > Đây là message ví dụ')
showHelperMessage02('File trungquandev.js helper-02 > Đây là message ví dụ')
