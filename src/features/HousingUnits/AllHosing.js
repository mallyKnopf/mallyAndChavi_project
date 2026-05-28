import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Housing.css";
import { useDispatch, useSelector } from "react-redux";
// import { loggedInUser } from "../Users/userSlice";

function DaysAvailableBadge({ house }) {
  const [today, setToday] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setToday(new Date()), 86400000);
    return () => clearInterval(timer);

    //  console.log("ALL HOUSES:", arr);

  }, []);

  if (!house.changeStatus) return <span style={{ color: "#9ca3af" }}>ללא מידע</span>;

  const statusDate = new Date(house.changeStatus);
  const diff = Math.ceil(Math.abs(today - statusDate) / (1000 * 60 * 60 * 24));
  const isTaken = house.housIsTaken;
  const text = isTaken ? `${diff} ימים תפוסה` : `${diff} ימים פנויה`;
  const color = isTaken ? "#f87171" : "#22c55e";

  return <span style={{ color, fontWeight: 600 }}>{text}</span>;
}

const HousHome = () => {
const [matchingHouses, setMatchingHouses] = useState([]);
const [showMatchModal, setShowMatchModal] = useState(false);
  const users = useSelector((state)=>state.users.users);
  const dispatch = useDispatch();
  const [arr, setArr] = useState([]);
  const [start, setStart] = useState(false);
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState(null);
  const [ableNext,setAbleNext] = useState(true)
  const [ablePrev,setAblePrev] = useState(true)
  const [isOpenRemove, setIsOpenRemove] = useState(false);
  const [selectedHouseToRemove, setSelectedHouseToRemove] = useState(null);
  const [arrRentor, setArrRentor] = useState([]);
  const loggedInUser = useSelector(state=>state.users.loggedInUser);
 
const [zoomedImage, setZoomedImage] = useState(null); // מכיל את כתובת התמונה המוגדלת
  const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString("he-IL") : "ללא תאריך";
const [showSaveSearch, setShowSaveSearch] = useState(false);

const [saveSearchForm, setSaveSearchForm] = useState({
  housInterestId: 0,
  renterId: loggedInUser?.renterId || 0,
  maxPrice: "",
  maxSize: "",
  minSize: ""
});







useEffect(() => {
  console.log("STEP 1 - EFFECT ENTERED");
  console.log("USER:", loggedInUser);

  if (!loggedInUser) {
    console.log("NO USER YET");
    return;
  }

  if (!loggedInUser.renterId) {
    console.log("NO RENTER ID");
    return;
  }

  console.log("STEP 2 - PASSED GUARD");

  const fetchMatches = async () => {
    try {
      console.log("FETCH START");

      const searchRes = await axios.get(
        `https://localhost:7150/api/Search/GetByRenter/${loggedInUser.renterId}`
      );

      console.log("SEARCH OK:", searchRes.data);

      const housesRes = await axios.get(
        "https://localhost:7150/api/HousingUnits/GetAllHousing"
      );

      console.log("HOUSES OK:", housesRes.data);

    } catch (err) {
      console.log("ERROR:");
      console.log(err);
    }
  };

  fetchMatches();
}, [loggedInUser]);






useEffect(() => {
  if (loggedInUser?.renterId) {
    setSaveSearchForm((prev) => ({
      ...prev,
      renterId: loggedInUser.renterId
    }));
  }
}, [loggedInUser]);



  const openPopup = (house) => { 
  setSelectedHouse(house);
  setIsOpen(true);
  // alert("selected is:"+selectedHouse)
};



const handleSaveSearchChange = (e) => {
  const { name, value } = e.target;

  setSaveSearchForm((prev) => ({
    ...prev,
    [name]: value
  }));
};



 const openPopupRemove = (house) => { 
  console.log("loggedInUser", loggedInUser);

  axios.get("https://localhost:7150/api/Rentor/GetAll")
    .then((res) => {
      const arr1 = res.data;
      
      const u = arr1.find(
        d => d.rentorEmail === loggedInUser?.Email
      );
      // console.log("HOUSE FROM SERVER:", house);
      // console.log("found user:", u);
      // console.log("house:", house);

      const isAdmin = loggedInUser?.role === "admin";
      const isOwner = u && String(house.rentorId) === String(u.rentorId);

      if (isAdmin || isOwner) {
        setSelectedHouseToRemove(house);
        setIsOpenRemove(true);
      } else {
        alert("אין הרשאה למחוק יחידה זו");
      }
    })
    .catch(err => {
      console.error(err);
      alert("שגיאה בטעינת נתוני משתמשים");
    });
};





const closePopupRemove = () => { 
    setIsOpenRemove(false); 
   setSelectedHouseToRemove(null)
  };




  const closePopup = () => { 
    setIsOpen(false); 
    setSelectedHouse(null); };

  const removeHouse = (idd) => {
    alert("מנסה למחוק דירה: " + idd);
    axios.delete(`https://localhost:7150/api/HousingUnits/removeHouse/${idd}`)
      .then(() =>
         setArr(arr.filter(h => h.housId !== idd)
    
    ));setIsOpenRemove(false);
  };

const next = (h) => {
setAblePrev(true)
let s = filteredArr.findIndex(a => a.housId === h.housId)

if(s != -1)
  {
    // if(s == filteredArr.length-1)
    //   setAbleNext(false)
      
let i =  filteredArr[s+1];
setSelectedHouse(i)

}
}

const prev = (q) => {
  
let s = filteredArr.findIndex(a => a.housId === q.housId)

 if(s != -1){
//   if(s == 0)
 // setAblePrev(false)
setSelectedHouse(filteredArr[s-1])
}

}





const saveSearch = async () => {
  if (!loggedInUser) {
    alert("יש להתחבר");
    return;
  }

  try {
    const payload = {
      housInterestId: 0,
      renterId: saveSearchForm.renterId,
      maxPrice: saveSearchForm.maxPrice,
      maxSize: saveSearchForm.maxSize,
      minSize: saveSearchForm.minSize,
      // interestsDate: new Date().toISOString()
    };

    await axios.post(
      "https://localhost:7150/api/Search/addYourInterest",
      
      payload
    );

    alert("החיפוש נשמר בהצלחה!");
    setShowSaveSearch(false);

  } catch (err) {
    console.error(err);
    alert("שגיאה בשמירת חיפוש");
  }
};











const favorite = async (h) => {

  if (!loggedInUser) {
    alert("יש להתחבר");
    return;
  }

  try {

    const existing = await axios.get(
      "https://localhost:7150/api/HousInterest/GetAllInter"
    );

    const alreadyExists = existing.data.some(
      x =>
        Number(x.housId) === Number(h.housId) &&
        Number(x.renterId) === Number(loggedInUser.renterId)
    );

    if (alreadyExists) {
      alert("כבר הבעת התעניינות בדירה זו");
      return;
    }

    const interestObj = {
      housId: Number(h.housId),
      renterId: Number(loggedInUser.renterId)
    };

    const res = await axios.post(
      "https://localhost:7150/api/HousInterest/addInterest",
      interestObj
    );

    console.log(res.data);

    alert("התעניינות נוספה בהצלחה!");

  } catch (err) {

    console.log(err.response?.data);
    console.log(err);

    alert("שגיאה בהוספת התעניינות");
  }
};

  useEffect(() => {
    axios.get('https://localhost:7150/api/HousingUnits/GetAllHousing')
      .then(res => { setArr(res.data); setStart(true); });
  }, []);

  const cities = Array.from(new Set(arr.map(r => r.housCity).filter(c => c && c.trim() !== "")));

  function dateToNumber(dateStr) {
    const d = new Date(dateStr);
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }

    const filteredArr = arr.filter(r => {
    const text = `${r.housCity || ""} ${r.housStreet || ""} ${r.housSize || ""} ${r.housDesc || ""}`.toLowerCase();
    const matchesSearch = text.includes(search.toLowerCase());
    const matchesCity = !cityFilter || r.housCity === cityFilter;

    // סינון לפי תאריך
    let matchesDate = true;
    if (searchDate && r.changeStatus) {
      const selected = dateToNumber(searchDate);
      const status = dateToNumber(r.changeStatus);

      // רק דירות פנויות בתאריך יוצגו
      if (!r.housIsTaken) {
        matchesDate = status <= selected;
      } else {
        matchesDate = false;
      }
    }

    // סינון לפי פנויות/תפוסות
    let matchesAvailability = true;
    if (availabilityFilter === "free") matchesAvailability = !r.housIsTaken;
    if (availabilityFilter === "taken") matchesAvailability = r.housIsTaken;

    return matchesSearch && matchesCity && matchesDate && matchesAvailability;
  });

  return (

  <>


{zoomedImage && (
  <div
    onDoubleClick={() => setZoomedImage(null)}
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "rgba(0,0,0,0.9)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 100000,
      cursor: "zoom-out",
      overflow: "hidden"
    }}
  >
    <img
  src={arr.find(h => h.housId === zoomedImage)?.housUrl || "/images/h1.jpg"} 
  alt="Zoomed House"
  style={{
    width: "80%",
    height: "80%",
    objectFit: "contain",
    transition: "transform 0.3s",
  }}
  onWheel={(e) => {
    e.preventDefault();
    const img = e.currentTarget;
    let scale = img.style.transform ? parseFloat(img.style.transform.replace("scale(", "").replace(")", "")) : 1;
    scale += e.deltaY * -0.001;
    scale = Math.min(Math.max(0.5, scale), 5);
    img.style.transform = `scale(${scale})`;
  }}
/>
  </div>
)}





    <div className="home" style={{ direction: "rtl", padding: "20px", minHeight: "100vh", background: "radial-gradient(circle at top, #020617 0%, #000000 55%, #020617 100%)", color: "#f9fafb", fontFamily: "Alef, Assistant, sans-serif", overflow: "hidden", position: "relative" }}>


      
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "24px", alignItems: "center", position: "relative", zIndex: 1 }}>
        
        
        <button
  onClick={() => setShowSaveSearch(true)}
  style={{
    padding: "8px 14px",
    borderRadius: "999px",
    border: "1px solid #38bdf8",
    background: "#020617",
    color: "#38bdf8",
    cursor: "pointer"
  }}
