console.log('DOM TrungQuanDev loaded');

// Truy cập đến phần tử theo ID: getElementById
const username = document.getElementById('username');

// Truy cập tới một phần tử đầu tiên khớp với Class name: querySelector
const firstSkillQuerySelector = document.querySelector('.skill');

// Truy cập tới nhiều phần tử có cùng Class Name bằng 2 cách khác nhau: querySelectorAll, getElementsByClassName
const skillListQuerySelectorAll = document.querySelectorAll('.skill');
const skillListByClassName = document.getElementsByClassName('skill');

// Truy cập tới nhiều phần tử có cùng Tag name: getElementsByTagName
const getAllDivTagName = document.getElementsByTagName('div');

console.log('userById: ', username);
console.log('firstSkillQuerySelector: ', firstSkillQuerySelector);
console.log('skillListQuerySelectorAll: ', skillListQuerySelectorAll);
console.log('skillListByClassName: ', skillListByClassName);    
console.log('getAllDivTagName: ', getAllDivTagName);

console.log('--------------------------------------')

// NodeList và HTMLCollection đều là danh sách các phần tử trong DOM được trả về khi truy cập tới nhiều phần tử từ 
// HTML thông qua Javascript. Giữa chúng nó có sự khsac nhau nhất định, đặc biệt là khi cần duyệt các phần tử.

// Loop NodeList: đùng được cả for of và forEach
for(const skill of skillListQuerySelectorAll) {
    console.log('skill > NodeList: ', skill);
}

//NodeList dùng trực tiếp được forEach để loop
skillListQuerySelectorAll.forEach(skill => console.log('skill > NodeList: ', skill));

// Loop HTMLCollection: dùng trực tiếp được forEach để loop và phải convert sang mảng bằng Array.from để dùng forEach
for(const skill of skillListByClassName) {
    console.log('skill > HTMLCollection: ', skill);
}

// HTML Collection không dùng được forEach trực tiếp mà phải convert trước sang mảng bằng Array.from
Array.from(skillListByClassName).forEach(skill => console.log('skill > HTMLCollection: ', skill));

console.log('--------------------------------------')