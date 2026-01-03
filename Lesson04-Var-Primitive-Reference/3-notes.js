/**
 * Javascript là ngôn ngữ được định kiểu dữ liệu Dynamic, điều này sẽ rất tiện lợi nhưng lại cũng 
 * đồng nghĩa với việc dễ xảy ra bug phát sinh trong quá trình development nếu bạn chưa nắm rõ cốt lõi
 * về các kiểu dữ liệu
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures#dynamic_and_weak_typing
 * vậy nên mới có một thứ tên là TypeSript được sử dụng để giải quyết vấn đề này
 */

let x
x = 10
x = 'hello'
x = true
x = null
x = undefined
console.log(x)
console.log('===============================')

// Primitive Types
let usename = 'Trung Quan Dev'
let usenamcopy = usename
usenamcopy = 'Trung Quan Dev 01'
console.log('usename: ', usename)
console.log('usenamcopy: ', usenamcopy)
console.log('===============================')


// Reference Types
let objecA = {username: 'Trung Quan Dev'}
let objecB = objecA // sẽ tham chiếu cùng đến một đối tượng
objecB.username = 'Trung Quan Dev 01'
console.log('objecA: ', objecA)
console.log('objecB: ', objecB)
console.log('objecA.username: ', objecA.username)   
console.log('objecB.username: ', objecB.username)
console.log('===============================')



