export function formatCurrency(number) {
  if (typeof number !== "number") return "0 ₫"

  return number.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND"
  })
}