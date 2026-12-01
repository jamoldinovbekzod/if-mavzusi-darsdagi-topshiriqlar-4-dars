// let price = + prompt(" gosht narxini kiriting");
// let savdo = price <= 200 && " olaman " ||  " olmayman";
// console.log(savdo);

// let a = 10;
// if (a % 3 == 0 && a % 5 == 0) {
//     console.log("buz_va_fiz");
// } else if (a % 3 == 0) {
//     console.log("fiz");
// } else if (a % 5 == 0) {
//     console.log("buz");
// }

// let a = +prompt("ballingizni kroioting");
// if ( a<=60) {
//     console.log("3");
// } else if (a<=79) {
//     console.log("fiz");
// } else if (a<=100) {
//     console.log("5");
// } else if (a <= 69) {
//       console.log("4");
// }

// let a=+prompt("sinfni aniqlash")
// if (a == 7) {
//     console.log("1-sinf");
// } else if (a == 8) {
//      console.log("2-sinf");
// } else if (a == 9) {
//      console.log("3-sinf");
// }else if (a == 10) {
//      console.log("4-sinf");
// }else if (a == 11) {
//      console.log("5-sinf");
// } else if (a == 12) {
//     console.log("6-sinf");
// } else if (a == 13) {
//     console.log("7-sinf");
// }else if (a == 14) {
//     console.log("8-sinf");
// }else if (a == 15) {
//     console.log("9-sinf");
// }else if (a == 16) {
//     console.log("10-sinf");
// }else if (a == 17) {
//     console.log("11-sinf");
// }else if (a >= 18) {
//      console.log("yoqalib ketgan");
// } else if (a < 7) {
//     console.log("hali bratishka");
// }

// let a =+prompt("sonni kriting");
// let yuzlar = (a - (a % 100)) / 100;
// let onlar = ((a % 100) - (a % 10)) / 10;
// let birlar = a % 10;
// console.log(yuzlar == birlar);


                                    //  Vazifa

// 1. Yoshni tekshirish
// • Foydalanuvchidan yoshini so‘rang.
// • Agar yoshi 18 yoki undan katta bo‘lsa, “Siz voyaga yetgansiz” chiqaring.
// • Aks holda “Siz hali voyaga yetmagansiz” chiqaring

// let age = +prompt("Yoshingizni kiriting:");
// if (age >= 18) {
//     console.log("Siz voyaga yetgansiz");
// } else {
//     console.log("Siz hali voyaga yetmagansiz");
// }

// 2. Juft yoki toq
// • Foydalanuvchidan son oling.
// • Agar son 2 ga qoldiqsiz bo‘linsa, “Juft son” chiqaring.
// • Aks holda “Toq son” chiqaring.

// let son=+prompt("Sonni kiriting:");
// if (son % 2 == 0) {
//     console.log("Juft son");
// } else {
//     console.log("Toq son");
// }

// 3. Musbat yoki manfiy
// • Foydalanuvchidan son oling.
// • Agar son 0 dan katta bo‘lsa, “Musbat son”.
// • Aks holda “Manfiy yoki nol” chiqaring.

// let son=+prompt("Sonni kiriting:");
// if (son > 0) {
//     console.log("Musbat son");
// } else {
//     console.log("Manfiy yoki nol");
// }

// 4. Parol tekshirish
// • Foydalanuvchidan parol so‘rang.
// • Agar parol “admin123” ga teng bo‘lsa, “Xush kelibsiz!”.
// • Aks holda “Parol noto‘g‘ri” chiqaring.

// let parol = prompt("Parolni kiriting:");
// if (parol === "admin123") {
// console.log("Xush kelibsiz!");
// } else {
//     console.log("Parol noto‘g‘ri");
// }

// 5. Imtihon natijasi
// • O‘quvchidan imtihon balini oling.
// • Agar ball 60 yoki undan yuqori bo‘lsa, “Siz imtihondan o‘tdingiz”.
// • Aks holda “Siz imtihondan o‘ta olmadingiz” chiqaring.

// let ball = +prompt("Imtihon balini kiriting:");
// if (ball >= 60) {
//     console.log("Siz imtihondan o‘tdingiz");
// } else {
//     console.log("Siz imtihondan o‘ta olmadingiz");
// }

// 6. Do‘kon chegirmasi
// • Mahsulot narxini kiriting.
// • Agar narx 500 000 so‘mdan yuqori bo‘lsa, 10% chegirma bering.
// • Aks holda chegirma berilmasin.
// • Yakuniy narxni ekranga chiqaring

// 7. Login va parol
// • Foydalanuvchidan login va parol so‘rang.
// 2
// • Login “admin” va parol “12345” bo‘lsa, “Admin panelga xush kelibsiz”.
// • Aks holda “Login yoki parol xato” chiqaring.

// let login = prompt("Loginni kiriting:");
// let parol = prompt("Parolni kiriting:");
// if (login === "admin" && parol === "12345") {
//     console.log("Admin panelga xush kelibsiz");
// } else {
//     console.log("Login yoki parol xato");
// }

// 8. Bankomat
// • Foydalanuvchida 1 000 000 so‘m pul bor deb hisoblang.
// • Foydalanuvchidan yechib olmoqchi bo‘lgan summani so‘rang.
// • Agar summa mavjud puldan kam yoki teng bo‘lsa, pulni yeching.
// • Aks holda “Hisobingizda mablag‘ yetarli emas” chiqaring

// let Pul = 1000000;
// let yechiladiganPul = +prompt("Yechib olmoqchi bo‘lgan summani kiriting:");
// if (yechiladiganPul <= Pul) {
//     console.log("Pul yechildi");
// } else {
//     console.log("Hisobingizda mablag‘ yetarli emas");
// }


// 9. Yetkazib berish xizmati
// • Buyurtma summasini kiriting.
// • Agar buyurtma 200 000 so‘m yoki undan yuqori bo‘lsa, yetkazib berish bepul.
// • Aks holda yetkazib berish uchun 20 000 so‘m qo‘shing.
// • Umumiy to‘lovni chiqaring.

// let buyurtma = +prompt("Buyurtma summasini kiriting:");
// let yetkazibBerish;
// if (buyurtma >= 200000) {
//     yetkazibBerish = 0;
// } else {
//     yetkazibBerish = 20000;
// }
// let umumiyTolov = buyurtma + yetkazibBerish;
// console.log( umumiyTolov, "so‘m");


// 10. Kino chiptasi
// • Foydalanuvchidan yoshini va chipta narxini so‘rang.
// • Agar yoshi 12 dan kichik bo‘lsa, chipta narxiga 50% chegirma bering.
// • Aks holda to‘liq narxni hisoblang.
// • Yakuniy narxni chiqaring.
 
// let yosh = +prompt("Yoshingizni kiriting:");
// let narx = +prompt("Chipta narxini kiriting:");
// let yakuniyNarx;
// if (yosh < 12) {
//     yakuniyNarx = narx * 0.5;
// } else {
//     yakuniyNarx = narx;
// }
// console.log(yakuniyNarx, "so‘m");

