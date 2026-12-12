import { Routes, Route } from "react-router-dom";

import BillingHome from "../pages/BillingHome";
import InvoiceList from "../pages/InvoiceList";
import BillList from "../pages/BillList";

function BillingRoutes() {
    return (
        <Routes>
            <Route index element={<BillingHome />} />
            <Route path="invoices" element={<InvoiceList />} />
            <Route path="bills" element={<BillList />} />

            <Route
                path="*"
                element={<h2>Billing Page Not Found</h2>}
            />
        </Routes>
    );
}

export default BillingRoutes;