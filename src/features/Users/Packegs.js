import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateUserPackage } from "./userSlice";
import axios from "axios";
import { useSelector } from "react-redux";

const icons = {
  basic: (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
      <path d="M3 11L12 4L21 11V20H3V11Z" stroke="#22c55e" strokeWidth="2" />
    </svg>
  ),
  standard: (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
      <path d="M4 18L10 10L14 14L20 6" stroke="#3b82f6" strokeWidth="2" />
    </svg>
  ),
  premium: (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2L15 9H22L16.5 13.5L18.5 21L12 17L5.5 21L7.5 13.5L2 9H9L12 2Z"
        stroke="#eab308"
        strokeWidth="2"
      />
    </svg>
  ),
  business: (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="3" width="16" height="18" stroke="#ec4899" strokeWidth="2" />
      <path d="M9 21V14H15V21" stroke="#ec4899" strokeWidth="2" />
    </svg>
  ),
};

const packagesData = [
  { id: "basic", title: "בסיסי", price: 49, desc: "ניהול בסיסי של פרסומי יחידות בצורה פשוטה.", features: ["עד 2 נכסים", "ניהול בסיסי", "תמיכה בסיסית"] },
  { id: "standard", title: "סטנדרט", price: 99, desc: "שליטה רחבה יותר עם כלי חיפוש וניהול.", features: ["עד 10 נכסים", "חיפוש מתקדם", "עדכונים שוטפים"] },
  { id: "premium", title: "פרימיום", price: 199, desc: "חשיפה גבוהה וקידום נכסים בצורה בולטת.", features: ["ללא הגבלה", "קידום בעמוד ראשי", "אנליטיקה"], isNew: true },
  { id: "business", title: "עסקי", price: 349, desc: "ניהול מלא לסוכנויות ועסקים גדולים.", features: ["ניהול סוכנות", "הרשאות משתמשים", "תמיכה אישית"] },
];

