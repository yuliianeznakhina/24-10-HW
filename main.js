let source = [
    {
        promotionText: "ТОП ПРОДАЖІВ",
        promotion:"top",
        productImage: "./assets/images/img_1.png",
        description: "Ноутбук Acer Nitro Lite NL16-71G-56P7 (NH.DAAEU.001) Shale Blac...",
        oldPrice: "36 999",
        newPrice: "31 999"
    },
    {
        promotionText: "АКЦІЯ",
        promotion:"promotion",
        productImage: "./assets/images/img_2.png",
        description: "Ноутбук ASUS VivoBook S 14 OLED S5406SA-QD031W...",
        oldPrice: "45 999",
        newPrice: "34 999"
    },
    {
        promotionText: "ТОП ПРОДАЖІВ",
        promotion:"top",
        productImage: "./assets/images/img_3.png",
        description: "Ноутбук Lenovo IdeaPad Slim 3 15IAH8 (83ER00MGRA) Arctic...",
        oldPrice: "25 999",
        newPrice: "20 999"
    },
    {
        promotionText: "АКЦІЯ",
        promotion:"promotion",
        productImage: "./assets/images/img_4.png",
        description: "Ноутбук Apple MacBook Air 13\" M1 8/256GB 2020 (MGN63) Spac...",
        oldPrice: "32 999",
        newPrice: "29 999"
    },
    {
        promotionText: "АКЦІЯ",
        promotion:"promotion",
        productImage: "./assets/images/img_5.png",
        description: "Ноутбук HP OmniBook 5 Laptop 16-ba1000ua (BF1L3EA) Glacier...",
        oldPrice: "34 999",
        newPrice: "28 999"
    }
];

let template = document.querySelector("#cardTemplate").innerHTML;
let output = document.querySelector(".container");

for (let i = 0; i < source.length; i++) {
    const cardData = source[i];
    let render = Mustache.render(template, cardData);
    output.insertAdjacentHTML("beforeend", render);
}