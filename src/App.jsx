import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './screens/Login';
import Register from './screens/Register';
import KYCVerification from './screens/KYCVerification';
import CreateListing from './screens/CreateListing';
import PaymentScreen from './screens/PaymentScreen';
import CourierTracking from './screens/CourierTracking';
import DisputeForm from './screens/DisputeForm.jsx';
import AdminDashboard from './admin/AdminDashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header className="App-header">
          <img src="Octocat.png" className="App-logo" alt="logo" />
          <p>
            GitHub Codespaces <span className="heart">♥️</span> React
          </p>
          <nav>
            <Link className="App-link" to="/">Home</Link> |{' '}
            <Link className="App-link" to="/login">Login</Link> |{' '}
            <Link className="App-link" to="/register">Register</Link> |{' '}
            <Link className="App-link" to="/create-listing">Create Listing</Link> |{' '}
            <Link className="App-link" to="/payment">Payment</Link> |{' '}
            <Link className="App-link" to="/courier">Courier</Link> |{' '}
            <Link className="App-link" to="/dispute">Dispute</Link> |{' '}
            <Link className="App-link" to="/admin">Admin</Link>
          </nav>
        </header>

        <main style={{ padding: 20 }}>
          <Routes>
            <Route path="/" element={<div>Welcome to SafeTrade (dev)</div>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/kyc" element={<KYCVerification />} />
            <Route path="/create-listing" element={<CreateListing />} />
            <Route path="/payment" element={<PaymentScreen />} />
            <Route path="/courier" element={<CourierTracking />} />
            <Route path="/dispute" element={<DisputeForm />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
