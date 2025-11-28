import { Link, useParams } from "react-router-dom";
import { useFinance } from "../context/FinanceContext";

export default function AccountDetail() {
    const {id} = useParams();
    const {accounts} = useFinance();

    const account = accounts.find(c => c.id == id);

    if(!account) {
        return <p className="text-danger"> Cuenta no encontrada. </p>
    }

    return (
        <div className="card shadow-sm p-4">
            <h4 className="mb-3">{account.name}</h4>
            <p><strong>Tipo:</strong>{account.type}</p>
            <p><strong>Saldo:</strong>{account.balance}</p>
            <Link className="btn btn-primary mt-3" to={`/accounts/${id}/transactions`}>Ver transacciones</Link>
        </div>
    );
}