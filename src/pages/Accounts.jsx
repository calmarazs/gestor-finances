import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";
import AccountCard from "../components/AccountCard";

export default function Accounts() {
  const { accounts } = useContext(FinanceContext);

  return (
    <div>
      <h2 className="mb-3">Mis cuentas</h2>

      <div className="row">
        {accounts.length === 0 ? (
          <p className="text-muted">No tienes cuentas aun</p>
        ) : (
          accounts.map(account => (
            <div className="col-md-4 mb-3" key={account.id}>
              <AccountCard key={account.id} account={account} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
