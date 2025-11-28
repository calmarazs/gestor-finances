import { createContext, useContext, useEffect, useState } from "react";

export const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

export function FinanceProvider({ children }) {

    const [accounts, setAccounts] = useState(() => {
        return JSON.parse(localStorage.getItem("accounts") || "[]");
    });

    const [transactions, setTransactions] = useState(() => {
        return JSON.parse(localStorage.getItem("transactions") || "[]");
    });

    //Cuando hay un cambio en una cuenta se guarda en localstorage
    useEffect(() => {
        console.log("cambiaron las cuentas");
        localStorage.setItem("accounts", JSON.stringify(accounts));
    }, [accounts]);

    //Cuando cambian las transacciones se guardan en localstorage
    useEffect(() => {
        console.log("cambiaron las transacciones");
        localStorage.setItem("transactions", JSON.stringify(transactions));
    }, [transactions]);

    const addAccount = (account) => {
        setAccounts(prev => [...prev, account]);
    };

    const addTransaction = (transaction) => {
        setTransactions(prev => [...prev, transaction]);
        //Actualizar saldo x cuenta
        setAccounts(prev => prev.map(account => {
            if (account.id === transaction.accountId) {
                const newBalance =
                    transaction.type === "income"
                        ? Number(account.balance) + Number(transaction.amount)
                        : Number(account.balance) - Number(transaction.amount);

                return { ...account, balance: newBalance };
            }
            return account;
        }));
    };

    //obtener capital total
    const totalCapital = accounts.reduce((total, account) => {
        return total + account.balance;
    }, 0);

    //obtener transacciones de un mes en especifico
    const getTransactionsForMonth = (year, month) => {
        return transactions.filter(t => {
            const date = new Date(t.date);
            return date.getFullYear() == year && date.getMonth() == month;
        });
    }

    //totales de ingresos/egresos por mes
    const getTotalsForMonth = (year, month, accountId = null) => {
        const list = getTransactionsForMonth(year, month).filter(t => accountId ? t.accountId == accountId : true);

        return list.reduce((acc, t) => {
            if (t.type == "income") acc.income += Number(t.amount);
            if (t.type == "expense") acc.expense += Number(t.amount);
            return acc;
        }, { income: 0, expense: 0 });
    }

    //ultima transaccion por fecha
    const getLastTransaction = (accountId = null) => {
        const list = accountId ? transactions.filter(t => t.accountId == accountId) : transactions;

        if (list.length === 0) return null;

        const sort = [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
        return sort[0];
    };

    // Cuenta con más movimientos en mes actual
    const getMostActiveAccountForMonth = (year, month) => {
        const txs = getTransactionsForMonth(year, month);
        if (txs.length === 0) return null;

        // Contar por accountId
        const counts = txs.reduce((acc, tx) => {
            const key = String(tx.accountId);
            acc[key] = (acc[key] || 0) + 1;
            return acc;
        }, {});

        // Encontrar el id con más movimientos
        let maxId = null;
        let maxCount = 0;
        for (const [key, cnt] of Object.entries(counts)) {
            if (cnt > maxCount) {
                maxCount = cnt;
                maxId = key;
            }
        }

        const account = accounts.find(a => String(a.id) === String(maxId));
        return account ? { account, count: maxCount } : null;
    };

    // Promedio diario de gastos en los últimos N días (default 30)
    const getDailyAverageExpenses = (days = 30) => {
        const now = new Date();
        const from = new Date(now);
        from.setDate(now.getDate() - (days - 1)); // inclusive

        const recent = transactions.filter(tx => {
            const d = new Date(tx.date);
            return d >= from && d <= now && tx.type === "expense";
        });

        const totalExpenses = recent.reduce((s, tx) => s + Number(tx.amount), 0);
        const avg = days > 0 ? totalExpenses / days : 0;
        return { totalExpenses, averagePerDay: avg };
    };

    const store = {
        accounts,
        transactions,
        totalCapital,
        addAccount,
        addTransaction,
        // helpers
        getTransactionsForMonth,
        getTotalsForMonth,
        getLastTransaction,
        getMostActiveAccountForMonth,
        getDailyAverageExpenses,
    };

    return (
        <FinanceContext.Provider value={store}>
            {children}
        </FinanceContext.Provider>
    )
}