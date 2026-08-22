// src/app.js
const express = require('express');
const logger = require('../middleware/logger');
const taskRoutes = require('../routes/taskRoutes');

const app = express();

app.use(express.json());
app.use(logger);

// Tüm görevlerle ilgili istekler /api/tasks ile başlar
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
    res.json({
        mesaj: 'TaskFlow API çalışıyor!',
        not: 'Tüm istekler /api/tasks ile başlamalıdır.',
        endpoints: {
            'Tüm Görevler': 'GET /api/tasks',
            'Filtreli': 'GET /api/tasks?oncelik=yuksek&arama=proje&sayfa=1&limit=5',
            'Tek Görev': 'GET /api/tasks/:id',
            'Ekle': 'POST /api/tasks',
            'Güncelle': 'PUT /api/tasks/:id',
            'Sil': 'DELETE /api/tasks/:id'
        }
    });
});

// 404 - En sona!
app.use((req, res) => {
    res.status(404).json({
        hata: 'Sayfa bulunamadı',
        url: req.url,
        metod: req.method
    });
});

// Hata yakalayıcı (4 parametreli)
app.use((err, req, res, next) => {
    console.error('Hata:', err.message);
    res.status(err.status || 500).json({
        basarili: false,
        hata: err.message || 'Sunucu hatası!'
    });
});

module.exports = app;