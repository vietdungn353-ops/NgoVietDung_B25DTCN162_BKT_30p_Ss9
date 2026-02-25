let orders = ["Đơn hang A", "Đơn hang B", "Đơn hang C", "Don hang D", "Don hang E"];

let revenues = [1500, 2800, 1200, -500, 3200];

let result = true;
let flag = -1;

function price() {
    for (let i = 0; i < revenues.length; i++) {
        if (revenues[i] < 0) {
            console.log(`Có đơn hàng âm`);
            return result;
        }
        if (revenues[i] > 0 && revenues[i] < 500) {
            flag = -2;
        }
    }
    if (flag == -1) {
        console.log(`Tất cả trên 500`);
        return !result;
    }
}

price();

let netProfits = [];

let bussines ;  

for(let i = 0; i<revenues.length; i++){
    bussines = revenues[i]*0.9;

    netProfits += bussines;
    netProfits += " ; ";
}

console.log(`Giá trị lợi nhuận mỗi đơn hàng là:`, netProfits);

