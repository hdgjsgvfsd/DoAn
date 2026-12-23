// Du lieu va xu ly hien thi chi tiet mon an
const dishes = {
    bac: [
        { name: "Phở Hà Nội", place: "Hà Nội", image: "pho_ha_noi.jpg", intro: "Nước dùng trong, thơm mùi quế hồi; ăn cùng bánh phở mềm và thịt.", story: "Phở là món ăn tiêu biểu của Hà Nội. Nước dùng thường được ninh từ xương và tạo hương thơm bằng các loại gia vị.", ingredients: "Bánh phở, thịt bò hoặc gà, xương, hành, gừng, quế, hồi và rau thơm.", method: "Ninh xương lấy nước dùng, nướng thơm hành gừng và gia vị, nêm vừa ăn rồi chan lên bánh phở cùng thịt." },
        { name: "Bún chả", place: "Hà Nội", image: "bun_cha.jpg", intro: "Thịt nướng ăn cùng bún, nước chấm và rau sống.", story: "Bún chả là món ăn quen thuộc của Hà Nội, nổi bật với chả thịt nướng thơm và bát nước chấm chua ngọt.", ingredients: "Bún, thịt heo, nước mắm, đường, giấm, tỏi, ớt và rau sống.", method: "Ướp thịt với gia vị, nướng chín, pha nước chấm và dùng cùng bún, rau sống." },
        { name: "Bún thang", place: "Hà Nội", image: "bun_thang.jpg", intro: "Món bún có nhiều nguyên liệu thái sợi, nước dùng thanh.", story: "Bún thang được biết đến bởi cách chuẩn bị cầu kỳ, các nguyên liệu được thái nhỏ và trình bày hài hòa.", ingredients: "Bún, thịt gà, trứng, giò lụa, tôm khô, nấm và rau răm.", method: "Nấu nước dùng gà, chuẩn bị từng nguyên liệu riêng, thái sợi và xếp lên bát bún trước khi chan." },
        { name: "Chả cá Lã Vọng", place: "Hà Nội", image: "cha_ca_la_vong.jpg", intro: "Cá ướp nghệ, nướng rồi đảo cùng thì là và hành lá.", story: "Món ăn gắn với Hà Nội, thường dùng nóng cùng bún, lạc rang và mắm tôm pha.", ingredients: "Cá, nghệ, riềng, mẻ, thì là, hành lá, bún và lạc rang.", method: "Ướp cá với gia vị, nướng sơ rồi làm nóng cùng thì là và hành; ăn kèm bún và nước chấm." }
    ],
    trung: [
        { name: "Bún bò Huế", place: "Huế", image: "bun_bo_hue.jpg", intro: "Nước dùng đậm đà, thơm sả, có vị cay đặc trưng.", story: "Bún bò Huế là món tiêu biểu của cố đô, thường có thịt bò, giò heo và rau sống.", ingredients: "Bún sợi to, thịt bò, giò heo, sả, mắm ruốc, ớt và rau sống.", method: "Nấu nước dùng với sả và gia vị, nêm mắm ruốc vừa phải rồi dùng nóng với bún và các loại thịt." },
        { name: "Mì Quảng", place: "Quảng Nam", image: "mi_quang.jpg", intro: "Sợi mì vàng, ít nước dùng, ăn với tôm, thịt, rau và bánh tráng mè.", story: "Mì Quảng có phần nước nhưn xâm xấp, vị đậm và thường ăn cùng rau sống, đậu phộng.", ingredients: "Mì Quảng, tôm, thịt, trứng cút, đậu phộng, bánh tráng và rau sống.", method: "Nấu phần nhân tôm thịt và nước nhưn; xếp mì, rau, nhân rồi chan lượng nước vừa đủ." },
        { name: "Cao lầu", place: "Hội An, Quảng Nam", image: "cao_lau.jpg", intro: "Sợi mì dai, thịt xá xíu, rau Trà Quế và bánh giòn.", story: "Cao lầu gắn với phố cổ Hội An, có cách chế biến và phối hợp nguyên liệu mang dấu ấn địa phương.", ingredients: "Mì cao lầu, thịt heo, rau sống, giá, bánh chiên và nước xốt.", method: "Chuẩn bị thịt xá xíu, trụng mì, xếp rau và thịt rồi rưới nước xốt." },
        { name: "Bánh bèo chén", place: "Huế", image: "banh_beo_chen.jpg", intro: "Bánh nhỏ mềm, phủ tôm chấy, tóp mỡ và hành phi.", story: "Bánh bèo thường được đựng trong chén nhỏ, ăn cùng nước mắm pha.", ingredients: "Bột gạo, tôm, hành, dầu, nước mắm và ớt.", method: "Hấp bột gạo trong chén nhỏ, chuẩn bị tôm chấy và nước mắm để dùng kèm." }
    ],
    nam: [
        { name: "Cơm tấm", place: "TP. Hồ Chí Minh", image: "com_tam.jpg", intro: "Hạt tấm mềm ăn cùng sườn nướng, bì, chả trứng và nước mắm.", story: "Từ món ăn bình dị, cơm tấm trở thành một biểu tượng ẩm thực quen thuộc của Sài Gòn.", ingredients: "Gạo tấm, sườn heo, trứng, bì, dưa leo, đồ chua và nước mắm.", method: "Nấu cơm tấm, nướng sườn đã ướp, chuẩn bị chả và đồ ăn kèm rồi trình bày trên đĩa." },
        { name: "Hủ tiếu Nam Vang", place: "Nam Bộ", image: "hu_tieu_nam_vang.jpg", intro: "Tô hủ tiếu có nước dùng thanh, kết hợp tôm, thịt và trứng cút.", story: "Món ăn phổ biến ở miền Nam, thể hiện sự giao thoa ẩm thực trong cộng đồng cư dân đô thị.", ingredients: "Hủ tiếu, tôm, thịt heo, gan, trứng cút, xương và hành phi.", method: "Nấu nước dùng, chuẩn bị các loại topping, trụng hủ tiếu và chan nước dùng." },
        { name: "Lẩu mắm", place: "Miền Tây Nam Bộ", image: "lau_mam.jpg", intro: "Nồi lẩu thơm mắm cá, ăn với cá, tôm, rau đồng và bún.", story: "Lẩu mắm thể hiện sự phong phú của sản vật sông nước và thói quen ăn uống quây quần miền Tây.", ingredients: "Mắm cá, cá, tôm, thịt, cà tím, sả, rau đồng và bún.", method: "Nấu mắm lọc lấy nước, nêm cùng sả và gia vị; thêm nguyên liệu và rau khi ăn." },
        { name: "Bánh xèo miền Tây", place: "Miền Tây Nam Bộ", image: "banh_xeo.jpg", intro: "Bánh vàng giòn, nhân tôm thịt và giá, cuốn rau sống chấm nước mắm.", story: "Bánh xèo miền Tây thường có kích thước lớn, vỏ mỏng giòn và nhiều rau ăn kèm.", ingredients: "Bột gạo, nước cốt dừa, nghệ, tôm, thịt, giá và rau sống.", method: "Pha bột, tráng mỏng trên chảo nóng, thêm nhân và gập bánh khi vỏ vàng giòn." }
    ]
};

