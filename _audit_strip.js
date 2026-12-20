const fs = require("fs");
let lines = fs.readFileSync("index.html", "utf8").split("\n");

// 1) bloque faq.js completo (sus dos etiquetas incluidas)
let start = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("faq.js v2.0")) { start = i - 1; break; }
}
while (start > 0 && !lines[start].startsWith("<script")) start--;
let end = -1;
for (let i = start; i < lines.length; i++) { if (lines[i].includes("</script>")) { end = i; break; } }
console.log("faq block:", start + 1, "-", end + 1, "(", end - start + 1, "lines )");
lines.splice(start, end - start + 1);

// 2) input de respaldo muerto
const ii = lines.findIndex((l) => l.includes('id="input-respaldo"'));
console.log("input-respaldo at", ii + 1);
lines.splice(ii, 1);

// 3) boot script tras el </script> de sync (ultimo antes de video-modal)
const vm = lines.findIndex((l) => l.includes('id="video-modal"'));
let lastClose = -1;
for (let i = vm; i >= 0; i--) { if (lines[i].trim() === "</script>") { lastClose = i; break; } }
console.log("sync close at", lastClose + 1);
lines.splice(lastClose + 1, 0, "<script>", '"use strict";', "/* v4.7.2: arranque (antes lo hacia faq.js, eliminado en auditoria) */", "initApp();", "</script>");

fs.writeFileSync("index.html", lines.join("\n"));
console.log("done, new line count", lines.length);