>
  שמירת חיפוש
</button>
        
        <Link to="/addHosing" >להוספת דירה למאגר</Link>

        <input
          type="date"
          placeholder="תאריך מבוקש"
          value={searchDate}
          onChange={(e) => setSearchDate(e.target.value)}
          style={{ minWidth: "260px", padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(148,163,184,0.7)", outline: "none", background: "rgba(15,23,42,0.9)", color: "#e5e7eb", boxShadow: "0 6px 18px rgba(15,23,42,0.9)" }}
        />

        <input
          type="text"
          placeholder="חיפוש לפי שם / מייל / טלפון / עיר..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ minWidth: "260px", padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(148,163,184,0.7)", outline: "none", background: "rgba(15,23,42,0.9)", color: "#e5e7eb", boxShadow: "0 6px 18px rgba(15,23,42,0.9)" }}
        />

        <select
          value={availabilityFilter}
          onChange={(e) => setAvailabilityFilter(e.target.value)}
          style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(148,163,184,0.7)", background: "rgba(15,23,42,0.9)", color: "#e5e7eb", boxShadow: "0 6px 18px rgba(15,23,42,0.9)", cursor: "pointer" }}
        >
          <option value="">כל הדירות</option>
          <option value="free">פנויות</option>
          <option value="taken">תפוסות</option>
        </select>

     


        <select
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(148,163,184,0.7)", background: "rgba(15,23,42,0.9)", color: "#e5e7eb", boxShadow: "0 6px 18px rgba(15,23,42,0.9)", cursor: "pointer" }}
        >
          <option value="">כל היחידות</option>
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Houses Grid */}
      <div style={{ margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", maxWidth: "900px", gap: "18px", position: "relative", zIndex: 1 }}>
        {filteredArr.map((r, index) => {
          console.log("EACH HOUSE:", r);
          return (
            <div key={r.housId} className="flip-card-wrapper">
              <div className="flip-card-inner">
                {/* צד קדמי */}
                <div className="flip-card-front">
                  <div className="cardFlipIn" style={{ animationDelay: `${index * 0.08}s` }}>
                    <div
                      style={{
                        position: "relative",
                        background: "#020617",
                        borderRadius: "16px",
                        border: "2px solid transparent",
                        backgroundImage: "linear-gradient(#020617,#020617), conic-gradient(from 180deg, #22c55e, #eab308, #ec4899, #6366f1, #22c55e)",
                        backgroundOrigin: "border-box",
                        backgroundClip: "padding-box, border-box",
                        boxShadow: "0 16px 40px rgba(0,0,0,0.9)",
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        padding: "10px 12px",
                        width: "100%",
                        height: "100%" // חשוב לכרטיס אחיד
                      }}
                    >
                      <span
                        style={{
                          fontSize: "20px",
                          textTransform: "uppercase",
                          letterSpacing: "0.15em",
                          color: "#38bdf8"
                        }}
                      >
                        :your NextNest
                      </span>

                      <div style={{ fontSize: "18px", lineHeight: 1.4, marginTop: "10px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          {loggedInUser?.role === "admin" && (
                            <>
                              <span style={{ color: "#9ca3af" }}>קוד יחידה:</span>
                              <span style={{ color: "#facc15", fontWeight: 600 }}>{r.housId}</span>
                            </>
                          )}
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "#9ca3af" }}>עיר:</span>
                          <span style={{ color: "#6ee7b7", fontWeight: 500 }}>{r.housCity}</span>
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "#9ca3af" }}>רחוב:</span>
                          <span style={{ color: "#ec4899", fontWeight: 600 }}>{r.housStreet}</span>
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "#9ca3af" }}>שטח רבוע:</span>
                          <span style={{ color: "#a5b4fc", fontWeight: 600 }}>{r.housSize}</span>
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "#9ca3af" }}>תאור קצר:</span>
                          <span style={{ color: "#38bdf8", fontWeight: 600 }}>{r.housDesc}</span>
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "#9ca3af" }}>זמן סטטוס:</span>
                          <DaysAvailableBadge house={r} />
                        </div>

 <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "#9ca3af" }}> נוספה ב - :</span>
                          <span style={{ color: "#38bdf8", fontWeight: 600 }}>
                           {formatDate(r.DateInserted)}
                          </span>
                        </div>


                      </div>
                    </div>
                  </div>
                </div>

                {/* צד אחורי */}


                <div className="flip-card-back" style={{ flexDirection: "column", display: "flex", justifyContent: "center", alignItems: "center", padding: "12px", gap: "12px" }}>
                  <Link
                    onClick={() => openPopup(r)}
                    style={{ marginTop: "8px", display: "inline-block", color: "#38bdf8" }}
                  >
                    לפרטים נוספים
                  </Link>
                  {console.log(r.housUrl)}

                 <img 
  src={`http://localhost:5028/${r.housUrl}`} // נתיב מלא לשרת ASP.NET Core
  alt="House"
  style={{ width: "100%", height: "100%", objectFit: "cover", cursor: "pointer" }}
  onDoubleClick={() => setZoomedImage(zoomedImage === r.housId ? null : r.housId)}
