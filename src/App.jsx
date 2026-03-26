import { useState } from "react";
import LoginScreen from "./pages/LoginScreen";
import Dashboard from "./pages/Dashboard";
import TopUpScreen from "./pages/TopUpScreen";
import PaymentSuccess from "./pages/PaymentSuccess";
import TransactionHistory from "./pages/TransactionHistory";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [topUpAmount, setTopUpAmount] = useState(0);
  const [balance, setBalance] = useState(15.00);
  const [transactions, setTransactions] = useState([
    { id: 1, type: "topup", label: "TopUp", sub: "Today", amount: +20 },
    { id: 2, type: "debit", label: "Bus Fare", sub: "Yesterday", amount: -3.50 },
    { id: 3, type: "topup", label: "TopUp", sub: "3 days ago", amount: +10 },
    { id: 4, type: "debit", label: "Coffee Shop", sub: "4 days ago", amount: -5.20 },
    { id: 5, type: "topup", label: "TopUp", sub: "1 week ago", amount: +50 },
  ]);

  const navigate = (to, data) => {
    if (data?.amount) {
      setTopUpAmount(data.amount);
      setBalance(prev => prev + data.amount);
      setTransactions(prev => [
        { id: Date.now(), type: "topup", label: "TopUp", sub: "Just now", amount: +data.amount },
        ...prev,
      ]);
    }
    setScreen(to);
  };

  return (
    <div className="app-root">
      <div className="phone-frame">
        {screen === "login" && <LoginScreen navigate={navigate} />}
        {screen === "dashboard" && <Dashboard navigate={navigate} balance={balance} />}
        {screen === "topup" && <TopUpScreen navigate={navigate} />}
        {screen === "success" && <PaymentSuccess navigate={navigate} amount={topUpAmount} />}
        {screen === "history" && <TransactionHistory navigate={navigate} transactions={transactions} />}
      </div>
    </div>
  );
}