const extraDetails = {
    "Phở Việt Nam": {
        "place": "Nhiều địa phương",
        "ingredients": "Bánh phở, xương bò hoặc gà, thịt, hành, gừng, quế, hồi và rau thơm.",
        "story": "Phở là món nước quen thuộc của Việt Nam. Nét đặc trưng nằm ở nước dùng được ninh từ xương cùng các gia vị thơm, kết hợp bánh phở mềm và thịt.",
        "method": "Ninh xương để lấy nước dùng, nướng thơm hành gừng và gia vị, nêm nước dùng rồi chan lên bánh phở cùng thịt và rau thơm."
    },
    "Bánh mì Việt Nam": {
        "place": "Nhiều địa phương",
        "ingredients": "Bánh mì, pate, thịt hoặc chả, dưa leo, đồ chua, rau thơm và nước xốt.",
        "story": "Bánh mì Việt Nam có lớp vỏ giòn, ruột mềm và phần nhân đa dạng. Món ăn thể hiện sự kết hợp giữa nguyên liệu quen thuộc và cách nêm nếm riêng của người Việt.",
        "method": "Làm nóng bánh mì, thêm nhân tùy khẩu vị, rau thơm, đồ chua và nước xốt rồi dùng khi bánh còn giòn."
    },
    "Bún chả Hà Nội": {
        "place": "Hà Nội",
        "ingredients": "Bún, thịt heo, nước mắm, giấm, đường, tỏi, ớt và rau sống.",
        "story": "Bún chả là món ăn đặc trưng của Hà Nội, gồm chả thịt nướng thơm dùng cùng bún, nước chấm pha và rau sống.",
        "method": "Ướp thịt với gia vị, nướng chín; pha nước chấm chua ngọt và ăn kèm bún cùng rau sống."
    },
    "Bánh xèo": {
        "place": "Nam Bộ và nhiều vùng miền",
        "ingredients": "Bột gạo, nghệ, nước cốt dừa tùy vùng, tôm, thịt, giá và rau sống.",
        "story": "Bánh xèo có lớp vỏ vàng giòn, phần nhân tôm thịt và giá. Món thường được cuốn cùng rau sống rồi chấm nước mắm.",
        "method": "Pha bột, tráng mỏng trên chảo nóng, cho nhân vào, gập bánh khi vỏ chín giòn và dùng kèm rau."
    },
    "Gỏi cuốn": {
        "place": "Nam Bộ",
        "ingredients": "Bánh tráng, tôm, thịt heo, bún, xà lách, hẹ và rau thơm.",
        "story": "Gỏi cuốn là món cuốn tươi mát, phối hợp tôm thịt, bún và rau trong lớp bánh tráng mỏng.",
        "method": "Luộc tôm và thịt, chuẩn bị rau và bún, cuốn các nguyên liệu bằng bánh tráng rồi dùng với nước chấm."
    },
    "Cà phê sữa đá": {
        "place": "Việt Nam",
        "ingredients": "Cà phê rang xay, sữa đặc và đá viên.",
        "story": "Cà phê sữa đá là thức uống phổ biến, có vị đắng thơm của cà phê hòa cùng vị ngọt béo của sữa đặc.",
        "method": "Cho cà phê vào phin, rót nước nóng để cà phê nhỏ giọt, khuấy cùng sữa đặc và thêm đá."
    },
    "Bánh chưng": {
        "place": "Miền Bắc và nhiều vùng miền",
        "ingredients": "Gạo nếp, đậu xanh, thịt heo, lá dong và lạt buộc.",
        "story": "Bánh chưng vuông là món ăn gắn với Tết cổ truyền, thường được chuẩn bị trong dịp sum họp gia đình.",
        "method": "Ngâm nếp và đậu, sơ chế thịt, gói nhân bằng lá dong rồi luộc bánh trong nhiều giờ đến khi chín."
    },
    "Thịt kho trứng": {
        "place": "Nam Bộ",
        "ingredients": "Thịt heo, trứng, nước mắm, đường, nước dừa và gia vị.",
        "story": "Thịt kho trứng thường xuất hiện trong mâm cơm ngày Tết miền Nam. Thịt mềm, trứng thấm gia vị và nước kho đậm đà.",
        "method": "Thắng nước màu, kho thịt với nước dừa và gia vị đến mềm, sau đó cho trứng đã luộc vào kho thấm."
    },
    "Dưa món": {
        "place": "Miền Trung",
        "ingredients": "Cà rốt, củ cải, đu đủ hoặc củ kiệu, nước mắm, đường.",
        "story": "Dưa món là món ăn kèm ngày Tết, có vị mặn ngọt và độ giòn, giúp cân bằng các món ăn nhiều đạm.",
        "method": "Thái rau củ, phơi hoặc sấy se mặt, sau đó ngâm trong hỗn hợp nước mắm đường đã nấu để nguội."
    },
    "Bánh ít lá gai": {
        "place": "Bình Định và miền Trung",
        "ingredients": "Lá gai, bột nếp, đậu xanh hoặc dừa, đường và lá chuối.",
        "story": "Bánh có lớp vỏ dẻo thơm từ lá gai, thường có nhân đậu xanh hoặc dừa. Đây là loại bánh truyền thống quen thuộc ở miền Trung.",
        "method": "Nấu lá gai cho mềm rồi xay nhuyễn, trộn với bột nếp, bọc nhân và gói lá chuối trước khi hấp chín."
    },
    "Bánh bò thốt nốt": {
        "place": "An Giang và miền Tây",
        "ingredients": "Đường thốt nốt, bột gạo, bột năng, nước cốt dừa và men.",
        "story": "Bánh bò thốt nốt có màu vàng nâu, kết cấu xốp với nhiều lỗ khí nhỏ và hương thơm đặc trưng của đường thốt nốt.",
        "method": "Hòa đường thốt nốt, trộn bột và men, ủ bột cho nở rồi hấp chín."
    },
    "Bánh da lợn": {
        "place": "Nam Bộ",
        "ingredients": "Bột năng, bột gạo, đậu xanh, nước cốt dừa và đường.",
        "story": "Bánh da lợn nổi bật với nhiều lớp màu xen kẽ, mềm dẻo và có vị béo của nước cốt dừa.",
        "method": "Pha riêng phần bột lá dứa và phần đậu xanh, đổ từng lớp vào khuôn và hấp lần lượt đến khi bánh chín."
    },
    "Bánh cuốn": {
        "place": "Miền Bắc",
        "ingredients": "Bột gạo, bột năng, thịt heo, mộc nhĩ, hành phi và nước mắm.",
        "story": "Bánh cuốn có lớp bánh mỏng, mềm, thường cuốn nhân thịt và mộc nhĩ, ăn cùng hành phi và nước chấm.",
        "method": "Tráng bột thành lớp mỏng trên mặt hấp, thêm nhân đã xào chín, cuộn bánh và dùng nóng."
    },
    "Chè sen long nhãn": {
        "place": "Huế và nhiều địa phương",
        "ingredients": "Hạt sen, long nhãn, đường phèn và nước.",
        "story": "Món chè kết hợp vị bùi của hạt sen với vị ngọt dịu của long nhãn, thường được dùng như món tráng miệng.",
        "method": "Nấu hạt sen đến mềm, lồng hạt sen vào long nhãn nếu dùng long nhãn khô, sau đó nấu cùng nước đường phèn."
    },
    "Bánh tráng nướng": {
        "place": "Đà Lạt và nhiều địa phương",
        "ingredients": "Bánh tráng, trứng, hành lá, tôm khô, xúc xích hoặc các loại topping.",
        "story": "Bánh tráng nướng có lớp đế giòn, bên trên là trứng và nhiều loại topping, thường được gọi vui là pizza Việt Nam.",
        "method": "Đặt bánh tráng lên bếp, thêm trứng và topping, dàn đều rồi nướng đến khi bánh giòn."
    },
    "Cà phê phin": {
        "place": "Việt Nam",
        "ingredients": "Cà phê xay, nước nóng và phin pha cà phê.",
        "story": "Cà phê phin là cách pha truyền thống, để nước nóng thấm qua bột cà phê và nhỏ giọt chậm xuống ly.",
        "method": "Cho cà phê vào phin, nén nhẹ, tráng phin bằng nước nóng rồi châm nước và chờ cà phê nhỏ giọt."
    },
    "Trà sen": {
        "place": "Hà Nội và nhiều vùng trồng sen",
        "ingredients": "Trà xanh hoặc trà mạn và hương sen.",
        "story": "Trà sen có hương thơm thanh dịu của hoa sen, thường được dùng khi tiếp khách hoặc thưởng trà.",
        "method": "Ướp trà với gạo sen hoặc hương sen theo phương pháp phù hợp, sau đó pha bằng nước nóng vừa nhiệt độ."
    },
    "Nước mía": {
        "place": "Khắp Việt Nam",
        "ingredients": "Mía tươi và đá viên; có thể thêm tắc tùy khẩu vị.",
        "story": "Nước mía là thức uống giải khát quen thuộc, có vị ngọt tự nhiên từ mía và thường được dùng lạnh.",
        "method": "Làm sạch mía, ép lấy nước, lọc bã và thêm đá hoặc một ít tắc khi thưởng thức."
    }
};
const modal = document.getElementById("dishModal");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");

