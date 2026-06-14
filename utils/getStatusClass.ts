export function getStatusClass(
  status: string
) {
  switch (status) {

    case "resuelto":
      return `
        bg-emerald-300
        text-white
        border
        border-emerald-500
      `;

    default:
      return `
        bg-amber-300
        text-black
        border
        border-amber-500
      `;
  }
}