/>

                </div>
              </div>
            </div>
          );
        })}
       


<h1>לחווית צפיה נוחה יותר שדרגו חבילה</h1>


        {!start && <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "24px", color: "#9ca3af", fontWeight: 500 }}>...טוען נתונים</div>}
        {filteredArr.length === 0 && start && <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "24px", color: "#9ca3af", fontWeight: 500 }}>לא נמצאו דירות לפי הסינון הנוכחי.</div>}
      </div>

      {isOpen && selectedHouse && (
        <>
        
          <div onClick={closePopup} style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", zIndex: 9999 }} />
          <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", background: "#020617", padding: "20px", borderRadius: "12px", zIndex: 10000, color: "#fff", minWidth: "300px" }}>
            <button onClick={closePopup}>סגור</button>
         <p onClick={() => favorite(selectedHouse)}
         style={{color:"yellow",fontSize:"15px"}}>מעונין? לחץ כאן!</p>
          
          {loggedInUser?.role == "admin" && 
            <div>קוד: {selectedHouse.housId}</div>
            }
            <div>עיר: {selectedHouse.housCity}</div>

            
            <div style={{display:"flex",flexDirection:"row"}}> 
             {/* {ablePrev && ( */}
              <button style={{height:"25px",marginLeft:"50px",backgroundColor:"#020617",border:"none",fontSize:"30px"}}
              onClick={() => prev(selectedHouse)}
              >⏩</button>
              <p style={{marginRight:"30px"}}>רחוב:{selectedHouse.housStreet}</p>
             {/* {ableNext && ( */}
              <button style={{height:"25px",marginRight:"60px",backgroundColor:"#020617",border:"none",fontSize:"30px"}}
              onClick={() => next(selectedHouse)}
              
              >◀️</button>

            </div>
            <div>גודל: {selectedHouse.housSize}</div>
            <div>תיאור: {selectedHouse.housDesc}</div>
            <div> סטטוס זמן :<DaysAvailableBadge house={selectedHouse} /></div>
          </div>
        </>
      )}


