const fs = require('fs');
const path = require('path');

const carpeta = 'assets/img/ratones';
const salida = 'ratonesData.js';

function formatearNombre(nombre) {
  return nombre
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
}

const archivos = fs.readdirSync(carpeta)
  .filter(f => /\.(png|jpg|jpeg)$/i.test(f));

const datos = archivos.map(file => {
  const nombre = formatearNombre(path.parse(file).name);
  return `  { "nombre": "${nombre}", "imagen": "${carpeta}/${file}" }`;
}).sort((a, b) => a.localeCompare(b));

const contenido = `window.RATONES = [
${datos.join(',\n')}
];`;

fs.writeFileSync(salida, contenido);

console.log('ratonesData.js generado correctamente');