// Asegura que la Consulta cargue el puente con el Estimador (estimador/puente.js) y la firma de realización (firma.js).
// Si se sube un index.html nuevo de la Consulta sin esas líneas, las vuelve a agregar. No cambia nada más.
// Uso: node estimador/herramientas/enlazar_consulta.js <carpeta de la Consulta>
const fs = require("fs"), path = require("path");
const arch = path.join(process.argv[2] || ".", "index.html");
const LINEAS = [
  ["estimador/puente.js", '<script src="estimador/puente.js"></script>', "el puente con el Estimador"],
  ["firma.js", '<script src="firma.js" defer data-en="#map@bl@10px@10px" data-movil-en=""></script>', "la firma de realización"],
];
let s = fs.readFileSync(arch, "utf8"), cambios = 0;
for (const [marca, linea, que] of LINEAS) {
  if (s.includes(marca)) { console.log("La Consulta ya carga " + que + "."); continue; }
  const i = s.lastIndexOf("</body>");
  if (i < 0) { console.log("No se encontró </body> en index.html: no se agrega " + que + "."); continue; }
  s = s.slice(0, i) + linea + "\n" + s.slice(i); cambios++;
  console.log("Se agregó " + que + " al final de index.html.");
}
if (cambios) fs.writeFileSync(arch, s);
