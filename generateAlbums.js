const fs = require("fs");
const path = require("path");

const SONGS_DIR = path.join(__dirname, "songs");

const albums = [];

fs.readdirSync(SONGS_DIR, { withFileTypes: true }).forEach(dir => {
    if (!dir.isDirectory()) return;

    const folder = dir.name;
    const folderPath = path.join(SONGS_DIR, folder);

    const files = fs.readdirSync(folderPath);

    const songs = files.filter(f =>
        f.toLowerCase().endsWith(".mp3")
    );

    if (songs.length === 0) return;

    // Optional sanity checks (warnings only)
    if (!files.includes("info.json")) {
        console.warn(`⚠️  info.json missing in "${folder}"`);
    }
    if (!files.includes("cover.jpg")) {
        console.warn(`⚠️  cover.jpg missing in "${folder}"`);
    }

    albums.push({ folder, songs });
});

fs.writeFileSync(
    path.join(SONGS_DIR, "albums.json"),
    JSON.stringify(albums, null, 2)
);

console.log("albums.json generated successfully ✅");
