# 🎓 ARBU University Website - arbu.rasmiy domeniga joylashtirish

## ✅ Tayyor!

Sizning ARBU Universiteti veb-sayti **arbu.rasmiy** domeniga joylashtirish uchun tayyor!

---

## 🚀 Eng Oson Yo'l (5 daqiqa):

### 1-Qadam: Vercel'ga Yuklash

1. **Oching:** https://vercel.com
2. **Ro'yxatdan o'ting** (GitHub yoki email bilan)
3. **"Add New Project"** tugmasini bosing
4. **Papkani tortib tashlang:** `arbu-react-full` papkasini
5. **"Deploy"** tugmasini bosing
6. **Kuting:** 1-2 daqiqa
7. **Tayyor!** Vaqtinchalik URL olib olasiz

### 2-Qadam: arbu.rasmiy domenini qo'shish

1. Vercel dashboard'da loyihangizga kiring
2. **"Settings"** → **"Domains"** ga boring
3. **"Add"** tugmasini bosing
4. Yozing: `arbu.rasmiy`
5. DNS sozlamalarini ko'ring

### 3-Qadam: DNS Sozlash

Domen sotib olgan joyingizga (domain registrar) kiring va quyidagilarni qo'shing:

**A Record (asosiy domen):**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600
```

**CNAME Record (www):**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

### 4-Qadam: Tugadi!

- DNS sozlamalarini saqlang
- Vercel'da "Verify" tugmasini bosing
- 10-60 daqiqa kuting
- Saytingiz **https://arbu.rasmiy** da ishlaydi! 🎉
- SSL sertifikat avtomatik o'rnatiladi (BEPUL)

---

## 📁 O'zingizning Hosting'ga Joylashtirish

Agar sizda o'zingizning serveri yoki hosting bo'lsa:

### 1-Qadam: Fayllarni Yuklash

1. `dist` papkasidagi **barcha fayllarni** ko'chiring
2. FTP/SFTP orqali serveringizga ulaning (FileZilla, WinSCP)
3. Fayllarni `/public_html/` yoki `/www/` papkasiga yuklang
4. `.htaccess` faylini ham yuklang

### 2-Qadam: Domenni Ulash

Domen boshqaruv panelida:
```
Type: A
Name: @
Value: [Sizning Server IP manzilingiz]
TTL: 3600
```

### 3-Qadam: SSL O'rnatish

- cPanel bo'lsa: AutoSSL yoki Let's Encrypt ishlatiladi
- Qo'lda: `certbot --apache -d arbu.rasmiy -d www.arbu.rasmiy`

---

## 📋 Tekshirish Ro'yxati

Sayt ishga tushishidan oldin:

- [x] Build muvaffaqiyatli yaratildi
- [x] Barcha sahifalar ishlaydi
- [x] Til almashtirish (O'zbek/Rus/Ingliz) ishlaydi
- [x] Rasmlar yuklanadi
- [x] Responsive dizayn ishlaydi
- [ ] DNS sozlandi
- [ ] SSL sertifikat o'rnatildi
- [ ] Mobilda test qilindi
- [ ] Barcha linklar tekshirildi

---

## 🌐 Qaysi Hostingni Tanlash?

### Vercel (Tavsiya etiladi) ⭐
- ✅ BEPUL
- ✅ SSL avtomatik
- ✅ Jahon bo'ylab tez
- ✅ Sozlash kerak emas
- ✅ React uchun zo'r

### Netlify
- ✅ BEPUL
- ✅ Oson ishlatish
- ✅ SSL avtomatik

### O'zingizning Hostingi
- Fayllarni yuklash kerak
- SSL o'zingiz o'rnatish kerak
- To'liq nazorat ostida

---

## 📞 Yordam Kerakmi?

**Masalalar:**

1. **DNS ishlamayapti?**
   - 1 soat kuting
   - Brauzer cache'ni tozalang
   - Incognito rejimda sinab ko'ring

2. **404 xatolik?**
   - vercel.json va .htaccess tekshiring
   - Barcha fayllar yuklanganini tekshiring

3. **Rasmlar ko'rinmayapti?**
   - Rasm yo'llarini tekshiring
   - dist papkada rasmlar borligini tekshiring

---

## 📖 To'liq Qo'llanmalar

Proyektingizda mavjud:

- **ARBU_RASMIY_DEPLOYMENT.md** - To'liq qo'llanma (ingliz tilida)
- **QUICK_START.md** - Tezkor boshlash
- **DEPLOYMENT_GUIDE.md** - Umumiy qo'llanma

---

## 🎯 Tavsiya: Vercel

**Nima uchun Vercel?**
- Eng oson
- Bepul
- Tez
- SSL avtomatik
- arbu.rasmiy uchun mukammal

**Boshlash:**
1. https://vercel.com/new
2. Proyektni yuklang
3. Deploy tugmasini bosing
4. arbu.rasmiy domenini qo'shing
5. Tayyor! 🚀

---

## 🎉 Tayyor!

Sizning veb-saytingiz **arbu.rasmiy** domeniga joylashtirish uchun tayyor!

**Keyingi qadam:** Yuqoridagi yo'llardan birini tanlang va boshlang.

Omad yor bo'lsin! 🎓✨
