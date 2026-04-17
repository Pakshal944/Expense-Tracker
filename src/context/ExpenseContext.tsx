/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

type Transaction = {
  id: number;
  amount: number;
  desc: string;
  type: "income" | "expense";
};

type ExpenseContextType = {
  transactions: Transaction[];
  balance: number;
  addTransaction: (t: Transaction) => void;
  deleteTransaction: (id: number) => void;
  editTransaction: (t: Transaction) => void;
};

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const ExpenseProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const data = localStorage.getItem("transactions");
    if (data) {
      const parsed = JSON.parse(data);
      setTransactions(parsed);

      const total = parsed.reduce((acc: number, t: Transaction) => {
        return t.type === "income" ? acc + t.amount : acc - t.amount;
      }, 0);

      setBalance(total);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (t: Transaction) => {
    setTransactions((prev) => [...prev, t]);

    if (t.type === "income") {
      setBalance((prev) => prev + t.amount);
    } else {
      setBalance((prev) => prev - t.amount);
    }
  };

  const deleteTransaction = (id: number) => {
    const item = transactions.find((t) => t.id === id);
    if (!item) return;

    setTransactions((prev) => prev.filter((t) => t.id !== id));

    if (item.type === "income") {
      setBalance((prev) => prev - item.amount);
    } else {
      setBalance((prev) => prev + item.amount);
    }
  };

  const editTransaction = (updated: Transaction) => {
    const old = transactions.find((t) => t.id === updated.id);
    if (!old) return;
    
    if (old.type === "income") {
      setBalance((prev) => prev - old.amount);
    } else {
      setBalance((prev) => prev + old.amount);
    }

    if (updated.type === "income") {
      setBalance((prev) => prev + updated.amount);
    } else {
      setBalance((prev) => prev - updated.amount);
    }
    setTransactions((prev) =>
      prev.map((t) => (t.id === updated.id ? updated : t)),
    );
  };

  return (
    <ExpenseContext.Provider
      value={{
        transactions,
        balance,
        addTransaction,
        deleteTransaction,
        editTransaction,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) throw new Error("Use inside provider");
  return context;
};
