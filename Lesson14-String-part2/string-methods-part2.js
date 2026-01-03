/**
 * Có khá nhiều methods - Phương thức xử lý chuỗi string trong JavaScript
 * Dưới đây chúng ta sẽ tập chung vào những phướng thức quan trọng và được dùng nhiều trong thực tế - phần 1
 * charAt, concat, includes, indexOf, slice, split, substring
 * Phần 2: tolowercase(), touppercase(), trim(), replace(), match(regex), search(regex), startsWith(), endsWith()
 * 
 */

// tolowercase: chuyển chuỗi string thành chuỗi string có chữ thường. Không thay đổi chuỗi gốc ban đầu
const str1= 'Trung Quan Dev';
const lowerStr = str1.toLowerCase();
console.log('str1.tolowercase(): ', lowerStr);
console.log("tolowercase type: ", typeof lowerStr);   
console.log("=================================");

// touppercase: chuyển chuỗi string thành chuỗi string có chữ hoa. Không thay đổi chuỗi gốc ban đầu
const str2= 'Trung Quan Dev';
const upperStr = str2.toUpperCase();
console.log('str1.touppercase(): ', upperStr);
console.log("touppercase type: ", typeof upperStr);   
console.log("=================================");

// trim: xóa những ký tự trắng ở đầu và cuối cùng của chuỗi string. Không thay đổi chuỗi gốc ban đầu
const str3= '     Trung Quan Dev     ';
const trimStr = str3.trim();
console.log('str3.trim(): ', trimStr);
console.log("trim type: ", typeof trimStr);   
console.log("=================================");   

// replace: thay thế một chuỗi con trong chuỗi String bằng một chuỗi khác. Nó chỉ thay thế lần xuất hiện dầu tiên
// muốn thay thế toàn bộ thì phải dùng biểu thức chính quy regex và flag g (global). Không thay đổi chuỗi gốc ban đầu
const str4= 'Hello World World World';
const replaceStr = str4.replace('World', 'JavaScript');
const replaceAllStr = str4.replace(/World/g, 'JavaScript');
console.log('str4.replace(): ', replaceStr);
console.log('str4.replace(): ', replaceAllStr);
console.log("replace type: ", typeof replaceStr);   
console.log("replace type: ", typeof replaceAllStr);   
console.log("=================================");

// match: tìm kiếm và trả về một mảng chứa kết quả khớp với biểu thức chính quy regex trong chuỗi. Nếu không có kết quả khớp 
// nó trả về Null. Chỉ trả về kết quả của lần xuất hiện dầu tiên. Muốn trả về tất cả các kết quả khớp thì phải dùng flag g (global)
const str5= 'trungquandev developer dev dev dev';
const matches = str5.match(/dev/g);
console.log('str5.match(): ', matches); 
console.log("match type: ", typeof matches);
console.log("=================================");

// search: tìm kiếm theo đầu vào là một biểu thức chính quy regex trong chuỗi và trả về lại index tại vị trí đầu tiên xuát hiện,
// nếu không có kết quả thì trả về -1
const str6= 'trungquandev developer dev dev dev';
const searchIndex = str6.search(/dev/g);
console.log('str6.search(): ', searchIndex); 
console.log("search type: ", typeof searchIndex);       
console.log("=================================");

// startsWith: kiểm tra xem chuỗi string bắt đầu bằng chuỗi con của một chuỗi con cụ thể hay không. Trả về True / False
const str7 = 'Hello TrungQuanDev';
const startsWithResult = str7.startsWith('Trung');
console.log('str7.startsWith(): ', startsWithResult);
console.log("startsWith type: ", typeof startsWithResult);   
console.log("=================================");

// endsWith: kiểm tra xem chuỗi string kết thúc bằng chuỗi con của một chuỗi con cụ thể hay không.  Trả về True / False
const str8 = 'Hello TrungQuanDev';
const endWithResult = str7.endsWith('Dev');
console.log('str7.startsWith(): ', endWithResult);
console.log("startsWith type: ", typeof endWithResult);   
console.log("=================================");