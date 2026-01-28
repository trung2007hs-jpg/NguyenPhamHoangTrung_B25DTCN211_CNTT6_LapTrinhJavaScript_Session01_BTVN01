// nhập
let bookNameInput = prompt("Nhập tên sách:");
let authorNameInput = prompt("Nhập tên tác giả:");
let publishYearInput = prompt("Nhập năm xuất bản:");
let priceInput = prompt("Nhập giá tiền một cuốn:");
let quantityInput = prompt("Nhập số lượng nhập kho:");

//chuẩn hóa
let bookName = bookNameInput.trim().toUpperCase();
let authorName = authorNameInput.trim().toUpperCase();
let price = Number(priceInput);
let quantity = Number(quantityInput);

// tạo mã
let authorCode = authorName.substring(0, 3);
let randomId = Math.floor(Math.random() * 1000) + 1;
let bookId = authorCode + publishYear + "-" + randomId;

// tính 
let currentYear = 2026;
let bookAge = currentYear - publishYear;
let totalValue = price * quantity;
let shelfNumber = Math.floor(Math.random() * 10) + 1;

// xuất
console.log("Mã sách: ", bookId);
console.log("Tên sách: ", bookName);
console.log("Tác giả: ", authorName);
console.log("Năm xuất bản: ", publishYearInput);
console.log(`Tuổi sách: ${bookAge} năm`);
console.log(`Tổng giá trị: ${totalValue} VNĐ`);
console.log("Ngăn kệ gợi ý: Kệ số ", shelfNumber);
