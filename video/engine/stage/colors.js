/**
 * Los colores de un guion: "frambuesa.soft" es de un papel de la app, y el
 * resto son variables de `stage.css`, como "ink".
 */
export function createPalette({ themes }) {
  return (name) => {
    const [theme, tone] = name.split(".");
    if (tone) return themes[theme][tone];
    return `var(--${name})`;
  };
}
