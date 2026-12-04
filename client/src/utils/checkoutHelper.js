// সাপোর্টেড আন্তর্জাতিক কারেন্সি ও কনভার্সন রেট
export const SUPPORTED_CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD ($) - US Dollar", rate: 1 },
  { code: "EUR", symbol: "€", label: "EUR (€) - Euro", rate: 0.92 },
  { code: "GBP", symbol: "£", label: "GBP (£) - British Pound", rate: 0.79 },
  { code: "CAD", symbol: "C$", label: "CAD (C$) - Canadian Dollar", rate: 1.38 },
  { code: "AUD", symbol: "A$", label: "AUD (A$) - Australian Dollar", rate: 1.52 },
  { code: "BDT", symbol: "৳", label: "BDT (৳) - Bangladeshi Taka", rate: 120 },
];

// সাবটোটাল, প্রোমো ডিসকাউন্ট ও কারেন্সি কনভার্সন হিসাব
export function calculateCheckoutTotals(cartItems = [], discountPercent = 0, selectedCurrency = "USD") {
  const subtotalUSD = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
    0
  );

  const discountAmountUSD = Number(((subtotalUSD * Number(discountPercent || 0)) / 100).toFixed(2));
  const finalTotalUSD = Math.max(0, Number((subtotalUSD - discountAmountUSD).toFixed(2)));

  const currencyObj =
    SUPPORTED_CURRENCIES.find((c) => c.code === selectedCurrency) || SUPPORTED_CURRENCIES[0];
  const convertedTotal = (finalTotalUSD * currencyObj.rate).toFixed(2);

  return {
    subtotalUSD,
    discountAmountUSD,
    finalTotalUSD,
    currencyObj,
    convertedTotal,
  };
}
