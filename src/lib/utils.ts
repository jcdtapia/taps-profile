export { cn } from "cn";

/**
 * Formats a numeric date into ddmmYYYY format.
 * @param params.date - Numeric state value
 * @returns Date string in ddmmYYYY format
 */
export const formatDate1 = ({ date }: { date: number }): string => {
  const stamp: Date = new Date(date);

  const day: string = String(stamp.getDate()).padStart(2, "0");
  const month: string = stamp
    .toLocaleDateString("en-US", { month: "short" })
    .toUpperCase();
  const year: number = stamp.getFullYear();

  return `${day}${month}${year}`;
};
