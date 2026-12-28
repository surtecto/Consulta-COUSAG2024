// Arma index.html a partir de src/. Uso: node herramientas/armar.js
const fs = require("fs"), path = require("path"), src = (f) => fs.readFileSync(path.join(__dirname, "..", "src", f), "utf8");
// Vista previa al compartir el enlace (WhatsApp, redes, buscadores)
const URL = "https://surtecto.github.io/Consulta-COUSAG2024/estimador/";
const TIT = "Estimador de Expediente de Obra · San Andrés de Giles";
const DESC = "¿Cuánto cuesta presentar el expediente de tu obra? Estimá honorarios del profesional, Colegio, Caja, derechos municipales y gastos para construir o declarar. Estimación orientativa.";
const html = `<!DOCTYPE html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#211B3D">
<title>Estimador de Expediente de Obra · San Andrés de Giles</title>
<meta name="description" content="${DESC}">
<link rel="canonical" href="${URL}">
<link rel="icon" href="favicon.ico?v=1" sizes="32x32">
<link rel="icon" href="favicon.svg?v=1" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png?v=1">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Estimador de Expediente de Obra">
<meta property="og:locale" content="es_AR">
<meta property="og:url" content="${URL}">
<meta property="og:title" content="${TIT}">
<meta property="og:description" content="${DESC}">
<meta property="og:image" content="${URL}img/compartir.jpg?v=1">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Estimador de Expediente de Obra: ¿cuánto cuesta presentar el expediente de tu obra? Vista aérea de San Andrés de Giles al atardecer.">
<meta property="og:image" content="${URL}img/compartir-2.jpg?v=1">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Ejemplo de estimación: total, tarea del profesional, Colegio y Caja, derechos municipales y gastos del trámite.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${TIT}">
<meta name="twitter:description" content="${DESC}">
<meta name="twitter:image" content="${URL}img/compartir.jpg?v=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap">
<style>${src("estilos.css")}</style>
</head>
<body>
${src("cuerpo.html")}
<script src="datos/cou.js"></script>
<script id="motor">
${src("motor.js")}
</script>
<script>
${src("ui.js")}
</script>
<script src="../firma.js" defer data-movil-dy="108px"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, "..", "index.html"), html);
console.log("index.html:", html.length, "caracteres");
