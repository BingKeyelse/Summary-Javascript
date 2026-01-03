console.log('DOM TrungQuanDev loaded');

/**
 * Nội dung bài học hôm nay:
 * 1. Thay đổi content của HTML
 * 2. Thao tác với thuộc tính (attribute) của HTML, ví dụ src, href, width, height, alt ...vv
 * 3. Thay đổi CSS của phần tử
 * 4. Thêm sửa xóa các phần tử
 */
const updateDom = () => {
    console.log('Update DOM');

    const username = document.getElementById('username');
    const skillListQuerySelectorAll = document.querySelectorAll('.skill');

    // 1. Thay đổi content của HTML
    username.innerHTML = 'TrungQuanDev Updated';
    skillListQuerySelectorAll.forEach(skill => skill.innerHTML = 'React Updated');

    //2. Thao tác với các thuộc tính (attribute) của HTML, ví dụ src, href, width, height, alt ...vv
    const profileImage= document.getElementById('profile-image');

    // Thay đổi thuộc tính src của thẻ Image
    profileImage.setAttribute('src', 'https://th.bing.com/th/id/OIP.Lh0n-qe81-UBeD02JT2FgQHaEK?w=318&h=180&c=7&r=0&o=7&pid=1.7&rm=3');

    // Lấy thuojc tính src của thẻ Image
    console.log('profileImage.getAttribute("src"): ', profileImage.getAttribute('src'));

    // Thay đổi thuộc tính href của thẻ a
    const blogOrYoutube = document.getElementById('trungquandev-blog-or-youtube');
    blogOrYoutube.innerHTML = 'Youtube TrungQuanDev';
    blogOrYoutube.setAttribute('href', 'https://youtube.com/@trungquandev');
    // Xóa thuộc tính target của thẻ a
    blogOrYoutube.removeAttribute('target');

    // 3. Thay đổi CSS của phần tử
    // Thay đổi trực tiếp thông qua style
    username.style.color = 'red';
    // username.style.fontSize = '30px';
    // username.style.fontWeight = 'bold';
    // username.style.display = 'none';
    skillListQuerySelectorAll.forEach(skill => skill.style.color = 'orange');

    // Ngoài ra có thể thay đổi / thêm / xóa class, từ đó style sẽ ăn theo class
    // username.classList.add('increase-font-size');
    // username.classList.remove('increase-font-size');

    // Tự chuyển đổi qua lại giữa thêm và xóa, nếu có rồi thì xóa chưa có thì thêm
    username.classList.toggle('increase-font-size');

    // 4. Thêm sửa xóa các phần tử
    // Tạo một div mới
    const newDiv= document.createElement('div');
    newDiv.innerHTML = 'TrungQuanDev New Div';

    // Thêm/ xóa phần tử div mới vào body hoặc vào một phần tử cha cụ thể đã có trước đó
    // document.body.appendChild(newDiv);
    // document.body.removeChild(newDiv);

    document.getElementById('parent-div').appendChild(newDiv);
    document.getElementById('parent-div').removeChild(newDiv);

    // Ngoài ra cũng có thể xóa trực tiếp phần tử luôn không cần thông qua thằng cha
    username.remove();
}

