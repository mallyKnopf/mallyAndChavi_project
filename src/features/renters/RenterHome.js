import axios from "axios";
import { useEffect, useState } from "react";

const RenterHome = () => {
  const [arr, setArr] = useState([]);
  const [start, setStart] = useState(false); 
  const [search, setSearch] = useState(""); 
  const [cityFilter, setCityFilter] = useState("");

  // הסרת שוכר
  const removeRenter = (idd) => {
    alert("Trying to delete the code..." + " " + idd);
    axios.delete(`https://localhost:7150/api/Renter/removeRenter/${idd}`)
      .then((res) => {
        // עדכון הרשימה אחרי מחיקה
        setArr(prevArr => prevArr.filter(renter => renter.renterId !== idd));
      })
      .catch(error => {
        alert("שגיאה במחיקה: " + error);
      });
  };

  // טעינת נתונים מה-API
  useEffect(() => {
    axios.get("https://localhost:7150/api/Renter/GetAll")
      .then((res) => {
        setArr(res.data);
        setStart(true);
        console.log(res.data);
      })
      .catch(error => {
        console.error("שגיאה בטעינת הנתונים:", error);
        setStart(true);  // סיים את הטעינה למרות השגיאה
      });
  }, []);

  // רענון רשימת השוכרים
  const k = () => {
    axios.get("https://localhost:7150/api/Renter/GetAll")
      .then((res) => {
        setArr(res.data);
        console.log(res.data);
      })
      .catch(error => {
        console.error("שגיאה בטעינת הנתונים:", error);
      });
  };

  // רשימת ערים ייחודית
  const cities = Array.from(new Set(arr.map((r) => r.renterCity).filter((c) => c && c.trim() !== "")));

  // סינון לפי חיפוש + עיר
  const filteredArr = arr.filter((r) => {
    const text = ((r.renterFamily || "") + " " + (r.renterEmail || "")
      + " " + (r.renterPhone || "") + " " + (r.renterCity || "")).toLowerCase();
    const matchesSearch = text.includes(search.toLowerCase());
    const matchesCity = !cityFilter || (r.renterCity || "") === cityFilter;
    return matchesSearch && matchesCity;
  });

  return (
    <div className="home"
      style={{
        direction: "rtl",
        padding: "20px",
        minHeight: "100vh",
        background: "radial-gradient(circle at top, #020617 0%, #000000 55%, #020617 100%)",
        color: "#f9fafb",
        fontFamily: "Alef, Assistant, sans-serif",
        overflow: "hidden",
        position: "relative",
      }}>
      {/* כפתור + סינונים */}
      <div style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        marginBottom: "24px", alignItems: "center",
        position: "relative", zIndex: 1,
      }}>
        <button onClick={k}
          style={{
            background: "linear-gradient(135deg,#ec4899,#8b5cf6)",
            color: "white", border: "none", padding: "8px 20px",
            borderRadius: "999px", cursor: "pointer",
            boxShadow: "0 12px 30px rgba(236,72,153,0.65)",
            fontWeight: 700, letterSpacing: "0.03em",
            textTransform: "uppercase",
            transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease",
          }}>
          לרשימת השוכרים
        </button>

        {/* חיפוש */}
        <input type="text" placeholder="חיפוש לפי שם / מייל / טלפון / עיר..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            minWidth: "260px", padding: "8px 14px",
            borderRadius: "999px", border: "1px solid rgba(148,163,184,0.7)",
            outline: "none", background: "rgba(15,23,42,0.9)",
            color: "#e5e7eb", boxShadow: "0 6px 18px rgba(15,23,42,0.9)",
          }} />

        {/* סינון לפי עיר */}
        <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)}
          style={{
            padding: "8px 14px",
            borderRadius: "999px",
            border: "1px solid rgba(148,163,184,0.7)",
            background: "rgba(15,23,42,0.9)", color: "#e5e7eb",
            boxShadow: "0 6px 18px rgba(15,23,42,0.9)", cursor: "pointer",
          }}>
          <option value="">כל הערים</option>
          {cities.map((c) => (<option key={c} value={c}>{c}</option>))}
        </select>
      </div>

      {/* רשימת השוכרים */}
      <div id="aba" style={{
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        maxWidth: "900px",
        gap: "18px",
        position: "relative", zIndex: 1,
      }}>
        {filteredArr.map((r, index) => (
          <div key={r.renterId} style={{ perspective: "1000px" }}>
            <div style={{
              position: "relative", height: "250px", transformStyle: "preserve-3d",
              animation: "cardFlipIn 0.7s ease-out forwards", animationDelay: `${index * 0.08}s`, opacity: 0,
            }}>
              <div style={{
                position: "absolute", inset: 0, background: "#020617",
                borderRadius: "16px", border: "2px solid transparent",
                backgroundImage: "linear-gradient(#020617,#020617), conic-gradient(from 180deg, #22c55e, #eab308, #ec4899, #6366f1, #22c55e)",
                backgroundOrigin: "border-box", backgroundClip: "padding-box, border-box",
                boxShadow: "0 16px 40px rgba(0,0,0,0.9)", overflow: "hidden", transform: "rotateY(0deg)",
                backfaceVisibility: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between",
                padding: "10px 12px",
              }}>
                <span className="zx" style={{ fontSize: "20px", textTransform: "uppercase", letterSpacing: "0.15em", color: "#38bdf8" }}>
                  renter card
                </span>
                <button onClick={() => { removeRenter(r.renterId); }}
                  style={{
                    background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.8)",
                    cursor: "pointer", fontSize: "14px", color: "#fecaca",
                    borderRadius: "999px", width: "28px", height: "28px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                  ❌
                </button>
                {/* פרטי השוכר */}
                <div style={{ fontSize: "20px", lineHeight: 1.4 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#9ca3af" }}>קוד:</span> <span style={{ color: "#facc15", fontWeight: 600 }}>{r.renterId}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#9ca3af" }}>שם:</span>
                    <span style={{ color: "#a5b4fc", fontWeight: 600 }}>{r.renterFamily}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#9ca3af" }}>טלפון:</span>
                    <span style={{ color: "#6ee7b7", fontWeight: 500 }}>{r.renterPhone}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#9ca3af" }}>עיר:</span>
                    <span style={{ color: "#38bdf8", fontWeight: 600 }}>{r.renterCity}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#9ca3af" }}>תחילת החבילה:</span>
                    <span style={{ color: "#38bdf8", fontWeight: 600 }}>{r.packageStartDate}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#9ca3af" }}>מספר חבילה:</span>
                    <span style={{ color: "#38bdf8", fontWeight: 600 }}>{r.packageId}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* טעינה או הודעה שאין תוצאות */}
      {!start && (<div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "24px", color: "#9ca3af", fontWeight: 500, animation: "emptyFade 0.4s ease-out" }}>
        ...טוען נתונים
      </div>)}

      {filteredArr.length === 0 && start && (<div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "24px", color: "#9ca3af", fontWeight: 500, animation: "emptyFade 0.4s ease-out" }}>
        לא נמצאו שוכרים לפי הסינון הנוכחי.
      </div>)}
    </div>
  );
};

export default RenterHome;