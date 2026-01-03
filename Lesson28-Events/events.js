/**
 * Nội dung bài học hôm nay:
 * 1. Event (sự kiện) là gì?
 * 2. Vòng đời của một Event
 * 3. Ba cách gắn Events chính
 * 4. Các Events phổ biến trong Javascript
 * 5. Log phân tích đối tượng Sự kiện(Event Object)
 * 6. Tổng kết
 */

/**
 * 1. Event (sự kiện) là gì?
 * Event( sự kiện) là những hành động hoặc tương tác mà người dùng thực hiện trên trang web( ví dụ: nhấp chuột, gõ
 * bàn phím, cuộn trang, tải trang ...vv)
 * Javascript sẽ lắng nghe các sự kiện này và phản hồi thông qua event handler.(hàm xử lý sự kiện).
 */

/**
 * 2. Vòng đời của một Event
 * Step 1: Người dùng thực hiện hành động (ví dụ: click chuột)
 * Step 2: Trình duyệt phát hiện sự kiện và gửi tín hiệu tới phần tử tương ứng
 * Step 3: Hàm xử lý sự kiện (event handler) được gọi để xử lý hành động.
 */

/**
 * 3. Ba cách gắn Events chính
 * - Cách 1: Viết sự kiện trực tiếp trong HTML (như phần số 2 ở trên).
 * - Cách 2: Gắn sự kiện qua Javascript.
 * - Cách 3: Dùng addEventListener.
 */
const btn = document.querySelector('.myBtn');
if (btn) {
    // btn.onclick = () => {
    //     alert('Bạn vừa click vào tôi button 02!')
    // }

    btn.addEventListener('click', () => {
        alert('Bạn vừa click vào tôi button 02!')
    })  
}

/**
 * 4. Các Events phổ biến trong Javascript
 */

/**
 * ---Chuột---
 * click: nhấn chuột trái vào phần tử
 * dblclick: nhấn đúp chuột
 * mouseover: rê chuột vào phần tử
 * mouseout: rê chuột ra khỏi phần tử
 * mousedown: giữ nút chuột xuống
 * mouseup: nhả nút chuột ra
 */
const box = document.querySelector('.box');
if (box) {
    box.addEventListener('mouseover', () => {
        box.style.backgroundColor = 'lightblue'
    }) 

    box.addEventListener('mouseout', () => {
        box.style.backgroundColor = 'lightcoral'
    })
}

/**
 * --- Bàn phím ---
 * keydown: nhấn phím bàn phím
 * keyup: nhả phím bàn phím
 */
document.addEventListener('keydown', (event) => {
    console.log(`Bạn vừa bấm phím ${event.key}`);
})

/**
 * ---Form---
 * submit: Khi form được gửi
 * change: khi giá trị input thay đổi
 * focus: Khi phần tử được chọn(focus vào)
 * blur: Khi phần tử mất focus(focus ra khỏi)
 */
const myForm = document.querySelector('.myForm')
if (myForm) {
    myForm.addEventListener('submit', (event) => {
        event.preventDefault() // Ngăn behaviour mặc định reload lại trang
        alert('Bạn đã gửi form thành công!')
    })
}

/**
 * ---Page & Document---
 * resize: Khi thay đổi kích thước cửa sổ trình duyệt
 * scroll: Khi người dùng cuộn trang
 * load: Khi trang hoặc tài nguyên được tải xong
 */
window.addEventListener('scroll', () => {
    console.log('Bạn đang cuộn trang');
})

// 5. Log phân tích đối tượng Sự kiện(Event Object)
/**
 *  Khi sự kiên xảy ra, Javascript tự động tạo ra một đối tượng event chứa thông tin chi tiết về sự kiện đó (vị trí chuột,
 * phím bấm, phần tử địch ....vv)
 */
document.addEventListener('click', (event) => {
    console.log('Sự kiện click: ', event)
    console.log('Kiếu sự kiện click xảy ra tại: ', event.type)
    console.log('Sự kiện click xảy ra tại: ', event.target)
})

/**
 * 6. Tổng kết
 * Event có thể coi là một 'công cụ' cực kì mạnh mẽ trong lập trình Web, và tính ứng dụng của nó rất là cao,
 * như các bạn thấy đấy, hầu heestmoji hành động tương tác của user trên trang web đều được xử lý bởi event handler
 * . Từ đó có thể phát triển nhiều tính năng trên web.
 * Ví dụ thêm một sự thật thú vụ là khi các bạn lướt web nói chung, mọi hành động của bạn đều được ghi dấu lại, 
 * từ đó nên tảng kiếm ra tiền này, tối ưu quảng cáo đến cho mấy bạn...vv
 * Thực tế một trong rất nhiều câu chuyện kiếm tiền từ lập trình =)) 
 */
