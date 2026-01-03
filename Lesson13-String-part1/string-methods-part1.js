/**
 * Có khá nhiều methods - Phương thức xử lý chuỗi string trong JavaScript
 * Dưới đây chúng ta sẽ tập chung vào những phướng thức quan trọng và được dùng nhiều trong thực tế - phần 1
 * charAt, concat, includes, indexOf, slice, split, substring
 */

// charAt: trả về ký tự tại một vị trí cụ thể trong chuỗi. Vị trí bắt đầu từ 0, trả về rỗng nếu vị trí không tồn tại
const str1 = 'Hello World';
console.log('str1: ', str1);
console.log('str1.charAt(0): ', str1.charAt(0));
console.log('str1.charAt(0): ', str1.charAt(70));
console.log ("charAt type: ", typeof str1.charAt(70));
console.log("=================================");

// concat: nối 2 hay nhiều chuỗi string với nhau. Không làm thay đổi mảng gốc mà trả lại về một chuỗi string mới
const str2 = 'Hello';
const separator = ', ';
const str3 = 'World';
const concatStr = str2.concat(separator).concat(str3);
console.log('concatStr: ', concatStr);
console.log("concatStr type: ", typeof concatStr);
console.log("=================================");

// includes: kiểm tra xem chuỗi string có chứa chuỗi con cụ thể hay không. Trả về True nếu chuỗi con được tìm thấy, ngược lại false
const str4 = 'TrungQuanDev';
const includesResult = str4.includes('Trung'); // có phân biệt viết hóa và viết thường
console.log('includesResult: ', includesResult);
console.log("includesResult type: ", typeof includesResult); 
console.log("=================================");

// indexOf: trả về chỉ số Index của lần đầu tiền chuỗi con xuất hiện trong chuỗi string. Nếu không có chuỗi con nào xuất hiện thì trả về -1
const str5 = 'TrungQuanDev';
const indexOfResult = str5.indexOf('Quan');
console.log('indexOfResult: ', indexOfResult);
console.log("indexOfResult type: ", typeof indexOfResult);  
console.log("=================================");

// split: chia chuỗi thành một mảng các chuỗi con dựa trên một ký tự nhận diện. Không làm thay đổi chuỗi gốc ban đầu
const str6 = 'JS, TS, React, Node, TrungQuanDev';
const splitResult = str6.split(', ');
console.log('splitResult: ', splitResult);
console.log("splitResult type: ", typeof splitResult);  
console.log("=================================");

// slice: trả về chuỗi con từ một chuỗi gốc ban đầu, từ vị trí startIndex đến vị trí endIndex( không bao gồm endIndex). Không
// làm thay đổi chuỗi gốc ban đầu. Nếu chúng ta cố tình để start > end thì sẽ trả về chuỗi trống
const str7 = 'JavaScrip is fun and not easy';
const sliceResult_1 = str7.slice(0, 10);   
const sliceResult_2 = str7.slice(10, 0);   
console.log('sliceResult_1: ', sliceResult_1);
console.log('sliceResult_2: ', sliceResult_2);
console.log("sliceResult_1 type: ", typeof sliceResult_1);  
console.log("sliceResult_2 type: ", typeof sliceResult_2);  
console.log("=================================");

// substring: khá giống slice nhưng nó cũng trả về chuỗi con từ một chuỗi gốc ban đầu, từ chỉ số startIndex đến chỉ số endIndex( không bao gồm endIndex)
// Tuy nhiên khác với slice ở một điểm : substring() sẽ hoán đổi startIndex và endIndex nếu chúng ta vô tình để startIndex > endIndex
const str8 = 'JavaScrip is fun and not easy';
const substringResult_1 = str8.substring(0, 10);   
const substringResult_2 = str8.substring(10, 0);   
console.log('substringResult_1: ', substringResult_1);
console.log('substringResult_2: ', substringResult_2);
console.log("substringResult_1 type: ", typeof substringResult_1);  
console.log("substringResult_2 type: ", typeof substringResult_2);  
console.log("=================================");

