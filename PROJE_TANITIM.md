# TaskFlow API - Proje Tanıtım Dokümanı

## Proje Amacı

TaskFlow API, görev ve proje yönetimi süreçlerini kolaylaştırmak amacıyla geliştirilmiş bir REST API projesidir.

Bu sistem ile görevler oluşturulabilir, listelenebilir, detayları görüntülenebilir, güncellenebilir ve silinebilir. Ayrıca görevlerin öncelik durumlarına göre filtrelenmesi ve sayfalama işlemleri desteklenmektedir.

## Proje Senaryosu

TaskFlow API, ekip içerisinde yürütülen projelerde görevlerin daha düzenli takip edilmesini sağlamak amacıyla geliştirilmiştir.

Projelerde zaman içerisinde birçok görev oluşturulabilir, bu görevlerin öncelik seviyeleri ve mevcut durumları değişebilir. Görevlerin manuel olarak takip edilmesi yerine merkezi bir sistem üzerinden yönetilmesi, ekiplerin iş süreçlerini daha kolay takip etmesine yardımcı olur.

Bu proje ile kullanıcılar görev oluşturabilir, mevcut görevleri görüntüleyebilir, görev bilgilerini güncelleyebilir ve tamamlanan veya gereksiz görevleri silebilir. Ayrıca görevler öncelik seviyelerine göre filtrelenebilir ve belirli kriterlere göre listelenebilir.

## Sistem Özeti

TaskFlow API, Node.js ve Express.js kullanılarak geliştirilmiş bir backend uygulamasıdır.

Sistem içerisinde aşağıdaki işlemler gerçekleştirilmektedir:

- Yeni görev oluşturma
- Tüm görevleri listeleme
- Görev detaylarını görüntüleme
- Görev bilgilerini güncelleme
- Görev silme
- Önceliğe göre filtreleme
- Arama işlemleri
- Sayfalama desteği

Uygulamada REST API mimarisi kullanılmıştır. İsteklerin takibi için Logger Middleware geliştirilmiş, veri yönetimi için JSON dosya yapısından yararlanılmıştır.

## Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- dotenv
- File System Module
- REST API

## Sonuç

TaskFlow API, temel görev yönetimi ihtiyaçlarını karşılayan, sade ve anlaşılır bir backend uygulamasıdır. Proje içerisinde REST API geliştirme, middleware kullanımı, routing yapısı ve CRUD işlemleri uygulanmıştır.