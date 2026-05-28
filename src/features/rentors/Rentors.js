



import axios from "axios";
import { useEffect, useState } from "react";
// import "../../App.css"; 
const RenterHome = () => {
  const [arr, setArr] = useState([]);
  const [start, setstart] = useState(false);
  const [search, setSearch] = useState(""); 
  const [cityFilter, setCityFilter] = useState("");



// const removeRenter = (idd) => {
//     alert("i try to delete the code..." + " " + idd);
//     axios.delete("https://localhost:7150/api/Renter/removeRenter/"+idd  ).then(
//       res=>
//          setArr(res.data)
//     );
//   };



  const removeRentor = (idd) => {
  alert("i try to delete the code..." + " " + idd);
  axios.delete("https://localhost:7150/api/Rentor/removeRentor/" + idd)
    .then(() => {
      setArr(prev => prev.filter(r => r.rentorId !== idd));
    })
    .catch(err => {
      alert("מחיקה נכשלה");
      console.error(err);
    });
};
  useEffect(() => {
    axios.get("https://localhost:7150/api/Rentor/GetAll").then((res) => {
      setArr(res.data);
      setstart(true)
      console.log(res.data);
    });

    
  }, []); 
  const k = () => {
    // axios.get("https://localhost:7150/api/Renter/GetAll").then((res) => {
    //   setArr(res.data);
    //   console.log(res.data);} );
   };
  
  // רשימת ערים ייחודית 
  const cities = Array.from(new Set(arr.map((r) => r.rentorCity).filter((c) => c && c.trim() !== "")));
  // סינון לפי חיפוש + עיר 
  const filteredArr = arr.filter((r) => {
    const text = ((r.rentorFamily || "") + " " + (r.rentorEmail || "")
      + " " + (r.rentorPhone || "") + " " + (r.rentorCity || "")).toLowerCase();
    const matchesSearch = text.includes(search.toLowerCase());
    const matchesCity = !cityFilter || (r.rentorCity || "") === cityFilter;
    return matchesSearch && matchesCity;
  }); return (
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
      }} >
      {/* טקסט נע לרוחב העמוד */}
      <div style={{
        position: "relative",
        overflow: "hidden",
        whiteSpace: "nowrap",
        borderBottom: "1px solid rgba(148,163,184,0.4)",
        paddingBottom: "8px",
        marginBottom: "16px",
      }} >
        {/* <div style={{
      display: "inline-block",
      animation: "marquee 18s linear infinite", fontWeight: 700,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      fontSize: "12px", color: "#38bdf8",
    }}
     >  </div>  */}
      </div>
      {/* "משהו זז" ברקע – עיגול זוהר מסתובב לאט */}
      <div style={{
        position: "absolute",
        top: "-120px",
        left: "-80px",
        width: "260px",
        height: "260px",
        borderRadius: "50%",
        background: "conic-gradient(from 90deg, rgba(56,189,248,0.4), rgba(192, 236, 72, 0.4), rgba(129,140,248,0.5), rgba(56,189,248,0.4))",
        filter: "blur(26px)",
        opacity: 0.5,
        animation: "slowSpin 26s linear infinite",
        pointerEvents: "none",
        zIndex: 0,
      }} />
      {/* טולבר: כפתור + סינונים */}
      <div style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        marginBottom: "24px", alignItems: "center",
        position: "relative", zIndex: 1,
      }} >
        <button 
          // תוקן מ-onDISABLEDclick 
          style={{
            background: "linear-gradient(135deg,#ec4899,#8b5cf6)",
            color: "white", 
            border: "none", 
            padding: "8px 20px",
            borderRadius: "999px", 
            cursor: "pointer",
            boxShadow: "0 12px 30px rgba(236,72,153,0.65)",
            fontWeight: 700, 
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease",
          }} > לרשימת השוכרים </button>
        <input type="text" 
        placeholder="חיפוש לפי שם / מייל / טלפון / עיר..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          // תוקן 
          style={{
            minWidth: "260px", 
            padding: "8px 14px",
            borderRadius: "999px", 
            border: "1px solid rgba(148,163,184,0.7)",
            outline: "none", 
            background: "rgba(15,23,42,0.9)",
            color: "#e5e7eb",
            boxShadow: "0 6px 18px rgba(15,23,42,0.9)",
          }} />
        <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)}
          style={{
            padding: "8px 14px",
            borderRadius: "999px",
            border: "1px solid rgba(148,163,184,0.7)",
            background: "rgba(15,23,42,0.9)", 
            color: "#e5e7eb",
            boxShadow: "0 6px 18px rgba(15,23,42,0.9)",
             cursor: "pointer",
          }} >
          <option value="">כל הערים</option> 
          {cities.map((c) => (<option key={c} value={c}> {c} </option>))}
        </select> </div>
      {/* רשימת השוכרים – כרטיסים שחורים, נמוכים, מסגרת צבעונית מתחלפת, מתהפכים */}
      <div id="aba" style={{
        flexWrap:"wrap",
        margin: "0 auto",
        display: "grid",
        //gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
         maxWidth:"1900px",
        gap: "18px",
        position: "relative", 
        zIndex: 1,
      }} > {filteredArr.map((r, index) => (<div key={r.RentorId}
        style={{ perspective: "1000px", }} > <div style={{
          position: "relative",
          height: "230px",
          transformStyle: "preserve-3d", 
          animation: "cardFlipIn 0.7s ease-out forwards",
          animationDelay: `${index * 0.08}s`, 
          opacity: 0,
        }} >
          {/* צד קדמי – רקע שחור, מסגרת צבעונית מתחלפת */}
          <div style={{
             
            position: "absolute",
            inset: 0,
            background: "#020617",
            borderRadius: "16px",
            border: "2px solid transparent",
            backgroundImage: "linear-gradient(#020617,#020617), conic-gradient(from 180deg, #22c55e, #eab308, #ec4899, #6366f1, #22c55e)",
            backgroundOrigin: "border-box",
            backgroundClip: "padding-box, border-box",
            boxShadow: "0 16px 40px rgba(0,0,0,0.9)",
            overflow: "hidden",
            transform: "rotateY(0deg)",
            backfaceVisibility: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "10px 12px",
          }} >
            <div style={{
              // display: "flex",
              // justifyContent: "space-between",
              // alignItems: "center"
            }} >
              <span className="zx" style={{
                fontSize: "20px",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "#38bdf8",
              }} > rentor card </span>
              <button
                onClick={() => { removeRentor(r.rentorId); }}
                style={{
                 
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "16px",




                  background: "rgba(248,113,113,0.1)", 
                  border: "1px solid rgba(248,113,113,0.8)",
                  cursor: "pointer",
                  fontSize: "14px",
                  color: "#fecaca",
                  borderRadius: "999px",
                  width: "28px",
                  height: "28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }} > ❌ </button>

            </div> <div style={{ fontSize: "20px", lineHeight: 1.4 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }} >
                <span style={{ color: "#9ca3af" }}>קוד:</span> <span style={{ color: "#facc15", fontWeight: 600 }} >
                  {r.rentorId}
                </span> </div>
              <div style={{ display: "flex", justifyContent: "space-between" }} >
                <span style={{ color: "#9ca3af" }}>שם:</span>
                <span style={{ color: "#a5b4fc", fontWeight: 600 }} >
                  {r.rentorName}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }} >
                <span style={{ color: "#9ca3af" }}>אימייל:</span>
                <span style={{ color: "#6ee7b7", fontWeight: 500 }} >
                  {r.rentorEmail} </span> </div>
 
               <div style={{ display: "flex", justifyContent: "space-between" }} >
                <span style={{ color: "#9ca3af" }}>טלפון:</span>
                <span style={{ color: "#ec4899", fontWeight: 500 }} >
                  {r.rentorPhone} </span> </div>


              <div style={{ display: "flex", justifyContent: "space-between" }} >
                <span style={{ color: "#9ca3af" }}>עיר:</span>
                <span style={{ color: "#38bdf8", fontWeight: 600 }} >
                  {r.rentorCity} </span> </div> </div> </div>
          {/* צד אחורי – גם שחור, עם מסגרת צבעונית אחרת */}
          <div style={{
            position: "absolute",
            inset: 0,
            background: "#020617",
            borderRadius: "16px",
            border: "2px solid transparent",
            backgroundImage: "linear-gradient(#020617,#020617), conic-gradient(from 0deg, #ec4899, #22c55e, #eab308, #6366f1, #ec4899)", backgroundOrigin: "border-box", backgroundClip: "padding-box, border-box", boxShadow: "0 16px 40px rgba(0,0,0,0.9)", overflow: "hidden", transform: "rotateY(180deg)", backfaceVisibility: "hidden", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "10px 12px", fontSize: "11px", color: "#e5e7eb",
          }} >
            <div style={{ marginBottom: "6px", color: "#f97316", fontWeight: 600, }} > פרטי קשר </div> <div style={{ textAlign: "center" }}>
              <div style={{ marginBottom: "2px" }}> <span style={{ color: "#9ca3af" }}>מייל:</span>{" "}
                <span style={{ color: "#f9a8d4" }}>{r.renterEmail}</span>
              </div>
              <div> <span style={{ color: "#9ca3af" }}>שם מלא:</span>
                {" "} <span style={{ color: "#a5b4fc" }}>{r.renterFamily}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>))}

{!start  && (<div style={{
          gridColumn: "1 / -1",
          textAlign: "center",
          padding: "24px",
          color: "#9ca3af",
          fontWeight: 500,
          animation: "emptyFade 0.4s ease-out",
        }} >...טוען נתונים </div>)}



        {filteredArr.length === 0 && start &&(<div style={{
          gridColumn: "1 / -1",
          textAlign: "center",
          padding: "24px",
          color: "#9ca3af",
          fontWeight: 500,
          animation: "emptyFade 0.4s ease-out",
        }} > לא נמצאו שוכרים לפי הסינון הנוכחי. </div>)}
      </div>






      {/* אנימציות */}
      <style>













        
        {` @keyframes cardFlipIn { 0% { opacity: 0; transform: rotateY(-90deg) translateY(10px); } 60% { opacity: 1; transform: rotateY(10deg) translateY(-2px); } 100% { opacity: 1; transform: rotateY(0deg) translateY(0); } } @keyframes emptyFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } } @keyframes marquee { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } } @keyframes slowSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } `}


      </style>
    </div>);
};
export default RenterHome;