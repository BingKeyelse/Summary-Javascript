const loginForm = document.getElementById('loginForm')

const emailInput = document.getElementById('email')
const passwordInput = document.getElementById('password')

const errEmail = document.querySelector('.error-email')
const errPassword = document.querySelector('.error-password')

// Validate dữ liệu khi user nhập kí tự vào ô input
emailInput.addEventListener('input', (event) => {
    const email = event.target.value
    if (!email.includes('@')) {
        errEmail.innerHTML = 'Email không hợp lệ'
    } else {
        errEmail.innerHTML = ''
    }
})

passwordInput.addEventListener('input', (event) => {
    const password = event.target.value
    if (password.length < 8) {
        errPassword.innerHTML = 'Password không hợp lệ'
    } else {
        errPassword.innerHTML = ''
    }
})

loginForm.addEventListener('submit', (event) => {
    event.preventDefault() // Ngăn behaviour mặc định reload lại trang
    
    // Lấy giá trị email và password từ form (lưu ý input phải có id tương ứng mới lấy theo cách này được)
    const email = loginForm.email.value
    const password = loginForm.password.value

    if (!email) {
        errEmail.innerHTML = 'Email là bắt buộc'
    }
    if (!password) {
        errPassword.innerHTML = 'Password là bắt buộc'
    }

    if (!email.includes('@') && password.length < 8) {
        return // không làm gì cả
    }

    alert('Bạn đã đăng nhập thành công!')
})
