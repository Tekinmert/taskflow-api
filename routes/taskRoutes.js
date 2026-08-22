const express = require('express');
const router = express.Router();
const { gorevleriOku, gorevleriKaydet } = require('../utils/dosya');
const { gorevDogrula } = require('../middleware/validation');

// ----- 1. GET /tasks (Tümünü Listele + Filtreleme + Arama + Sayfalama) -----
router.get('/', async (req, res) => {
    try {
        let gorevler = await gorevleriOku(); // Dosyadan oku (Slayttaki notlarioku)
        const { oncelik, arama, sayfa = 1, limit = 10 } = req.query;

        // --- Filtreleme: Öncelik ---
        if (oncelik) {
            gorevler = gorevler.filter(g => g.oncelik === oncelik);
        }

        // --- Arama: search (Başlık veya Açıklamada geçen) ---
        if (arama) {
            const aranan = arama.toLowerCase();
            gorevler = gorevler.filter(g =>
                g.baslik.toLowerCase().includes(aranan) ||
                g.aciklama.toLowerCase().includes(aranan)
            );
        }

        // --- Sıralama: createdAt (Yeni -> Eski) ---
        gorevler.sort((a, b) => a.id - b.id); // ID'ye göre sıralama (küçükten büyüğe)

        // --- Sayfalama ---
        const sayfaNo = Math.max(1, Number(sayfa));
        const limitNo = Math.min(20, Math.max(1, Number(limit)));
        const toplam = gorevler.length;
        const toplamSayfa = Math.ceil(toplam / limitNo);
        const bas = (sayfaNo - 1) * limitNo;
        const data = gorevler.slice(bas, bas + limitNo);

        // --- Yanıtı JSON olarak gönder ---
        res.json({
            basarili: true,
            toplam: toplam,
            sayfa: sayfaNo,
            toplamSayfa: toplamSayfa,
            oncekiSayfa: sayfaNo > 1 ? sayfaNo - 1 : null,
            sonrakiSayfa: sayfaNo < toplamSayfa ? sayfaNo + 1 : null,
            data: data
        });
    } catch (err) {
        console.error('GET /tasks hatasi:', err);
        res.status(500).json({ basarili: false, hata: 'Sunucu hatası' });
    }
});

// ----- 2. GET /tasks/:id (Tek Görev Detayı) -----
router.get('/:id', async (req, res) => {
    try {
        const gorevler = await gorevleriOku();
        const id = Number(req.params.id);
        const gorev = gorevler.find(g => g.id === id);

        if (!gorev) {
            return res.status(404).json({
                basarili: false,
                hata: `${id} ID'li görev bulunamadı!`
            });
        }

        res.json({ basarili: true, data: gorev });
    } catch (err) {
        console.error('GET /tasks/:id hatasi:', err);
        res.status(500).json({ basarili: false, hata: 'Sunucu hatası' });
    }
});

// ----- 3. POST /tasks (Yeni Görev Ekle) -----
router.post('/', gorevDogrula, async (req, res) => {
    try {
        const gorevler = await gorevleriOku();
        const { baslik, aciklama, oncelik,atanan , durum } = req.body;

        // Yeni görev nesnesi oluştur (ID'yi otomatik ver)
        const yeniGorev = {
            id: gorevler.length > 0 ? gorevler[gorevler.length - 1].id + 1 : 1,
            baslik: baslik,
            aciklama: aciklama || '',
            oncelik: oncelik || 'orta',
            atanan: atanan || 'Atanmamış',
            durum: durum || 'beklemede',
            olusturulmaTarihi: new Date().toISOString()
        };

        gorevler.push(yeniGorev);
        await gorevleriKaydet(gorevler); // Dosyaya kaydet

        res.status(201).json({
            basarili: true,
            mesaj: 'Görev oluşturuldu',
            data: yeniGorev
        });
    } catch (err) {
        console.error('POST /tasks hatasi:', err);
        res.status(500).json({ basarili: false, hata: 'Sunucu hatası' });
    }
});

// ----- 4. PUT /tasks/:id (Görev Güncelle) -----
router.put('/:id', gorevDogrula, async (req, res) => {
    try {
        const gorevler = await gorevleriOku();
        const id = Number(req.params.id);
        const index = gorevler.findIndex(g => g.id === id);

        if (index === -1) {
            return res.status(404).json({
                basarili: false,
                hata: 'Güncellenecek görev bulunamadı!'
            });
        }

        const eskiKayit = gorevler[index];
        const guncelleme = req.body;

        gorevler[index] = {
            ...eskiKayit,
            ...guncelleme,
            id: eskiKayit.id,
            olusturulmaTarihi: eskiKayit.olusturulmaTarihi
        };

        await gorevleriKaydet(gorevler);

        res.json({
            basarili: true,
            mesaj: 'Görev güncellendi',
            onceki: eskiKayit,
            guncel: gorevler[index]
        });
    } catch (err) {
        console.error('PUT /tasks/:id hatasi:', err);
        res.status(500).json({ basarili: false, hata: 'Sunucu hatası' });
    }
});

// ----- 5. DELETE /tasks/:id (Görev Sil) -----
router.delete('/:id', async (req, res) => {
    try {
        let gorevler = await gorevleriOku();
        const id = Number(req.params.id);
        const index = gorevler.findIndex(g => g.id === id);

        if (index === -1) {
            return res.status(404).json({
                basarili: false,
                hata: 'Silinecek görev bulunamadı!'
            });
        }

        const silinenGorev = gorevler.splice(index, 1)[0];
        await gorevleriKaydet(gorevler);

        res.json({
            basarili: true,
            mesaj: 'Görev silindi',
            silinen: silinenGorev
        });
    } catch (err) {
        console.error('DELETE /tasks/:id hatasi:', err);
        res.status(500).json({ basarili: false, hata: 'Sunucu hatası' });
    }
});

module.exports = router;