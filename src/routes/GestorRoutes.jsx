import { Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import AddAccount from "../pages/AddAccount";
import Accounts from "../pages/Accounts";
import AccountDetail from "../pages/AccountDetail";
import Transactions from "../pages/Transactions";
import AddTransaction from "../pages/AddTransaction";

export const GestorRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Dashboard/>}/>
            <Route path="dashboard" element={<Dashboard/>}/>
            <Route path="accounts" element={<Accounts/>}/>
            <Route path="addaccount" element={<AddAccount/>}/>
            <Route path="addtransaction" element={<AddTransaction/>}/>
            <Route path="accounts/:id" element={<AccountDetail/>}/>
            <Route path="accounts/:id/transactions" element={<Transactions/>}/>
        </Routes>
    );
}