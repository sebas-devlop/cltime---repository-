export function getUvInfo(value) {
  if (!Number.isFinite(value)) {
    return { level: "Sin datos", recommendation: "No se pudo obtener el índice UV para esta ciudad.", color: "#91a0b8" };
  }
  if (value <= 2) {
    return { level: "Bajo", recommendation: "El riesgo es bajo. Disfruta tus actividades al aire libre; la protección solar suele ser mínima.", color: "#65c99c" };
  }
  if (value <= 5) {
    return { level: "Moderado", recommendation: "Busca sombra durante las horas de mayor intensidad y considera usar protector solar, gafas y sombrero.", color: "#e9cf65" };
  }
  if (value <= 7) {
    return { level: "Alto", recommendation: "Reduce la exposición al sol entre las horas centrales del día. Usa protector solar, sombrero y gafas.", color: "#f0a35c" };
  }
  if (value <= 10) {
    return { level: "Muy alto", recommendation: "Evita la exposición prolongada al sol. Busca sombra y utiliza protección solar, sombrero y gafas.", color: "#e97886" };
  }
  return { level: "Extremo", recommendation: "Evita salir al sol en las horas de mayor intensidad. Permanece en lugares con sombra y utiliza protección solar completa.", color: "#a77be9" };
}
