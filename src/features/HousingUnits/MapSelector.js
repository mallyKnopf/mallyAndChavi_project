import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PremiumLocationSelector() {
  const data = {
    צפון: { חצור: { כרמל: ["חורב", "מוריה"], הדר: ["הרצל", "בלפור"] }, נצרת: { מרכז: ["אלחרם", "סוק"] } },
    מרכז: { "בני ברק": { מרכז: ["רבי עקיבא","רשבם","דונולו","חזון איש"], צפון: ["רמת אביב","לוי אשכול"] }, רעננה: { מערב: ["אחוזה","הנשיאים"] } },
    דרום: { "אשדוד": { "רובע ז": ["עקביה בן מהללאל","בעל הנס"], "רובע ג": ["שלמה בן יוסף","העצמאות"] }, "ערד": { "מעוף": ["דוכיפת","עורב"], "רותם": ["הצבעוני","אודם","שושן","רקפת"] } },
  };

  const [area, setArea] = useState("");
  const [city, setCity] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [street, setStreet] = useState("");
  const [popup, setPopup] = useState(false);
  const [done, setDone] = useState(false);

  const navigate = useNavigate();
  const isComplete = area && city && neighborhood && street;

  const confirm = () => {
    setPopup(false);
    setDone(true);
    setTimeout(() => {
      setDone(false);
      navigate(`/addHosing?area=${area}&city=${city}&neighborhood=${neighborhood}&street=${street}`);
    }, 1600);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>בחירת מיקום נכס</h2>

        <div style={styles.grid}>
          {Object.keys(data).map((a) => (
            <div key={a} onClick={() => { setArea(a); setCity(""); setNeighborhood(""); setStreet(""); }}
              style={{ ...styles.item, background: area === a ? "#00f5ff" : "#111", boxShadow: area === a ? "0 0 15px #00f5ff" : "none" }}>
              {a}
            </div>
          ))}
        </div>

        {area && (
          <div style={styles.grid}>
            {Object.keys(data[area]).map((c) => (
              <div key={c} onClick={() => { setCity(c); setNeighborhood(""); setStreet(""); }}
                style={{ ...styles.item, background: city === c ? "#ff00ff" : "#1a1a1a", boxShadow: city === c ? "0 0 15px #ff00ff" : "none" }}>
                {c}
              </div>
            ))}
          </div>
        )}

        {city && (
          <div style={styles.grid}>
            {Object.keys(data[area][city]).map((n) => (
              <div key={n} onClick={() => setNeighborhood(n)}
                style={{ ...styles.item, background: neighborhood === n ? "#00ff85" : "#222", boxShadow: neighborhood === n ? "0 0 15px #00ff85" : "none" }}>
                {n}
              </div>
            ))}
          </div>
        )}

        {neighborhood && (
          <div style={styles.grid}>
            {data[area][city][neighborhood].map((s) => (
              <div key={s} onClick={() => setStreet(s)}
                style={{ ...styles.item, background: street === s ? "#ffd000" : "#2a2a2a", boxShadow: street === s ? "0 0 15px #ffd000" : "none" }}>
                {s}
              </div>
            ))}
          </div>
        )}

        {isComplete && (
          <div style={styles.resultBox}>
            ✔ {area} → {city} → {neighborhood} → {street}
            <br />
            <button style={styles.btn} onClick={() => setPopup(true)}>בחר מיקום</button>
          </div>
        )}

        {popup && (
          <div style={styles.overlay}>
            <div style={styles.popup}>
              <h3>אישור מיקום</h3>
              <div style={styles.box}>{area} → {city} → {neighborhood} → {street}</div>
              <div style={{ display: "flex", gap: 10 }}>
                <button style={styles.ok} onClick={confirm}>אישור</button>
                <button style={styles.fix} onClick={() => setPopup(false)}>תיקון</button>
              </div>
            </div>
          </div>
        )}

        {done && (
          <div style={styles.successOverlay}>
            <div style={{ textAlign: "center" }}>
              <svg width="200" height="200" viewBox="0 0 100 100">
                <path d="M20 55 L40 75 L80 25" fill="none" stroke="#00ff85" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="120" strokeDashoffset="120" style={{ animation: "drawCheck 0.6s ease forwards", filter: "drop-shadow(0 0 15px #00ff85)" }}/>
              </svg>
              <div style={styles.successText}>מיקום הוזן בהצלחה</div>
            </div>
          </div>
        )}

        <style>{`@keyframes drawCheck { to { stroke-dashoffset: 0; } }`}</style>
      </div>
    </div>
  );
}

/* --- Styles --- */
const styles = {
  page: { minHeight: "100vh", background: "radial-gradient(circle, #000, #050505)", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: "Arial", color: "white" },
  card: { width: "90%", maxWidth: 800, padding: 25, borderRadius: 20, background: "rgba(0,0,0,0.7)", boxShadow: "0 0 40px rgba(0,255,255,0.1)" },
  title: { textAlign: "center", marginBottom: 20, textShadow: "0 0 10px cyan" },
  grid: { display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 15 },
  item: { padding: "10px 15px", borderRadius: 12, cursor: "pointer", fontWeight: "bold", color: "white" },
  resultBox: { marginTop: 20, textAlign: "center", padding: 15, background: "rgba(255,255,255,0.05)", borderRadius: 12 },
  btn: { marginTop: 10, padding: "10px 15px", border: "none", borderRadius: 10, cursor: "pointer", background: "linear-gradient(90deg,#00f5ff,#ff00ff)", color: "white", fontWeight: "bold" },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", display: "flex", justifyContent: "center", alignItems: "center" },
  popup: { background: "rgba(20,20,20,0.95)", padding: 25, borderRadius: 16, textAlign: "center", boxShadow: "0 0 30px #00f5ff" },
  box: { margin: "15px 0", padding: 10, background: "#111", borderRadius: 10 },
  ok: { flex: 1, padding: 10, background: "#00ff85", border: "none", borderRadius: 10, cursor: "pointer" },
  fix: { flex: 1, padding: 10, background: "#ff004c", border: "none", borderRadius: 10, cursor: "pointer" },
  successOverlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 9999 },
  successText: { marginTop: 15, fontSize: 18, color: "#00ff85", textShadow: "0 0 10px #00ff85", fontWeight: "bold" },
};