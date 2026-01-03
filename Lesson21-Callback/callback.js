/**
 * Những bài học liên tiếp về Bất đồng bộ trong Javascript (
    * Asynchronous, 
    * Callback(Callback Hell), 
    * Promise(Promise Hell), 
    * Async/Await, 
    * Event Loop)
 * Video 21 này sẽ tập chung vào khái niệm Callback và Callback Hell
 * 1. Callback là hàm được truyền dưới dạng tham số vào một hàm khác và được gọi sau khi hàm kia thực hiện xong
 * 2. Sử dụng Callback đê xử lý vấn đề bất đồng bộ ở bài học số 20
 * 3. Ví dụ thực tế trong việc gọi các APIs bấy đồng bộ để lấy dữ liệu theo thứ tự mong muốn
 * 4. Callback Hell nghĩa là khi các hàm callback lồng nhau quá nhiều , dẫn đến việc maintain bảo trì code sau 
    * này rất khó khăn
 */

/**Link tài liệu kham khảo
 * Pokemon API:  https://pokeapi.co/
 * XMLHttpRequest: https://developer.mozilla.org/en-US/d...
 * HTTP Method: https://blog.postman.com/what-are-htt...
 * CRUD: https://dev.to/ankitjaininfo/what-is-...
 * HTTP Status Code: https://www.npmjs.com/package/http-st...
 * Callback Hell: Search google xong sang phần hình ảnh sẽ thấy rất nhiều nha.
*/

// 1. Callback là hàm được truyền dưới dạng tham số vào một hàm khác và được gọi 
// sau khi hàm kia thực hiện xong
/**
 * 
 * @param {string} name 
 * @param {Function} callback 
 */
const greet = (name, callback) => {
    console.log(`Hello ${name}!`);
    callback();
}

greet('TrungQuanDev', () => {
    console.log('Hello xong rồi đó');
});
console.log('======================');

// 2. Sử dụng Callback đê xử lý vấn đề bất đồng bộ ở bài học số 20
// B1: Khởi tạo biến để lưu trữ dữ liệu sau khi file đọc xong
let fileData = null;
console.log('B1: Bắt đầu học file dữ liệu, dự kiến sẽ tốn 3s...')

// B2: Bắt đàu học file dữ liệu
console.log('B2: Giả lập đang đọc file dữ liệu, bắt đầu thực thi hàm readFileData...')

// B3: Khởi tạo một hàm readFileData có nhiệm vụ đọc file, giả lập sẽ tốn 3 giây ( thực tế sẽ còn tùy vào dung lượng file)
const readFileData = (callback) => {
    setTimeout(() => {
        console.log('B3: đọc file dữ liệu xong, gán dữ liệu vào biến fileData')
        fileData = 'Trung Quan Dev';
        // Truyền fileData vào trong hàm Callback
        callback(fileData)
    }, 3000);
}

// B4: Thực thi hàm
readFileData(() => {
    // B5:In ra kết quả
    console.log('B4: Kết thúc quá trình đọc file dữ liệu thành công với data nhận được là: ', fileData)  
})

// 3. Ví dụ thực tế trong việc gọi các APIs bấy đồng bộ để lấy dữ liệu theo thứ tự mong muốn
// https://pokeapi.co
// Sử dụng API cũ XMLHttpRequest để ví dụ với thuần Callback, cac bạn học để nắm qua thôi không cần nhớ cái
// XMLHttpRequest này.
// Lưu ý: XMLHttpRequest chi có thể test trên trình duyệt, không thể test trên NodeJS
// HTTp Status Code: https://www.npmjs.com/package/http-status-codes
const getListPokemon = (apiEndPoint, callback) => { 
    const requestAPI = new XMLHttpRequest();
    requestAPI.open('GET', apiEndPoint);
    requestAPI.onload = () => {
        if (requestAPI.status >= 200 && requestAPI.status <= 299) {
            const responseData= JSON.parse(requestAPI.responseText);
            callback(responseData);
        }
    }
    requestAPI.send();
};

// getListPokemon('https://pokeapi.co/api/v2/pokemon?limit=10', (responseData) => {
//     console.log('responseData: ', responseData);
//     document.getElementById('list-pokemon').innerHTML = responseData.results.map(pokemon => `<li>${pokemon.name}</li>`).join('');
// })

// 4. Callback Hell nghĩa là khi các hàm callback lồng nhau quá nhiều , dẫn đến việc maintain bảo trì code sau 
// * này rất khó khăn
const getPokemonDetail = (apiEndPoint, callback) => { 
    const requestAPI = new XMLHttpRequest();
    requestAPI.open('GET', apiEndPoint);
    requestAPI.onload = () => {
        if (requestAPI.status >= 200 && requestAPI.status <= 299) {
            const responseData= JSON.parse(requestAPI.responseText);
            callback(responseData);
        }
    }
    requestAPI.send();
};

getListPokemon('https://pokeapi.co/api/v2/pokemon?limit=10', (responseData) => {
    console.log('responseData: ', responseData);
    document.getElementById('list-pokemon').innerHTML = responseData.results.map(pokemon => `<li>${pokemon.name}</li>`).join('');

    const charmander = responseData.results.find(pokemon => pokemon.name === 'charmander');
    if (charmander) {
        getPokemonDetail( charmander.url, (charmanderDetail) => {
            console.log('charmanderDetail: ', charmanderDetail);
            document.getElementById('pokemon-detail').innerHTML = JSON.stringify(charmanderDetail);

            // Ví dụ lại tiếp tục muốn tìm xem pokemon này thường xuất hiện ở đâu
            if (charmanderDetail.location_area_encounters) {
                console.log('Pokemon này thường xuất hiện ở đâu: ', charmanderDetail.location_area_encounters);

                getPokemonLocation()
                // v.v
                    getPokemonLocationDetail()
                    // v.v
                        getABC()
                        // v.v
                            getXYZ()
                            // v.v
            }
        })
    }
})
console.log('======================');








 
