import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Black Opium-inspired DIY, 25 ml, ~18% parfum
Bahan (timbang 0,1 g): perfumer's alcohol/etanol 96% food-grade 20,5 g; vanillin kristal 1,2 g; coffee CO2 extract 0,8 g; jasmine sambac absolute 0,6 g; orange blossom absolute 0,5 g; pear accord 0,5 g; cedarwood EO 0,4 g; patchouli EO 0,3 g; pink pepper EO 0,2 g. Total 25,0 g (bahan wangi 4,5 g = 18%).
Cara: 1) Tuang alkohol ke botol kaca gelap bersih. 2) Masukkan vanillin, kocok sampai larut (boleh rendam botol tertutup di air suam). 3) Tambahkan semua bahan lain, kocok 1 menit. 4) Maceration 3 minggu di tempat gelap sejuk, kocok pelan tiap 2-3 hari; minggu ke-2 tes di kertas—bila kopi terlalu pahit, tambah vanillin 0,1 g. 5) Diamkan 2 hari, saring kertas kopi bila keruh, pindah ke botol spray 30 ml.
Safety: patch-test lipatan siku dalam 24 jam; stop bila gatal/merah. Jangan semprot kulit luka, wajah/mata, dekat api (alkohol mudah terbakar). Terinspirasi notes publik, bukan duplikat persis.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