function openDishDetail(dish, imagePath) {
    if (!dish || !modal) return;

    modalTitle.textContent = dish.name;
    modalContent.innerHTML = `
        <img class="detail-image" src="${imagePath}" alt="${dish.name}">
        <p><b>Địa phương:</b> ${dish.place}</p>
        <p>${dish.story}</p>
        <h3>Nguyên liệu tiêu biểu</h3>
        <p>${dish.ingredients}</p>
        <h3>Cách chế biến khái quát</h3>
        <p>${dish.method}</p>
    `;

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function showDish(region, index, card) {
    const dish = dishes[region] && dishes[region][index];
    if (!dish) return;

    const image = card.querySelector(".food-photo img");
    const imagePath = image ? image.getAttribute("src") : "image/" + dish.image;
    openDishDetail(dish, imagePath);
}

function showCardDetails(card) {
    const title = card.querySelector("h3");
    const image = card.querySelector(".food-photo img");
    const intro = card.querySelector(".dish-body p");
    if (!title || !image) return;

    const name = title.textContent.trim();
    const details = extraDetails[name];
    const dish = details ? {
        name: name,
        place: details.place,
        story: details.story,
        ingredients: details.ingredients,
        method: details.method
    } : {
        name: name,
        place: "Ẩm thực Việt Nam",
        story: intro ? intro.textContent.trim() : "Món ăn mang hương vị đặc trưng trong văn hóa ẩm thực Việt Nam.",
        ingredients: "Nguyên liệu được lựa chọn tùy theo cách chế biến và đặc trưng của từng địa phương.",
        method: "Món ăn được sơ chế và chế biến theo cách truyền thống của từng vùng miền."
    };

    openDishDetail(dish, image.getAttribute("src"));
}

function closeDish() {
    if (!modal) return;
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.querySelectorAll("[data-dish]").forEach(function (button) {
    button.addEventListener("click", function (event) {
        event.stopPropagation();
        const card = button.closest(".dish-card");
        showDish(button.dataset.region, Number(button.dataset.dish), card);
    });
});

document.querySelectorAll(".dish-card").forEach(function (card) {
    card.addEventListener("click", function (event) {
        if (event.target.closest("a, button")) return;

        const detailButton = card.querySelector("[data-dish]");
        if (detailButton) {
            showDish(
                detailButton.dataset.region,
                Number(detailButton.dataset.dish),
                card
            );
        } else {
            showCardDetails(card);
        }
    });

    card.addEventListener("keydown", function (event) {
        if (event.key !== "Enter" && event.key !== " ") return;
        if (event.target.closest("a, button")) return;
        event.preventDefault();
        card.click();
    });
});

document.querySelectorAll(".close").forEach(function (button) {
    button.addEventListener("click", closeDish);
});

if (modal) {
    modal.addEventListener("click", function (event) {
        if (event.target === modal) closeDish();
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeDish();
    });
}

const search = document.getElementById("dishSearch");
if (search) {
    search.addEventListener("input", function () {
        const keyword = search.value.toLocaleLowerCase("vi");
        let visibleCount = 0;

        document.querySelectorAll(".dish-card").forEach(function (card) {
            const isVisible = card.textContent.toLocaleLowerCase("vi").includes(keyword);
            card.style.display = isVisible ? "flex" : "none";
            if (isVisible) visibleCount++;
        });

        const emptyState = document.getElementById("emptyState");
        if (emptyState) emptyState.style.display = visibleCount ? "none" : "block";
    });
}
