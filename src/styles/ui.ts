import { tv } from "tailwind-variants";

export const container = tv({
  base: "min-h-screen bg-linear-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4",
});

export const card = tv({
  base: "w-full max-w-md bg-white rounded-2xl shadow-xl p-6",
});

export const title = tv({
  base: "text-3xl font-bold mb-6 text-center text-gray-800",
});

export const balanceCard = tv({
  base: "bg-linear-to-r from-green-400 to-green-600 text-white rounded-xl p-4 mb-4 shadow",
});

export const balanceText = tv({
  base: "text-sm opacity-80",
});

export const ExpenseText = tv({
  base: "flex flex-col  mt-3 ",
});

export const balanceAmount = tv({
  base: "text-3xl font-bold",
});

export const toggleContainer = tv({
  base: "flex bg-gray-100 rounded-lg p-1 mb-4",
});

export const toggleButton = tv({
  base: "flex-1 py-2 rounded-lg font-medium transition",
  variants: {
    active: {
      true: "bg-green-500 text-white shadow",
      false: "text-gray-600",
    },
    type: {
      income: "",
      expense: "",
    },
  },
  compoundVariants: [
    {
      active: true,
      type: "expense",
      class: "bg-red-500",
    },
  ],
});

export const formCard = tv({
  base: "bg-gray-50 p-4 rounded-xl mb-4 border",
});
export const formLabel = tv({
  base: "mb-2 text-sm font-semibold",
  variants: {
    type: {
      income: "text-green-600",
      expense: "text-red-600",
    },
  },
});

export const input = tv({
  base: "w-full border rounded-lg p-2 mb-2 focus:ring-2 focus:ring-blue-400 outline-none",
});

export const submitButton = tv({
  base: "w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition",
});

export const listItem = tv({
  base: "flex justify-between items-center bg-white border rounded-xl p-3 mb-2 shadow-sm hover:shadow-lg transition",
});

export const leftSection = tv({
  base: "flex-1 min-w-0 pr-2",
});

export const amountText = tv({
  base: "font-semibold w-16 text-right",
  variants: {
    type: {
      income: "text-green-500",
      expense: "text-red-500",
    },
  },
});

export const actionButton = tv({
  base: "text-xs px-2 py-1 rounded transition",
  variants: {
    variant: {
      edit: "text-blue-500 hover:bg-blue-50",
      delete: "text-red-500 hover:bg-red-50",
      disabled: "text-gray-400 bg-gray-100 cursor-not-allowed",
    },
  },
});
