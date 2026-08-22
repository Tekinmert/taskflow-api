const logger = (req, res, next) => {
    const baslangic = Date.now();
    // http://localhost:3000/api/users gibi bir URL isteği geldiğinde, bu middleware çalışacak ve loglama yapacak.
    res.on('finish', () => {
        const sure = Date.now() - baslangic;
        // 200-399 arası yeşil, 400+ kırmızı göster
        const renk = res.statusCode < 400 ? '\x1b[32m' : '\x1b[31m';
        const sifir = '\x1b[0m';
        console.log(
            `${renk}${res.statusCode}${sifir}`,
            `${req.method.padEnd(7)} ${req.url.padEnd(30)}`,
            `${sure}ms`
        );
    });

    next(); // Bir sonraki middleware'e geç.
};

module.exports = logger;