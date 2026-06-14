export function getStatusLabel(
  status: string
) {
  switch (status) {
    case "resuelto":
      return "✅ Resuelto";

    default:
      return "📥 Recibido";
  }
}