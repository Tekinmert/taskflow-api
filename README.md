# TaskFlow API

Node.js ve Express.js ile geliştirilmiş Görev ve Proje Yönetim Sistemi API'si.

## Kurulum

1. `npm install`
2. `.env` dosyasını düzenle (PORT ayarla)
3. `npm run dev` ile geliştirme modunda çalıştır

## API Endpoint'leri

| Metod | URL | Açıklama |
| :--- | :--- | :--- |
| GET | `/api/tasks` | Tüm görevleri listele (filtreleme + sayfalama desteği) |
| GET | `/api/tasks/:id` | Tek bir görevi getir |
| POST | `/api/tasks` | Yeni görev oluştur |
| PUT | `/api/tasks/:id` | Görevi güncelle |
| DELETE | `/api/tasks/:id` | Görevi sil |

### Örnek Filtreleme
- `/api/tasks?oncelik=yüksek`
- `/api/tasks?arama=proje`
- `/api/tasks?sayfa=1&limit=5`

## Teknolojiler
- Node.js
- Express.js
- FS Modülü (JSON dosya depolama) - Async/Await ile
- dotenv

## Geliştirici

Tekin Mert Ataman

GitHub:
https://github.com/Tekinmert
