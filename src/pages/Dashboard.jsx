
import { Link } from "react-router-dom";
import { useFinance } from "../context/FinanceContext";

export default function Dashboard() {
  const {
    totalCapital,
    getTotalsForMonth,
    getMostActiveAccountForMonth,
    getLastTransaction,
    getDailyAverageExpenses,
  } = useFinance();

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0..11

  const totals = getTotalsForMonth(year, month); // { income, expense }
  const mostActive = getMostActiveAccountForMonth(year, month); // { account, count } or null
  const lastTx = getLastTransaction();
  const avgObj = getDailyAverageExpenses(30);

  const formatCurrency = (n) =>
    n != null ? `$${Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "$0.00";

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>

      <div className="row g-3">
        {/* Total capital */}
        <div className="col-12 col-md-4">
          <div className="card shadow-sm p-3 h-100">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <small className="text-muted">Capital total</small>
                <h3 className="mt-2">{formatCurrency(totalCapital)}</h3>
              </div>
              <Link to="/addaccount" className="btn btn-primary btn-sm">Añadir cuenta</Link>
            </div>
            <div className="mt-3 text-muted">Suma de todos los saldos</div>
          </div>
        </div>

        {/* Ingresos del mes */}
        <div className="col-12 col-md-4">
          <div className="card shadow-sm p-3 h-100">
            <div className="d-flex align-items-center">
              <div className="me-3">
                <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width:44, height:44 }}>
                  <i className="bi bi-arrow-up-circle"></i>
                </div>
              </div>
              <div>
                <small className="text-muted">Ingresos - este mes</small>
                <h4 className="mb-0 mt-1">{formatCurrency(totals.income)}</h4>
                <div className="text-muted small">{/* could show count if needed */}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Egresos del mes */}
        <div className="col-12 col-md-4">
          <div className="card shadow-sm p-3 h-100">
            <div className="d-flex align-items-center">
              <div className="me-3">
                <div className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width:44, height:44 }}>
                  <i className="bi bi-arrow-down-circle"></i>
                </div>
              </div>
              <div>
                <small className="text-muted">Egresos - este mes</small>
                <h4 className="mb-0 mt-1">{formatCurrency(totals.expense)}</h4>
              </div>
            </div>
          </div>
        </div>

        {/* Balance neto */}
        <div className="col-12 col-md-4">
          <div className="card shadow-sm p-3 h-100">
            <small className="text-muted">Balance - este mes</small>
            <h4 className="mt-2">{formatCurrency(totals.income - totals.expense)}</h4>
            <div className="mt-2 text-muted">Ingresos menos egresos</div>
          </div>
        </div>

        {/* Cuenta más activa */}
        <div className="col-12 col-md-4">
          <div className="card shadow-sm p-3 h-100">
            <small className="text-muted">Cuenta más activa</small>
            {mostActive ? (
              <>
                <h5 className="mt-2">{mostActive.account.name}</h5>
                <div className="text-muted">{mostActive.count} movimientos</div>
                <Link to={`/accounts/${mostActive.account.id}`} className="btn btn-outline-primary btn-sm mt-3">Ver cuenta</Link>
              </>
            ) : (
              <div className="mt-2 text-muted">Sin movimientos este mes</div>
            )}
          </div>
        </div>

        {/* Última transacción */}
        <div className="col-12 col-md-4">
          <div className="card shadow-sm p-3 h-100">
            <small className="text-muted">Última transacción</small>
            {lastTx ? (
              <>
                <div className="mt-2">
                  <strong>{lastTx.description || (lastTx.type === "income" ? "+Ingreso" : "-Gasto")}</strong>
                </div>
                <div className="text-muted">{formatCurrency(lastTx.amount)} • {new Date(lastTx.date).toLocaleString()}</div>
                <Link to={`/accounts/${lastTx.accountId}/transactions`} className="btn btn-outline-secondary btn-sm mt-3">Ver transacciones</Link>
              </>
            ) : (
              <div className="mt-2 text-muted">No hay transacciones aún</div>
            )}
          </div>
        </div>

        {/* Promedio diario gastos (30 días) */}
        <div className="col-12 col-md-4">
          <div className="card shadow-sm p-3 h-100">
            <small className="text-muted">Promedio gastos (últimos 30 días)</small>
            <h4 className="mt-2">{formatCurrency(avgObj.averagePerDay)}</h4>
            <div className="text-muted">Total: {formatCurrency(avgObj.totalExpenses)}</div>
          </div>
        </div>
      </div>

      {/* Transacciones recientes (lista compacta) */}
      <div className="mt-4">
        <h5>Transacciones recientes</h5>
        <div className="list-group">
          { /* Show last 8 transactions sorted by date */ }
          { (Array.isArray(useFinance().transactions) ? useFinance().transactions : [])
              .slice()
              .sort((a,b) => new Date(b.date) - new Date(a.date))
              .slice(0,8)
              .map(tx => (
                <div key={tx.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <div><strong>{tx.description || (tx.type === "income" ? "Ingreso" : "Gasto")}</strong></div>
                    <div className="small text-muted">Cuenta ID: {tx.accountId} • {new Date(tx.date).toLocaleString()}</div>
                  </div>
                  <div>
                    <span className={`badge ${tx.type === "income" ? "bg-success" : "bg-danger"} rounded-pill`}>
                      {tx.type === "income" ? "+" : "-"}{Number(tx.amount).toFixed(2)}
                    </span>
                  </div>
                </div>
          )) }
        </div>
      </div>
    </div>
  );
}
