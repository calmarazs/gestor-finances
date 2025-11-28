import { useParams } from "react-router-dom";
import { useFinance } from "../context/FinanceContext";

export default function Transactions() {
    const { id } = useParams();
    const { transactions } = useFinance();
    const { accounts } = useFinance();

    const account = accounts.find(c => c.id == id);

    const list = transactions.filter(t => t.accountId == id);

    return (
        <div className="card p-4 shadow-sm">
            <h4>Transacciones de la cuenta {account.name}</h4>
            <hr />

            {list.length === 0 ? (
                <p className="text-muted">No existen transacciones en esta cuenta.</p>
            ) : (

                <div className="list-group">
                    {list.map(t => (
                        <div key={t.id} className="list-group-item d-flex justify-content-between align-items-center">
                            <div>
                                <div><strong>{t.description || (t.type === "income" ? "Ingreso" : "Gasto")}</strong></div>
                                <div className="small text-muted">{new Date(t.date).toLocaleString()}</div>
                            </div>
                            <div>
                                <span className={`badge ${t.type === "income" ? "bg-success" : "bg-danger"} rounded-pill`}>
                                    {t.type === "income" ? "+" : "-"}{Number(t.amount).toFixed(2)}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>

    );
}