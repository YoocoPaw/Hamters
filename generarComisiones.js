const fs = require('fs');
const path = require('path');

const carpeta = path.join(__dirname, 'assets', 'img', 'comisiones');
const archivoSalida = path.join(__dirname, 'comisionesData.js');

function formatearNombre(nombreArchivo) {
  return nombreArchivo
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
}

const archivos = fs.readdirSync(carpeta)
  .filter(f => /\.(png|jpg|jpeg)$/i.test(f));

const datos = archivos.map(file => {
  return `  { "nombre": "${formatearNombre(file)}", "imagen": "assets/img/comisiones/${file}" }`;
});

const contenido = `// Lista generada automáticamente de comisiones
window.COMISIONES = [
${datos.join(',\n')}
];`;

fs.writeFileSync(archivoSalida, contenido);
console.log(`Lista generada correctamente en ${archivoSalida}`);