export default function MembershipPackages() {
  const dispatch = useDispatch();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedMonths, setSelectedMonths] = useState(3);
  const [creditCardDetails, setCreditCardDetails] = useState({ number: "", expiry: "", cvv: "" });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaymentStage, setIsPaymentStage] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSuccessPopup, setIsSuccessPopup] = useState(false);

  const totalPrice = selectedPackage ? selectedPackage.price * selectedMonths : 0;
  const user = useSelector(state => state.users.loggedInUser);
  const handlePackageSelect = (pkg) => {
    setSelectedPackage(pkg);
    setIsPopupOpen(true);
    setIsPaymentStage(false);
    setSelectedMonths(3);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setCreditCardDetails({ number: "", expiry: "", cvv: "" });
    setErrorMessage("");
    setIsProcessing(false);
    setIsPaymentStage(false);
  };

  const handleMonthChange = (e) => setSelectedMonths(Number(e.target.value));
  const handleCreditCardChange = (e) => setCreditCardDetails({ ...creditCardDetails, [e.target.name]: e.target.value });

  const validateCreditCard = () => {
    const { number, expiry, cvv } = creditCardDetails;
    if (!number || !expiry || !cvv) { setErrorMessage("כל השדות חייבים להיות מלאים."); return false; }
    if (number.length !== 16) { setErrorMessage("מספר כרטיס אשראי לא תקין."); return false; }
    const expiryParts = expiry.split("/");
    if (expiryParts.length !== 2 || expiryParts[0].length !== 2 || expiryParts[1].length !== 2) { setErrorMessage("תוקף כרטיס לא תקין."); return false; }
    if (cvv.length !== 3) { setErrorMessage("CVV לא תקין."); return false; }
    setErrorMessage(""); return true;
  };

  const handleProceedToPayment = () => setIsPaymentStage(true);

  const handleSubmitPayment = () => {
    if (!validateCreditCard()) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsPopupOpen(false);
      setIsSuccessPopup(true);
      // עדכון הסטייט הגלובלי של החבילה
      dispatch(updateUserPackage({
        packageId: selectedPackage.id,
        daysLeft: selectedMonths * 30,
        title: selectedPackage.title,
        price: selectedPackage.price,
        months: selectedMonths
      }));
      setTimeout(() => setIsSuccessPopup(false), 4000);
    }, 2000);
  };

  return (
    <div style={{ direction: "rtl", padding: "40px", minHeight: "100vh", background: "radial-gradient(circle at top, #020617 0%, #000000 55%, #020617 100%)", color: "#f9fafb" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "22px", maxWidth: "1300px", margin: "0 auto" }}>
        {packagesData.map((pkg) => (
          <div key={pkg.id} className="card" style={{ background: "#020617", borderRadius: "20px", border: "2px solid transparent", backgroundImage: "linear-gradient(#020617,#020617), conic-gradient(from 180deg,#22c55e,#3b82f6,#eab308,#ec4899,#22c55e)", backgroundOrigin: "border-box", backgroundClip: "padding-box, border-box", boxShadow: "0 18px 55px rgba(0,0,0,0.95)", padding: "28px", minHeight: "520px", display: "flex", flexDirection: "column", justifyContent: "space-between", transition: "transform 0.3s ease", position: "relative" }}>
            {pkg.isNew && <div style={{ position: "absolute", top: "12px", left: "12px", background: "linear-gradient(90deg,#f97316,#ef4444,#ec4899)", color: "#fff", padding: "5px 12px", borderRadius: "999px", fontSize: "12px", fontWeight: 800 }}>חדש!</div>}
            <div style={{ textAlign: "center" }}>
              {icons[pkg.id]}
              <h2 style={{ fontSize: "34px", color: "#38bdf8" }}>{pkg.title}</h2>
              <div style={{ fontSize: "38px", color: "#eab308" }}>₪{pkg.price}</div>
              <p style={{ fontSize: "14px", color: "#cbd5f5" }}>{pkg.desc}</p>
            </div>
            <ul style={{ listStyle: "none", padding: 0, fontSize: "14px", color: "#e5e7eb", lineHeight: "1.8" }}>
              {pkg.features.map((f, i) => (<li key={i}>• {f}</li>))}
            </ul>
            <button className="btn-animated" style={{ padding: "14px", borderRadius: "14px" }} onClick={() => handlePackageSelect(pkg)}>בחר חבילה</button>
          </div>
        ))}
      </div>

      {/* Popup */}
      {isPopupOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.8)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
          <div style={{ background: "#020617", borderRadius: "20px", padding: "40px", width: "400px", position: "relative", textAlign: "center" }}>
            {!isPaymentStage ? (
              <>
                <h2 style={{ fontSize: "28px", color: "#38bdf8", marginBottom: "20px" }}>{selectedPackage.title}</h2>
                             
                
                
                







<div style={{ marginBottom: "15px" }}>בחר מספר חודשים</div>

<div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
  {[3, 6, 12].map((m) => (
    <button
      key={m}
      onClick={() => setSelectedMonths(m)}
      className="btn-animated"
      style={{
        padding: "10px 16px",
        borderRadius: "10px",
        opacity: selectedMonths === m ? 1 : 0.6,
        transform: selectedMonths === m ? "scale(1.05)" : "scale(1)"
      }}
    >
      {m === 12 ? "12 חודשים" : `${m} חודשים`}
    </button>
  ))}
</div>











                <div style={{ marginTop: "20px", fontSize: "18px", color: "#eab308" }}>
                  סך לתשלום: ₪{totalPrice}
                </div>
                <button onClick={handleProceedToPayment} className="btn-animated" style={{ marginTop: "20px" }}>המשך לתשלום</button>
                <button onClick={closePopup} style={{ marginTop: "10px", color: "#f87171" }}>ביטול</button>
              </>
            ) : (
              <>
                <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>פרטי כרטיס אשראי</h2>
                <input type="text" name="number" placeholder="מספר כרטיס (16 ספרות)" value={creditCardDetails.number} onChange={handleCreditCardChange} style={{ width: "100%", marginBottom: "10px", padding: "10px", borderRadius: "10px" }}/>
                <input type="text" name="expiry" placeholder="תוקף (MM/YY)" value={creditCardDetails.expiry} onChange={handleCreditCardChange} style={{ width: "100%", marginBottom: "10px", padding: "10px", borderRadius: "10px" }}/>
                <input type="text" name="cvv" placeholder="CVV" value={creditCardDetails.cvv} onChange={handleCreditCardChange} style={{ width: "100%", marginBottom: "10px", padding: "10px", borderRadius: "10px" }}/>
                {errorMessage && <div style={{ color: "#f87171", marginBottom: "10px" }}>{errorMessage}</div>}
                <button onClick={handleSubmitPayment} className="btn-animated" style={{ marginTop: "10px" }}>
                  {isProcessing ? (
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span className="spinner" style={{ width: "20px", height: "20px", border: "3px solid #fff", borderTop: "3px solid transparent", borderRadius: "50%", marginRight: "10px", animation: "spin 1s linear infinite" }}></span>
                      מתקשר לחברת האשראי...
                    </span>
                  ) : "שלם"}
                </button>
                <button onClick={closePopup} style={{ marginTop: "10px", color: "#f87171" }}>ביטול</button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Success Popup */}
      {isSuccessPopup && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.9)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000, flexDirection: "column", color: "#fff", textAlign: "center", padding: "20px" }}>
          <div className="checkmark">
            ✔
          </div>
          <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>התשלום בוצע בהצלחה!</h1>
          <p style={{ fontSize: "20px", maxWidth: "600px" }}>
            תודה שהשתמשתם בשרות של NextNest. נשמח להמשיך לשרת אתכם בצורה הטובה ביותר.
          </p>
          <button onClick={() => setIsSuccessPopup(false)} style={{ marginTop: "30px", padding: "15px 30px", fontSize: "20px", borderRadius: "14px", border: "none", cursor: "pointer", background: "linear-gradient(270deg,#22c55e,#3b82f6,#eab308,#ec4899)", color: "#fff" }}>
            סגור
          </button>
        </div>
      )}

      <style>{`
        .card:hover { transform: scale(1.08); }
        .btn-animated { padding: 14px; border: none; border-radius: 14px; font-weight: 800; cursor: pointer; color: white; background: linear-gradient(270deg,#22c55e,#3b82f6,#eab308,#ec4899); background-size: 600% 600%; animation: move 6s ease infinite; transition: transform 0.3s ease; }
        .btn-animated:hover { transform: scale(1.15); }
        @keyframes move { 0% {background-position:0% 50%} 50% {background-position:100% 50%} 100% {background-position:0% 50%} }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .checkmark { font-size: 100px; color: #22c55e; font-weight: 900; animation: drawCheck 1s ease forwards; }
        @keyframes drawCheck { 0% { opacity: 0; transform: scale(0.5) rotate(-45deg); } 50% { opacity: 1; transform: scale(1.2) rotate(0deg); } 100% { transform: scale(1) rotate(0deg); } }
      `}</style>
    </div>
  );
}