/** Démos du portfolio : l'ordre d'affichage et le fond de chaque présentation.
 *  `shots` est le préfixe des captures dans public/portfolio : le changer quand une démo
 *  est redessinée, sinon les navigateurs gardent l'ancienne image en cache. */
export const PROJECTS = [
  { slug: "restaurant", shots: "brindille", tint: "#e6d3b1" },
  { slug: "salon", shots: "meche", tint: "#d9d2c5" },
  { slug: "boutique", shots: "sauge", tint: "#c3d9c9" },
  { slug: "garage", shots: "bielle", tint: "#ffe89a" },
] as const;

export type ProjectSlug = (typeof PROJECTS)[number]["slug"];

export const isProject = (slug: string): slug is ProjectSlug =>
  PROJECTS.some((project) => project.slug === slug);
