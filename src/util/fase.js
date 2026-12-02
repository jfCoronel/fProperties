// Clave de traducción de la fase de un estado, para la tabla de estados.
//
// fluidos.js guarda la fase como texto fijo en español, tal como la da CoolProp,
// y CoolProp llama bifásico también al líquido y al vapor saturados (título 0 y
// 100 %). En la tabla eso confundía: un vapor saturado aparecía como
// "Bifásico". Con el título en el extremo se muestra como saturado.

const CLAVES_FASE = {
  "Líquido": "fase_liquido",
  "Vapor": "fase_vapor",
  "Bifásico": "fase_bifasico",
  "Desconocido": "fase_desconocida"
};

// Tolerancia en puntos de título (%): un título calculado a partir de p y h
// puede quedarse en 99,9999999 % por redondeo
const TOLERANCIA_X = 1e-6;

export function claveFase(fase, x) {
  if (fase === "Bifásico" && typeof x === 'number' && isFinite(x)) {
    if (Math.abs(x) < TOLERANCIA_X) return "fase_liquido_saturado";
    if (Math.abs(x - 100) < TOLERANCIA_X) return "fase_vapor_saturado";
  }
  return CLAVES_FASE[fase];
}
