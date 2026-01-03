/**
 * Format a number as Indian Rupees (INR)
 * @param amount - The amount to format
 * @param options - Formatting options
 * @returns Formatted currency string
 */
export function formatINR(
  amount: number | string | null | undefined,
  options: {
    showSymbol?: boolean;
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
  } = {}
): string {
  if (amount === null || amount === undefined) {
    return "₹0";
  }

  const numAmount = typeof amount === "string" ? parseFloat(amount) : amount;
  
  if (isNaN(numAmount)) {
    return "₹0";
  }

  const {
    showSymbol = true,
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
  } = options;

  const formatted = new Intl.NumberFormat("en-IN", {
    style: showSymbol ? "currency" : "decimal",
    currency: "INR",
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(numAmount);

  return formatted;
}

/**
 * Convert USD to INR (assuming 1 USD = 83 INR)
 * This is a simple conversion - in production, you'd fetch real-time rates
 */
export function usdToINR(usdAmount: number): number {
  return usdAmount * 83;
}

/**
 * Format a range of amounts in INR
 */
export function formatINRRange(
  min: number | string,
  max: number | string,
  options: { showSymbol?: boolean } = {}
): string {
  const minFormatted = formatINR(min, { ...options, showSymbol: false });
  const maxFormatted = formatINR(max, { ...options, showSymbol: false });
  const symbol = options.showSymbol !== false ? "₹" : "";
  
  return `${symbol}${minFormatted} - ${symbol}${maxFormatted}`;
}

