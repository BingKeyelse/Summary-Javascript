/**
 * Những bài học liên tiếp về Bất đồng bộ trong Javascript (
    * Asynchronous, 
    * Callback(Callback Hell), 
    * Promise(Promise Hell), 
    * Async/Await, 
    * Event Loop)
 * Video 23 này sẽ tập chung vào khái niệm Async/Await và áp dụng vào thực tế
 * 1. Async/Await là một cú pháp giúp làm việc với Promise dễ dàng hơn thay vì dùng với .then(), .catch(), và finally().
 * (Lưu ý: Async/Await không thay thế Promise)
 * - Async dùng để khai báo với Javascript một hàm là bất đồng bộ. Một Async function sẽ luôn trả về một Promise.
 * - Await chỉ có thể dùng được trong scope của các hàm async, giúp đợi cho đến khi Promise hoàn thành.
 * 2. Sử dụng Async/Await để giải quyết vấn đề bất đồng bộ ở buổi học số 20 thay vì sử dụng callback hay cách xử lý với Promise
 * 3. Ví dụ thực tế dễ hiểu trong việc sử dụng Async/Await để xử lý các APIs bất đồng bộ.
 * 4. Vấn đề Async/Await Hell là gì? Có giống Callback hay Promise hay không?
 */

// 1. Async/Await - Khái niệm - Ví dụ đơn giản
// Giữ nguyên hàm testPromise như buổi trước
const testPromise = new Promise((resolve, reject) => {
    // Giả lập một tác vụ bất đồng bộ như gọi API chẳng hạn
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

// Xử lý kết quả của Promise trên bằng cách try catch finally thay  vì sử dụng . then(), .catch(), và finally().
// Lưu ý try catch finally phải được bọc trong một async function thì mới dùng được await.
// Khởi tạo hàm HandleAsyncFunc
// Cách viết 1
const HandleAsyncFunc = async () => {
    try {
        const result = await testPromise; // nó đã là một Promise rồi và không phải là một function, nếu là function thì mới cần () 
                                        // await sẽ chờ kết quả cảu Promise ở đoạn này
        console.log('Kết quả của testPromise: ', result); // khi thành công
    } catch(eror) {
        console.log('Có lỗi trong testPromise: ', error); // khi thất bại
    } finally {
        console.log('Hoàn tất xử lý Promise với Async/Await'); // luôn chạy dù tác vụ có thành công hay thất bại đi chăng nữa
    }
}

// // Cách viết 2
// // async function HandleAsyncFunc() {
// // }

// // Thực thi hàm HandleAsyncFunc
// HandleAsyncFunc()

// -------------------
// // 2. Sử dụng Async/Await để giải quyết vấn đề bất đồng bộ ở buổi học số 20 thay vì sử dụng callback hay cách xử lý với Promise
// // B1: Khởi tạo biến để lưu trữ dữ liệu sau khi file đọc xong
// let fileData = null;
// console.log('B1: Bắt đầu học file dữ liệu, dự kiến sẽ tốn 3s...')

// // B2: Khởi tạo hàm và bắt đầu đọc file dữ liệu 
// console.log('B2: Giả lập đang đọc file dữ liệu, bắt đầu thực thi hàm readFileData...')

// // B3: Khởi tạo một hàm readFileData có nhiệm vụ đọc file, giả lập sẽ tốn 3 giây ( thực tế sẽ còn tùy vào dung lượng file)
// const readFileData = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             // Đọc dữ liệu xong
//             console.log('B3: đọc file dữ liệu xong, gán dữ liệu vào biến fileData')
//             fileData = 'Trung Quan Dev';

//             // resolve(fileData)
//             reject('Lỗi bất ngờ')
//         }, 3000);
//     })
// }

// // B4: Thực thi hàm readFileData ( vẫn còn ở bước 2)
// // Phần khác biệt này
// // Hướng dẫn nhanh các bạn về IIFE (Immediately Invoked Function Expression)
// // Lưu ý khi dùng IIFE thì phải nên có dấu chấm phải ở đầu và kết thúc của IIFE để tránh việc nó bị coi là một tham số 
// // của hàm khác
// // https://developer.mozilla.org/en-US/docs/Glossary/IIFE
// // này giống như vụ hàm anonymous function - hàm ẩn danh
// (async () => {
//     try {
//         const fileData = await readFileData();
//         console.log('B4: Kết thúc quá trình đọc file dữ liệu thành công với data nhận được là: ', fileData);
//     } catch(error) {
//         console.log('B4: Kết thúc quá trình đọc file dữ liệu với lỗi: ', error)
//     } finally {
//         console.log('B5: Kết thúc quá trình đọc file dữ liệu!')
//     }
// })()

// -------------------
// 3. Ví dụ thực tế dễ hiểu và ngắn gọn trong việc sử dụng Async/Await để xử lý các APIs bất đồng bộ.
// https://pokeapi.co
// https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch

const getListPokemon = async (limit = 10) => {
    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`, {method: 'GET'});
        const pokemon = await res.json(); // Nhiều dự án thức tế đa phần sẽ dùng axios để không càn phải gọi 2 bước kiểu này nữa 
        console.log('Danh sách Pokemon: ', pokemon);


    } catch(error) {
        console.error('Có lỗi khi getListPokemon: ', err);

    } finally {
        console.log('Kết thúc hành động getListPokemon');

    }
}

getListPokemon(20);

// -------------------
// 4. Vấn đề Async/Await Hell là gì? Có giống Callback Hell hay Promise Hell hay không?
// Ví dụ đơn giản có 5 cái Job, giả sử chúng ta có nhieuem vụ riêng biệt không hề liên quan đến nhau mà gọi
// như dưới đây sẽ gây ảnh hưởng nghiêm trọng về hiệu suất bởi vì chúng nó phải chờ nhau chứ không chạy cùng lúc 
// => Async/Await Hell
try {
    await Job_1(); //Job_1 chạy
    await Job_2(); // Job_2 chạy chờ Job_1 hoàn thành
    await Job_3(); // Job_3 chạy chờ Job_2 hoàn thành
    await Job_4(); // Job_4 chạy chờ Job_3 hoàn thành
    await Job_5(); // Job_5 chạy chờ Job_4 hoàn thành
} catch(error) {
    console.error('Có lỗi trong Async/Await Hell: ', error);
} finally {
    console.log('Hoàn tất xử lý Async/Await Hell');
}
// => Chỉ nên dùng await tuần tự nếu tác vụ sau bị phụ thuộc vào kết quả của tác vụ trước đó
// => Nếu không thì nên dùng Promise.all để cahjy song song khi các tác vụ không phụ thuộc vào nhau.

// Nhá hàng trước vài kiến thức nâng cao mà mình sẽ làm riêng ở phần chuyên sâu cuối bộ Javascript Master AZ này:
/**
 * Tại sao một Async function lại luôn tra về một Promise? bên dưới đó hoạt động như thế nào?
 * Nếu có nhiều await trong một function thì chạy sẽ như thế nào? Và một cái bị lỗi thì sẽ ra sao?
 * Promise all, allSettled, race, any, các tác vụ khác có gì đó với Async/Await?
 */


 parse