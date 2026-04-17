/* eslint-disable react-hooks/purity */
import { useState } from "react";
import { useExpense } from "./context/ExpenseContext";
import { useForm } from "react-hook-form";
import {
  container,
  card,
  title,
  balanceCard,
  balanceText,
  balanceAmount,
  toggleContainer,
  toggleButton,
  formCard,
  input,
  submitButton,
  listItem,
  leftSection,
  amountText,
  actionButton,
  ExpenseText,
  formLabel,
} from "./styles/ui";

type FormData = {
  amount: number;
  desc: string;
};
export default function App() {
  const [type, setType] = useState<"income" | "expense">("income");

  const [editId, setEditId] = useState<number | null>(null);

  const {
    transactions,
    balance,
    addTransaction,
    deleteTransaction,
    editTransaction,
  } = useExpense();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    mode: "onChange",
  });

  const descValue = watch("desc") || "";

  const onSubmit = (data: FormData) => {
    const { amount, desc } = data;

    if (type === "expense" && amount > balance) {
      alert("Not enough balance");
      return;
    }

    if (editId !== null) {
      editTransaction({
        id: editId,
        amount,
        desc,
        type,
      });
      setEditId(null);
    } else {
      addTransaction({
        id: Date.now(),
        amount,
        desc,
        type,
      });
    }

    reset();
  };
  const handleDelete = (id: number) => {
    if (editId !== null) return;
    deleteTransaction(id);
  };
  const handleEdit = (item: {
    id: number;
    amount: number;
    desc: string;
    type: "income" | "expense";
  }) => {
    setEditId(item.id);
    setValue("amount", item.amount);
    setValue("desc", item.desc);
    setType(item.type);
  };
  return (
    <div className={container()}>
      <div className={card()}>
        <h1 className={title()}>💰 Expense Tracker</h1>

        <div className={balanceCard()}>
          <p className={balanceText()}>Balance</p>
          <p className={balanceAmount()}>₹{balance}</p>
          <div className={ExpenseText()}>
            <p>Expenses</p>
            <p className={balanceAmount()}>
              ₹
              {transactions
                .filter((t) => t.type === "expense")
                .reduce((acc, t) => acc + t.amount, 0)}
            </p>
          </div>
        </div>

        <div className={toggleContainer()}>
          <button
            className={toggleButton({
              active: type === "income",
              type: "income",
            })}
            onClick={() => setType("income")}
          >
            Add Income
          </button>
          <button
            className={toggleButton({
              active: type === "expense",
              type: "expense",
            })}
            onClick={() => setType("expense")}
          >
            Expense
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={formCard()}>
            <p className={formLabel({ type })}>
              {type === "income" ? "Adding Income 💰" : "Adding Expense 💸"}
            </p>
            <input
              type="number"
              placeholder="Enter Amount..."
              className={input()}
              {...register("amount", {
                valueAsNumber: true,
                required: "Amount is required",
                min: { value: 1, message: "Must be greater than 0" },
              })}
            />
            {errors.amount && (
              <p className="text-red-500 text-sm ">{errors.amount.message}</p>
            )}
            <input
              type="text"
              placeholder="Enter Discription.."
              className={input()}
              {...register("desc", {
                required: "Description is required",
                maxLength: {
                  value: 20,
                  message: "Max 20 characters allowed",
                },
              })}
            />
            <p
              className={`text-xs text-right mb-1 ${
                (descValue).length > 20
                  ? "text-red-500"
                  : "text-gray-400"
              }`}
            >
              {(descValue).length}/20
            </p>
            {errors.desc && (
              <p className="text-red-500 text-sm">{errors.desc.message}</p>
            )}

            <button className={submitButton()} type="submit">
              {editId ? "Update Transaction" : "Add Transaction"}
            </button>
            <div className="mt-4">
              <h2 className="font-semibold mb-2 text-gray-700">
                Transactions List
              </h2>
              {transactions.length === 0 ? (
                <p className="text-gray-400 text-center">No Transaction yet</p>
              ) : (
                transactions.map((item) => (
                  <div key={item.id} className={listItem()}>
                    <div className={leftSection()}>
                      <p className="font-medium truncate">{item.desc}</p>
                      <p className="text-sm text-gray-400">{item.type}</p>
                    </div>
                    <div className="flex items-center gap-3  shrink-0">
                      <span className={amountText({ type: item.type })}>
                        ₹{item.amount}
                      </span>
                    </div>
                    <button
                      disabled={editId !== null}
                      className={
                        editId !== null
                          ? actionButton({ variant: "disabled" })
                          : actionButton({ variant: "delete" })
                      }
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      disabled={item.type === "expense"}
                      className={
                        item.type === "expense"
                          ? actionButton({ variant: "disabled" })
                          : actionButton({ variant: "edit" })
                      }
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
