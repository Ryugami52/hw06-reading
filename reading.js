// reading.js - კითხვის ერთი კვირა: ჯამი, 13-ზე მეტგვერდიანი დღეები, საშუალო და 200-გვერდიანი წიგნი

let sum = 0; // ჯამი ციკლამდე 0-ით იწყება
let bigDays = 0; // დღეები, როცა 13-ზე მეტი გვერდი წავიკითხე
let readDays = 0; // დღეები, როცა ნამდვილად ვკითხულობდი (დასვენების გარეშე)

for (let day = 1; day <= 7; day++) {
  // მე-4 დღე დასვენების დღეა: გამოვტოვებთ, ამიტომ არც ჯამში შედის და არც დღეებში
  if (day === 4) {
    console.log(`Day ${day}: rest day`);
    continue;
  }

  const pages = 10 + day;
  sum += pages;
  readDays++;

  if (pages > 13) {
    bigDays++;
  }

  console.log(`Day ${day}: ${pages} pages, total ${sum}`);
}

// საშუალო ციკლის შემდეგ ითვლება, მხოლოდ იმ დღეებით, როცა ვკითხულობდი
const average = sum / readDays;

console.log(`Total pages: ${sum}`);
console.log(`Days with more than 13 pages: ${bigDays}`);
console.log(`Average per reading day: ${average}`);

// 200-გვერდიანი წიგნი, დღეში 15 გვერდი
const bookPages = 200;
const pagesPerDay = 15;
let pagesRead = 0;
let daysNeeded = 0;

// pagesRead ყოველ ნაბიჯზე იზრდება, ამიტომ ციკლი აუცილებლად მთავრდება
while (pagesRead < bookPages) {
  pagesRead += pagesPerDay;
  daysNeeded++;
}

console.log(`The ${bookPages}-page book takes ${daysNeeded} days at ${pagesPerDay} pages a day.`);