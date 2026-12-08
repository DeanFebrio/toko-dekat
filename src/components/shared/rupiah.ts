const formatNumber = new Intl.NumberFormat("id-ID");

export function rupiah(amount: number) {
  return `Rp${formatNumber.format(amount)}`;
}
