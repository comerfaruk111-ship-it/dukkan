let sepet = [];

function sepeteEkle(urun, fiyat) {
    let bulundu = sepet.find(x => x.urun === urun);

    if (bulundu) {
        bulundu.adet++;
    } else {
        sepet.push({
            urun: urun,
            fiyat: fiyat,
            adet: 1
        });
    }

    sepetiGoster();
}

function azalt(index) {
    sepet[index].adet--;

    if (sepet[index].adet <= 0) {
        sepet.splice(index, 1);
    }

    sepetiGoster();
}

function arttir(index) {
    sepet[index].adet++;
    sepetiGoster();
}

function sepetiGoster() {
    let liste = document.getElementById("sepetListesi");
    liste.innerHTML = "";

    let toplam = 0;

    sepet.forEach((item, index) => {
        toplam += item.fiyat * item.adet;

        let li = document.createElement("li");

        li.innerHTML =
            `${item.urun} (${item.adet})
            <button onclick="azalt(${index})">-</button>
            <button onclick="arttir(${index})">+</button>`;

        liste.appendChild(li);
    });

    document.getElementById("toplam").innerText =
        "Toplam: " + toplam + " TL";
}

function whatsappSiparis() {

    let adsoyad = document.getElementById("adsoyad").value;
    let teslim = document.getElementById("teslim").value;

    let mesaj = "Merhaba, sipariş vermek istiyorum.%0A%0A";
    let toplam = 0;

    sepet.forEach(item => {
        mesaj += "- " + item.urun + " x " + item.adet + "%0A";
        toplam += item.fiyat * item.adet;
    });

    mesaj += "%0AToplam: " + toplam + " TL";
    mesaj += "%0AAd Soyad: " + adsoyad;
    mesaj += "%0ATeslim Saati: " + teslim;

    window.open(
        "https://wa.me/905465865131?text=" + mesaj,
        "_blank"
    );
}