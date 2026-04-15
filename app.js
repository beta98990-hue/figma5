let baho = 5
if (baho == 5) {
    console.log("A'lo baho")
} else if (baho == 4) {
    console.log("Yaxshi baho")
} else if (baho == 3) {
    console.log("Harakat qilish kerak")
} else {
    console.log("Yana oqi omi")
}






let kino = 18

if (kino == 18) {
    console.log("Senga jangovor kino korish mumkin")
} else if (kino == 17) {
    console.log("Sen faqat multfilm korish mumkin")
} else {
    console.log("Senga hech narsa korish mumkin emas chunki sen maloletkasan")
}




let daraja = 10
if (daraja <= 15) {
    console.log("Issiq kiyim kiying")
} else if (daraja >= 16) {
    console.log("Yengil kiyim kiying")
} else {
    console.log("Havo harorati haqida ma'lumot yo'q")
}





let parol = "12345678"
if (parol == "12345678") {
    console.log("Parol to'g'ri")
} else {
    console.log("Parol noto'g'ri")
}





let son = 10
if (son % 2 == 0) {
    console.log("Son juft")
} else {
    console.log("Son toq")
}



let haftaKuni = "Dushanba"
switch (haftaKuni) {
    case 1:
        console.log("Bugun Dushanba")
        break;
    case 2:
        console.log("Bugun Seshanba")
        break;
    case 3:
        console.log("Bugun Chorshanba")
        break;
    case 4:
        console.log("Bugun Payshanba")
        break;
    case 5:
        console.log("Bugun Juma")
        break;
    case 6:
        console.log("Bugun Shanba")
        break;
    case 7:
        console.log("Bugun Yakshanba")
        break;
    default:
        console.log("Bunday hafta kuni yo'q")
        break;
}




let svetafor = "qizil"
if (svetafor == "qizil") {
    console.log("To'xtang")
} else if (svetafor == "sariq") {
    console.log("Tayyorlaning")
} else if (svetafor == "yashil") {
    console.log("Yuring")
}else {
    console.log("turshak ozi 3ta eango bor svetaforni")
}





let oy = 1
switch (oy) {
    case 1:
        console.log("Yanvar")
        break;
    case 2:
        console.log("Fevral")
        break;
    case 3:
        console.log("Mart")
        break;
    case 4:
        console.log("Aprel")
        break;
    case 5:
        console.log("May")
        break;
    case 6:
        console.log("Iyun")
        break;
    case 7:
        console.log("Iyul")
        break;
    case 8:
        console.log("Avgust")
        break;
    case 9:
        console.log("Sentabr")
        break;
    case 10:
        console.log("Oktabr")
        break;
    case 11:
        console.log("Noyabr")
        break;
    case 12:
        console.log("Dekabr")
        break;
    default:
        console.log("Bunday oy yo'q")
        break;
}






`let meva =prompt("Meva nomini kiriting")
switch (meva) {
    case "olma":
        alert("Olma mevasi 5000 so'm")
        break;
    case "banan":
        alert("Banan mevasi 3000 so'm")
        break;
    case "olcha":
        alert("Olcha mevasi 4000 so'm")
        break;
    default:
        alert("Bunday meva yo'q")
        break;
}
`
