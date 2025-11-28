import { useState } from "react";
import { useFinance } from "../context/FinanceContext";
import Swal from "sweetalert2";

export default function AddTransaction() {
    const { accounts, addTransaction } = useFinance();

    const [accountId, setAccountId] = useState("");
    const [type, setType] = useState("income");
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!accountId) {
            Swal.fire("Cuenta invalida", "Selecciona una cuenta.", "error");
            return;
        }

        if (!amount || Number(amount) <= 0) {
            Swal.fire("Monto invalido", "El monto debe ser mayor a cero", "error");
            return;
        }

        const newTransaction = {
            id: crypto.randomUUID(),
            accountId,
            type,
            amount: Number(amount),
            description,
            date: date || new Date().toISOString().slice(0, 10) // formato YYYY-MM-DD
        };

        addTransaction(newTransaction);

        setAmount("");
        setDescription("");
        setDate("");
    }

    return (
        <div className="card shadow-sm p-4">
            <h4 className="mb-3">Agregar Transaccion</h4>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Cuenta</label>
                    <select className="form-select" value={accountId} onChange={(e) => setAccountId(e.target.value)}>
                        <option value="">-- Selecciona una cuenta --</option>
                        {accounts.map(account => (
                            <option key={account.id} value={account.id}>
                                {account.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label className="form-label">Tipo</label>
                    <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
                        <option value="income">Ingreso</option>
                        <option value="expense">Retiro</option>
                    </select>
                </div>

                <div className="mb-3">
                    <label className="form-label">Monto</label>
                    <input type="number" className="form-control" value={amount} onChange={(e) => setAmount(e.target.value)}/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Descripcion</label>
                    <input type="text" className="form-control" value={description} onChange={(e) => setDescription(e.target.value)}/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Fecha</label>
                    <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)}/>
                </div>

                <button className="btn btn-primary" type="submit">Guardar</button>
            </form>
        </div>
    );
}