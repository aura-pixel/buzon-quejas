export function generateFolio() {

  const random = Math.floor(
    1000 + Math.random() * 9000
  );

  const year = new Date().getFullYear();

  return `TO-${year}-${random}`;
}