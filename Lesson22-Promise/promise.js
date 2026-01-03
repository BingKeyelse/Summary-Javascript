/**
 * Những bài học liên tiếp về Bất đồng bộ trong Javascript (
    * Asynchronous, 
    * Callback(Callback Hell), 
    * Promise(Promise Hell), 
    * Async/Await, 
    * Event Loop)
 * Video 22 này sẽ tập chung vào khái niệm Promise và Promise Hell
 * 1. Promise (lời hứa) là một đối tượng trong Javascript đại diện cho một tác vụ bất đồng bộ cần thời gian
 * chờ để hoàn thành.
 * - Promise có 3 trạng thái: Pending( đang chờ), Fullfilled( thành công), Rejected( bị hủy )
 * - Xử lý kết quả của promise bằng cách sử dụng .then(), .catch(), và finally().
 * 2. Sử dụng Promise để giải quyết vấn đề bất đồng bộ ở buổi học số 20 thay  vì sử dụng callback.
 * 3. Ví dụ thực tế dễ hiểu trong việc sử dụng Promise để xử lý các APIs bất đồng bộ.
 * 4. Vấn đề Promise Hell khá tương tự với Callback Hell ở buổi học trước.
 */

// 1. Promise (lời hứa) là một đối tượng trong Javascript đại diện cho một tác vụ bất đồng bộ cần thời gian
//  * chờ để hoàn thành.
 let testPromise = new Promise((resolve, reject) => {
    let callApiSuccess = true;
    setTimeout(() => {
        if (callApiSuccess) {
            console.log('Sau 2 giây: Đã gọi API thành công');
        } else {
            console.log('Sau 2 giây: Đã gọi API thất bại');
        }
        resolve('testPromise: đã hoàn thành');
    }, 2000);
});

console.log(testPromise);

// - Promise có 3 trạng thái: Pending( đang chờ), Fullfilled( thành công), Rejected( bị hủy ).
// - Xử lý kết quả của promise bằng cách sử dụng .then(), .catch(), và finally().
testPromise // thằng này nó là đối tượng nên không cần ()
    .then( result => {
        console.log(result);// Khi thành công
    })
    .catch( error => {
        console.error(error);// Khi thất bại
    })
    .finally( ()=> {
        console.log('Hoàn tất xử lý Promise'); // Luôn chạy dù tác vụ có thành công hay thất bại đi chăng nữa
    })

// 2. Sử dụng Promise để giải quyết vấn đề bất đồng bộ ở buổi học số 20 thay  vì sử dụng callback.
// B1: Khởi tạo biến để lưu trữ dữ liệu sau khi file đọc xong
let fileData = null;
console.log('B1: Bắt đầu học file dữ liệu, dự kiến sẽ tốn 3s...')

// B2: Khởi tạo hàm và bắt đầu đọc file dữ liệu
console.log('B2: Giả lập đang đọc file dữ liệu, bắt đầu thực thi hàm readFileData...')

// B3: Khởi tạo một hàm readFileData có nhiệm vụ đọc file, giả lập sẽ tốn 3 giây ( thực tế sẽ còn tùy vào dung lượng file)
const readFileData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('B3: đọc file dữ liệu xong, gán dữ liệu vào biến fileData')
            fileData = 'Trung Quan Dev';

            // resolve(fileData)
            reject('Lỗi bất ngờ')
        }, 3000);
    })
}

// B4: Thực thi hàm
readFileData() // thằng này nó là đối tượng nên cần ()
    .then( (fileData) => {
        console.log('B4: Kết thúc quá trình đọc file dữ liệu thành công với data nhận được là: ', fileData)
    })
    .catch((err)=> {
        console.log('B4: Kết thúc quá trình đọc file dữ liệu với lỗi: ', err)
    })
    .finally( () => {
        console.log('B5: Kết thúc quá trình đọc file dữ liệu!')
    })

// 3. Ví dụ thực tế dễ hiểu trong việc sử dụng Promise để xử lý các APIs bất đồng bộ.
// https://pokeapi.co
// https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch

const getListPokemon = (limit = 10) => {
    // Thằng Fetch API sẽ trả về sẵn một Promise rồi nhé, vậy nên không cần phải return Promise như ở trên.
    return fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`, {method: 'GET'})
        .then(rawRespone => {
            console.log('rawRespone: ', rawRespone)
            // Ở bước này mới có response dạng raw, nếu muốn lấy data thì phải thông qua rawRespone.json()
            // Mà rawRespone.json() cũng lại trả về tiếp một Promise nên chúng ta phải .then mới lấy được data ra. 
            // - Một kiểu Promise Hell mà chúng ta sẽ nhắc tới ở phần 4 bên dưới
            rawRespone.json()
            .then(pokemon => {
                console.log('Danh sách Pokemon: ', pokemon);
            })
            .finally(() => {
                console.log('Kết thúc hành động getListPokemon');

            })
        })
        .catch(err => {
            console.error('Có lỗi khi getListPokemon: ', err);
        })
        .finally(() => {
            console.log('Kết thúc hành động getListPokemon');
        })

}

getListPokemon(20);

// -------------------
// 4. Vấn đề Promise Hell khá tương tự với Callback Hell ở buổi học trước.
// Khi tác vụ sau phải dựa vào kết quả trước nên phải lồng then như này -> Promise Hell
getListPokemon2()
    .then(pokemon => {
        console.log('pokemon: ', pokemon);
        getPokemonDetail_01()
        .then(() => {
            getPokemonDetail_02()
            .then(() => {
                getPokemonDetail_03()
                .then(() => {
                  // Ví dụ Promise Hell  
            })
        })
        
    });

})

// Vẫn là Promise Hell nhưng nó gọn code hơn một chút
// Có thể được hiểu theo keyword Promise Chaining.
getListPokemon2()
    .then(pokemon => {
        console.log('pokemon: ', pokemon);
        return getPokemonDetail_01() // Trả về 1 promise
    })
    .then( (getPokemonDetail_01) => {
        console.log('getPokemonDetail_01: ', getPokemonDetail_01);
        return getPokemonDetail_02() // Trả về 1 promise
    })
    .then( (getPokemonDetail_02) => {
        console.log('getPokemonDetail_02: ', getPokemonDetail_02);
        return getPokemonDetail_03() // Trả về 1 promise
    })
    .then( (getPokemonDetail_03) => {
        console.log('getPokemonDetail_03: ', getPokemonDetail_03);  
    })
