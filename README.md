# TaskFlow API 🚀

Node.js ve Express.js kullanılarak geliştirilmiş görev yönetimi REST API
projesidir.

## Proje Hakkında

TaskFlow API, kullanıcıların görev oluşturma, listeleme, güncelleme ve
silme işlemlerini gerçekleştirebildiği backend uygulamasıdır.

## Özellikler

-   Görev oluşturma
-   Görev listeleme
-   Görev detaylarını görüntüleme
-   Görev güncelleme
-   Görev silme
-   Önceliğe göre filtreleme
-   Görev arama
-   Sayfalama desteği
-   Logger Middleware kullanımı
-   Validation Middleware kullanımı

## Kullanılan Teknolojiler

-   Node.js
-   Express.js
-   JavaScript
-   REST API
-   JSON veri yönetimi
-   FS Modülü
-   dotenv

## Kurulum

``` bash
npm install
npm run dev
```

## API Endpoint'leri

  Method   Endpoint         Açıklama
  -------- ---------------- -------------------------
  GET      /api/tasks       Tüm görevleri listeleme
  GET      /api/tasks/:id   Tek görev görüntüleme
  POST     /api/tasks       Yeni görev oluşturma
  PUT      /api/tasks/:id   Görev güncelleme
  DELETE   /api/tasks/:id   Görev silme

## Filtreleme ve Arama

    GET /api/tasks?oncelik=yüksek
    GET /api/tasks?arama=proje
    GET /api/tasks?sayfa=1&limit=5

## API Testleri

Postman kullanılarak CRUD testleri yapılmıştır:

-   GET
-   POST
-   PUT
-   DELETE

## GitHub Repository

https://github.com/Tekinmert/taskflow-api

## Geliştirici

Tekin Mert Ataman
