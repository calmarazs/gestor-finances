import { Link } from "react-router-dom";

export default function AccountCard({ account }) {
    return (
        <div className="card shadow-sm p-4 border-0 rounded-4">
            <div className="d-flex justify-content-between align-items-center">
                <h4 className="fw-bold m-0">{account.name}</h4>
                <span className="badge bg-primary px-3 py-2">{account.type}</span>
            </div>

            <p className="mt-3 mb-1 text-muted">Saldo</p>
            <h2 className="fw-bold">${account.balance.toLocaleString()}</h2>

            <Link className="btn btn-outline-primary mt-3 w-100 rounded-3"
                to={`/accounts/${account.id}`}>
                Ver detalle
            </Link>
        </div>

    );
}