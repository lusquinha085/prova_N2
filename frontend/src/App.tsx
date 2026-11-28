import { Routes, Route, Link, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyGarage from "./pages/MyGarage";
import Showroom from "./pages/Showroom";

export default function App() {
  const { token, user, logout } = useAuth();

  return (
    <>
      <header className="header">
        <Link to="/" className="logo">
          GaragemAuto
        </Link>
        <nav>
          {token ? (
            <>
              <Link to="/minha-garagem">Minha Garagem</Link>
              {user && (
                <div className="user-info">
                  <span>{user.name}</span>
                  <small>{user.email}</small>
                </div>
              )}
              <button onClick={logout}>Sair</button>
            </>
          ) : (
            <>
              <Link to="/login">Entrar</Link>
              <Link to="/register">Cadastrar</Link>
            </>
          )}
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Showroom />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/minha-garagem"
            element={token ? <MyGarage /> : <Navigate to="/login" />}
          />
        </Routes>
      </main>
    </>
  );
}