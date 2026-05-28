import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();

  const [u, setU] = useState({
    renterFamily: "",
    renterEmail: "",
    renterPhone: "",
    renterCity: "",
    packageId: 0,
    // packageStartDate: new Date(),
    renterId:0
    // packageStartDate:new Date(4/19/2026),   
    // packageFinishDate: new Date()
  });

  const onRegister = () => {
    // בדיקת תקינות בסיסית
    if (
      !u.renterFamily.trim() ||
      !u.renterEmail.trim() ||
      !u.renterPhone.trim() ||
      !u.renterCity.trim()
    ) {
      alert("יש למלא את כל השדות");
      return;
    }

    axios
      .post("https://localhost:7150/api/Renter/findRenter",u)
      .then((res) => {
        if (res.data === true) {
          alert("כבר נרשמת בעבר");
        } else {
          setU({ ...u, packageId:1 })
          axios
            .post("https://localhost:7150/api/Renter/addRenter",u)
            .then(() => {
              
              alert("נוסף בהצלחה");
             
              navigate("/login");
            })
            .catch(() => alert("שגיאה בהוספה"));
        }
      });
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
      `}</style>

      <div className="card">
        <div className="title">הרשמה</div>

        <div className="formGroup">
          <label className="label">שם משתמש</label>
          <input
            className="input"
            onChange={(e) =>
              setU({ ...u, renterFamily: e.target.value })
            }
          />
        </div>

        <div className="formGroup">
          <label className="label">אימייל</label>
          <input
            className="input"
            onChange={(e) =>
              setU({ ...u, renterEmail: e.target.value })
            }
          />
        </div>

        <div className="formGroup">
          <label className="label">טלפון</label>
          <input
            className="input"
            onChange={(e) =>
              setU({ ...u, renterPhone: e.target.value })
            }
          />
        </div>

        <div className="formGroup">
          <label className="label">עיר</label>
          <input
            className="input"
            onChange={(e) =>
              setU({ ...u, renterCity: e.target.value })
            }
          />
        </div>

        <button className="btn" onClick={onRegister}>
          הרשם
        </button>

        <Link className="link" to="/login">
          כבר רשום? התחברות
        </Link>
      </div>
    </div>
  );
};

export default Register;