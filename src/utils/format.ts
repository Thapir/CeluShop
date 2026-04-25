export function formatCLP(value: number): string {
  return '$' + Math.round(value).toLocaleString('es-CL');
}
