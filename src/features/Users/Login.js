import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { onUserLoggedIn } from "./userSlice";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const check = async () => {
    if (username === "mally" && password === "1234") {
      const uuser = { role: "admin", username, password };
      dispatch(onUserLoggedIn(uuser));
      navigate("/housing");
      return;
    }

    try {
      const res = await axios.get(
        "https://localhost:7150/api/Renter/GetAll"
      );

      const user = res.data?.find(
        (u) =>
          u.renterFamily === username &&
          u.renterEmail === password
      );

      if (user) {
        const uuser = {
          role: "user",
          username,
          renterEmail: password,
          renterId: user.renterId,
          renterCity: user.renterCity,
          renterPhone: user.renterPhone,
          renterFamily: user.renterFamily,
          
        };
        dispatch(onUserLoggedIn(uuser));
        navigate("/housing");
      } else {
        setIsOpen(true);
      }
    } catch (error) {
      alert("שגיאה בבדיקה");
    }
  };

  return (
    <div className="page">
      <style>{`
        .page{
          direction:rtl;
          min-height:100vh;
          display:flex;
          align-items:center;
          justify-content:center;
          background:radial-gradient(circle at top,#020617 0%,#000 55%,#020617 100%);
          font-family: Alef, Assistant, sans-serif;
          color:#f9fafb;
        }

        .card{
          width:420px;
          padding:28px;
          border-radius:18px;
          background:#020617;
          border:2px solid transparent;
          background-image:
            linear-gradient(#020617,#020617),
            conic-gradient(from 180deg,#22c55e,#3b82f6,#eab308,#ec4899,#22c55e);
          background-origin:border-box;
          background-clip:padding-box,border-box;
          box-shadow:0 18px 55px rgba(0,0,0,0.95);
          text-align:center;
        }

        .title{
          font-size:40px;
          margin-bottom:25px;
          color:#38bdf8;
          font-weight:900;
        }

        .formGroup{
          display:flex;
          flex-direction:column;
          align-items:center;
          margin-bottom:14px;
        }

        .label{
          font-size:15px;
          margin-bottom:6px;
          color:#cbd5f5;
          font-weight:600;
        }

        .input{
          width:240px;
          padding:8px 10px;
          border-radius:10px;
          border:1px solid rgba(148,163,184,0.5);
          background:rgba(15,23,42,0.9);
          color:#e5e7eb;
          outline:none;
          text-align:center;
          transition:transform .2s ease, box-shadow .2s ease;
        }

        .input:hover,
        .input:focus{
          transform:scale(1.06);
          box-shadow:0 0 10px rgba(56,189,248,0.35);
        }

        .btn{
          width:100%;
          padding:12px;
          border:none;
          border-radius:12px;
          font-weight:800;
          cursor:pointer;
          color:white;
          background:linear-gradient(270deg,#22c55e,#3b82f6,#eab308,#ec4899);
          background-size:600% 600%;
          animation:move 6s ease infinite;
          transition:transform .3s ease;
          margin-top:10px;
        }

        .btn:hover{
          transform:scale(1.05);
        }

        @keyframes move{
          0%{background-position:0% 50%}
          50%{background-position:100% 50%}
          100%{background-position:0% 50%}
        }

        .link{
          display:block;
          margin-top:14px;
          color:#38bdf8;
          text-decoration:none;
        }

        .error{
          margin-top:10px;
          color:#f87171;
        }
      `}</style>

      <div className="card">
        <div className="title">כניסה למערכת</div>

        <div className="formGroup">
          <label className="label">שם משתמש</label>
          <input
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="formGroup">
          <label className="label">סיסמה</label>
          <input
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn" onClick={check}>
          התחבר
        </button>

        {isOpen && (
          <div className="error">
            שם משתמש או סיסמה שגויים
          </div>
        )}

        <Link className="link" to="/register">
          מעבר להרשמה
        </Link>
      </div>
    </div>
  );
};

export default Login;