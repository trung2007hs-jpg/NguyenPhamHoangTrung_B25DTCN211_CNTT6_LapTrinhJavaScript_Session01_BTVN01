let bookName = prompt("Nhập tên sách:");
let bookIndexInput = prompt("Nhập số thứ tự của sách trong thư viện:");
let originalBookName = bookName;
let normalizedBookName = bookName.trim().toUpperCase();
let bookIndex = Number(bookIndexInput);
let bookCode = "LIB- " + normalizedBookName + "-" + bookIndex;
console.log("Tên sách gốc: " + originalBookName);
console.log("Mã sách sau chuẩn hóa: " + bookCode);
