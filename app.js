const form = document.querySelector("form");
const gunInput = document.getElementById("gun");
const ayInput = document.getElementById("ay");
const yilInput = document.getElementById("yil");

const sonucYil = document.getElementById("sonuc-yil");
const sonucAy = document.getElementById("sonuc-ay");
const sonucGun = document.getElementById("sonuc-gun");

form.addEventListener("submit", function (e) {
  e.preventDefault(); 

  const gun = parseInt(gunInput.value, 10);
  const ay = parseInt(ayInput.value, 10);
  const yil = parseInt(yilInput.value, 10);

  if (isNaN(gun) || isNaN(ay) || isNaN(yil)) {
    alert("Lütfen gün, ay ve yılı eksiksiz gir.");
    return;
  }

  const bugun = new Date();
  const dogumTarihi = new Date(yil, ay - 1, gun);

  
  if (
    dogumTarihi.getFullYear() !== yil ||
    dogumTarihi.getMonth() !== ay - 1 ||
    dogumTarihi.getDate() !== gun
  ) {
    alert("Geçerli bir tarih gir.");
    return;
  }

  if (dogumTarihi > bugun) {
    alert("Gelecek bir tarih giremezsin.");
    return;
  }

  let yasYil = bugun.getFullYear() - dogumTarihi.getFullYear();
  let yasAy = bugun.getMonth() - dogumTarihi.getMonth();
  let yasGun = bugun.getDate() - dogumTarihi.getDate();


  if (yasGun < 0) {
    yasAy--;
    const oncekiAySonGun = new Date(
      bugun.getFullYear(),
      bugun.getMonth(),
      0
    ).getDate();
    yasGun += oncekiAySonGun;
  }

 
  if (yasAy < 0) {
    yasYil--;
    yasAy += 12;
  }

  sonucYil.textContent = yasYil;
  sonucAy.textContent = yasAy;
  sonucGun.textContent = yasGun;
});