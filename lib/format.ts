export function money(amount: number): string {
  return `฿${amount.toLocaleString("en-US")}`;
}
