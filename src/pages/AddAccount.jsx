import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";
import Swal from "sweetalert2";

export default function AddAccount() {
    const [name, setName] = useState("");
    const [balance, setBalance] = useState("");
    const [type, setType] = useState("efectivo");

    const { addAccount } = useContext(FinanceContext);

    const createAccount = () => {
        if (!name) return Swal.fire('Error de validacion',
            'Debe ingresar un nombre para su cuenta',
            'error'
        );

        const newAccount = {
            id: crypto.randomUUID(),
            name,
            balance: Number(balance) || 0,
            type
        };

        addAccount(newAccount);
        setName("");
        setBalance("");
        setType("");
    };

    return (
        <div className="card p-4 shadow-sm">
            <h3>Crear Cuenta</h3>
            <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input className="form-control" placeholder="Nombre" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Saldo inicial</label>
                <input className="form-control" type="number" placeholder="Saldo inicial" value={balance} onChange={e => setBalance(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Tipo</label>
                <select className="form-select" value={type} onChange={e => setType(e.target.value)}>
                    <option value="efectivo">Efectivo</option>
                    <option value="tarjeta">Tarjeta</option>
                    <option value="inversion">Inversion</option>
                    <option value="ahorro">Ahorro</option>
                </select>
            </div>
            <div className="col-6">
                <button className="btn btn-outline-primary" onClick={createAccount}>Crear</button>
            </div>
        </div>
    );
}