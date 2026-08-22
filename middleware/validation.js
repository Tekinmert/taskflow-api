const gorevDogrula = (req, res, next) => {
    const { baslik, aciklama } = req.body;
    const hatalar = [];

    // ---- BAŞLIK KONTROLÜ ----
    // Eğer POST ise başlık ZORUNLU
    if (req.method === 'POST') {
        if (!baslik || baslik.trim().length < 3) {
            hatalar.push('Başlık (baslik) en az 3 karakter olmalıdır.');
        } else if (baslik.trim().length > 50) {
            hatalar.push('Başlık (baslik) en fazla 50 karakter olmalıdır.');
        }
    } 
    // Eğer PUT ise ve başlık GÖNDERİLMİŞSE kontrol et
    else if (req.method === 'PUT' && baslik !== undefined) {
        if (baslik.trim().length < 3) {
            hatalar.push('Başlık (baslik) en az 3 karakter olmalıdır.');
        } else if (baslik.trim().length > 50) {
            hatalar.push('Başlık (baslik) en fazla 50 karakter olmalıdır.');
        }
    }

    // ---- AÇIKLAMA KONTROLÜ ----
    // Açıklama gönderilmişse kontrol et
    if (aciklama !== undefined && aciklama.trim().length < 5) {
        hatalar.push('Açıklama (aciklama) en az 5 karakter olmalıdır.');
    }

    // ---- HATA VARSA DÖNDÜR ----
    if (hatalar.length > 0) {
        return res.status(400).json({
            basarili: false,
            hatalar: hatalar
        });
    }

    if (baslik) req.body.baslik = baslik.trim();     
    if (aciklama) req.body.aciklama = aciklama.trim();

    next(); // Her şey temiz, devam et!
};

module.exports = { gorevDogrula };