{isOpenRemove && selectedHouseToRemove &&(
        <>
        
          <div onClick={closePopupRemove} style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", zIndex: 9999 }} />
          <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", background: "#020617", padding: "20px", borderRadius: "12px", zIndex: 10000, color: "#fff", minWidth: "300px" }}>
            {/* <button onClick={closePopup}>סגור</button> */}
         
          <div>



            <p>האם אתה בטוח שברצונך להסיר את היחידה שלך מהמאגר?</p>

         <button onClick={() => closePopupRemove()}>❌</button>
         <button onClick={() => removeHouse(selectedHouseToRemove.housId)}>✅</button>

          </div>

            
            
          </div>
        </>
      )}
{showSaveSearch && (
  <>
    <div
      onClick={() => setShowSaveSearch(false)}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        zIndex: 9999
      }}
    />

    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        background: "#020617",
        padding: "20px",
        borderRadius: "12px",
        zIndex: 10000,
        color: "#fff",
        minWidth: "320px"
      }}
    >
      <h3>שמירת חיפוש</h3>

      <input
        name="maxPrice"
        placeholder="עד מחיר"
        value={saveSearchForm.maxPrice}
        onChange={handleSaveSearchChange}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        name="maxSize"
        placeholder="גודל מקסימלי"
        value={saveSearchForm.maxSize}
        onChange={handleSaveSearchChange}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        name="minSize"
        placeholder="גודל מינימלי"
        value={saveSearchForm.minSize}
        onChange={handleSaveSearchChange}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => setShowSaveSearch(false)}>
          ביטול
        </button>

        <button
          onClick={saveSearch}
          style={{
            background: "green",
            color: "white",
            padding: "6px 12px"
          }}
        >
          שמור
        </button>
      </div>
    </div>
  </>
)}

    </div></>
  );
};

export default HousHome;