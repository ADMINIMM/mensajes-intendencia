const fs = require("fs");
let lines = fs.readFileSync("index.html", "utf8").split("\n");
// Sección 11 RESPALDO JSON: desde su encabezado hasta "Panel de eliminados" (exclusive)
const s = lines.findIndex((l) => l.includes("11. RESPALDO JSON (export/import)"));
const e = lines.findIndex((l, i) => i > s && l.includes("/* ---- Panel de eliminados ---- */"));
console.log("sección 11:", s + 1, "-", e, "(", e - s, "lines )");
if (s < 0 || e < 0) { console.error("marcadores no encontrados"); process.exit(1); }
lines.splice(s, e - s);
fs.writeFileSync("index.html", lines.join("\n"));
console.log("ok, lines:", lines.length);
