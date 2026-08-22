const fs = require('fs');
const path = require('path');

const fsPromises = fs.promises;
const DOSYA_YOLU = path.join(__dirname, '../data/tasks.json');

async function gorevleriOku() {
    try {
        try {
            await fsPromises.access(DOSYA_YOLU);
        } catch {
            return [];
        }
        const icerik = await fsPromises.readFile(DOSYA_YOLU, 'utf8');
        return JSON.parse(icerik);
    } catch (err) {
        console.error('Dosya okunurken hata:', err.message);
        return [];
    }
}
async function gorevleriKaydet(gorevler) {
    try {
        const json = JSON.stringify(gorevler, null, 2);
        await fsPromises.writeFile(DOSYA_YOLU, json, 'utf8');
        return true;
    } catch (err) {
        console.error('Dosya yazılırken hata:', err.message);
        return false;
    }
}

module.exports = { gorevleriOku, gorevleriKaydet };