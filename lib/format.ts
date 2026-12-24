export function money(amount: number, usd?: number): string {
  const baht = `฿${amount.toLocaleString("en-US")}`;
  return usd === undefined ? baht : `${baht} ($${+usd.toFixed(2)})`;
}
