import { Link } from "react-router-dom";

function BillingHome() {
    return (
        <div>
            <h2>Billing Dashboard</h2>

            <ul>
                <li><Link to="invoices">Invoices</Link></li>
                <li><Link to="bills">Bills</Link></li>
                <li><Link to="history">Billing History</Link></li>
            </ul>
        </div>
    );
}

export default BillingHome;