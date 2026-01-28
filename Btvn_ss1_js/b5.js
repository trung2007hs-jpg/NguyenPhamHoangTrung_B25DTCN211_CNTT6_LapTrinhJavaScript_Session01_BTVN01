let bookName = prompt("Nhập tên sách:");
let publishYearInput = prompt("Nhập năm xuất bản của sách:");
let currentYearInput = prompt("Nhập năm hiện tại:");
let publishYear = Number(publishYearInput);
let currentYear = Number(currentYearInput);
let bookAge = currentYear - publishYear;
console.log("Sách: ", bookName);
console.log("Năm xuất bản: ", publishYear);
console.log(`Tuổi của sách: ${bookAge} năm`);
