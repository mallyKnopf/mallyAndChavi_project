import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { Link } from "react-router-dom";
import { updateUserPackage } from "./userSlice";

const MyProfile = () => {
  const dispatch = useDispatch();
  const loggedInUser = useSelector((state) => state.users.loggedInUser);
  const userPackage = useSelector((state) => state.users.userPackage);

const [interestedRenters, setInterestedRenters] = useState([]);
const [allRenters, setAllRenters] = useState([]);
const [selectedHouseId, setSelectedHouseId] = useState(null);

const [showEditModal, setShowEditModal] = useState(false);
const [houseToEdit, setHouseToEdit] = useState(null);

const [editForm, setEditForm] = useState({
  housCity: "",
  housStreet: "",
  housSize: "",
  housPrice: "",
  housDesc: "",
  housIsTaken: "",
  housNeighbourhood: "",
  airDirection: "",
  housFloor: "",
  changeStatus: "",
  rentorId:  "",
  image:  ""
});

  const [isRentor, setIsRentor] = useState(false);
  const [myHouses, setMyHouses] = useState([]);
  const [showHouses, setShowHouses] = useState(false);

  const [packageId, setPackageId] = useState(0);
  const [daysLeft, setDaysLeft] = useState(7);
useEffect(() => {
  if (!loggedInUser?.renterId) return;

  const fetchData = async () => {
    try {
      // חבילה
      if (userPackage) {
        setPackageId(userPackage.packageId);
        setDaysLeft(userPackage.daysLeft);
      }
  const res = await axios.get(
        "https://localhost:7150/api/Rentor/GetAll"
      );
  var rentorId=res.data.find(r => r.rentorName === loggedInUser.renterFamily&& r.rentorEmail === loggedInUser.renterEmail)?.rentorId;
  if(rentorId){
      // דירות
      const housesRes = await axios.get(
        "https://localhost:7150/api/HousingUnits/GetAllHousing"
      );

      const allHouses = housesRes.data;

      const myHousesFiltered = allHouses.filter(
        (h) => Number(h.rentorId) === Number(rentorId)
      );

      setMyHouses(myHousesFiltered);
      setIsRentor(myHousesFiltered.length > 0);
}
      // שוכרים (פעם אחת בלבד)
      const rentersRes = await axios.get(
        "https://localhost:7150/api/Renter/GetAll"
      );

      setAllRenters(rentersRes.data);

    } catch (err) {
      console.error("Error loading profile data:", err);
    }
  };

  fetchData();
}, [loggedInUser?.renterId, userPackage]);

const [houseToDelete, setHouseToDelete] = useState(null);
const [showDeleteModal, setShowDeleteModal] = useState(false);


const showInterest = async (house) => {
  try {
    const response = await fetch(
      "https://localhost:7150/api/HousInterest/GetAllInter"
    );
console.log("Response from GetAllInter:", response);

    const data = await response.json();

    const filtered = data.filter(
      (item) => item.housId === house.housId
    );

    setSelectedHouseId(house.housId);
    setInterestedRenters(filtered);
  } catch (error) {
    console.error(error);
  }
};

const enrichedRenters = interestedRenters.map((i) => {
  const renter = allRenters.find(
    (r) => r.renterId === i.renterId
  );

  return {
    ...i,
    renter,
  };
});



const openDeleteModal = (house) => {
  setHouseToDelete(house);
  setShowDeleteModal(true);
};






const openEditModal = (house) => {
  setHouseToEdit(house);

  setEditForm({
    housCity: house.housCity || "",
    housStreet: house.housStreet || "",
    housSize: house.housSize || "",
    housPrice: house.housPrice || "",
    housDesc: house.housDesc || "",
    housIsTaken: house.housIsTaken ?true:false ,
    housNeighbourhood: house.housNeighbourhood || "",
    airDirection: house.airDirection || "",
    housFloor: house.housFloor || "",
    changeStatus: house.changeStatus || "",
    rentorId: house.rentorId || "",
    image: house.image || ""
  });

  setShowEditModal(true);
};


const handleEditChange = (e) => {
  const { name, value } = e.target;

  setEditForm((prev) => ({
    ...prev,
    [name]:
      name === "housIsTaken"
        ? value === "true" || value === true
        : value,
  }));
};





const deleteHouse = () => {

  axios.delete(
    `https://localhost:7150/api/HousingUnits/removeHouse/${houseToDelete.housId}`
  )
  .then(() => {

    setMyHouses(
      myHouses.filter(
        h => h.housId !== houseToDelete.housId
      )
    );

    setShowDeleteModal(false);

  })
  .catch(err => {
    console.error(err);
    alert("שגיאה במחיקה");
  });
};






const updateHouse = async () => {
  if (!houseToEdit?.housId) return;

  try {
    const payload = {
      housId: houseToEdit.housId,
      ...editForm,
    };

    await axios.put(
      "https://localhost:7150/api/HousingUnits/UpdateHouse",
      payload
    );

    // 🔥 חשוב: לא לסמוך על תשובת השרת
    setMyHouses((prev) =>
      prev.map((h) =>
        h.housId === houseToEdit.housId
          ? { ...h, ...editForm }   // עדכון מקומי מיידי
          : h
      )
    );

    setShowEditModal(false);
    setHouseToEdit(null);
  } catch (err) {
    console.error(err);
    // alert("שגיאה בעדכון יחידה");
        setShowEditModal(false);

  }
};








    return (
    <div style={styles.container}>
      <div style={styles.centeredCard}>
        <h1 style={styles.title}>פרופיל אישי</h1>

        <div style={styles.packageCard}>
          <h2 style={styles.glowText}>סוג החבילה: {packageId}</h2>
          <p style={styles.glowText}>נשאר למנוי: {daysLeft} ימים</p>

          <Link to="/membership" style={styles.glowLink}>
            לרכישת וחידוש החבילה
          </Link>

          {isRentor && (
            <div style={{ marginTop: "20px" }}>
              <h2 style={styles.glowText}>👤 משכיר</h2>

              <button
                style={styles.viewHousesButton}
                onClick={() => setShowHouses(!showHouses)}
              >
                {showHouses ? "הסתר יחידות" : "צפה ביחידות שלך"}
              </button>

              {showHouses && (
                <div style={{ marginTop: "20px" }}>
                  {myHouses.length > 0 ? (
                    myHouses.map((h) => (
                      <div key={h.housId} style={styles.houseCard}>

                        <button
                          onClick={() => openDeleteModal(h)}
                          style={{
                            marginTop: "10px",
                            padding: "8px 14px",
                            borderRadius: "8px",
                            border: "none",
                            background: "#dc2626",
                            color: "white",
                            cursor: "pointer"
                          }}
                        >
                          מחק יחידה
                        </button>

<button
  onClick={() => openEditModal(h)}
  style={{
    marginTop: "10px",
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    background: "#3b82f6",
    color: "white",
    cursor: "pointer",
    marginRight: "8px",
  }}
>
  עדכן יחידה
</button>


                        <button onClick={() => showInterest(h)}>
                          להצגת המתענינים
                        </button>
                        <p style={styles.glowText}>קוד יחידה: {h.housId}</p>
                        <p style={styles.glowText}>עיר: {h.housCity}</p>
                        <p style={styles.glowText}>רחוב: {h.housStreet}</p>
                        <p style={styles.glowText}>גודל: {h.housSize}</p>
                        <p style={styles.glowText}>מחיר: {h.housPrice}</p>
                        <p style={styles.glowText}>תיאור: {h.housDesc}</p>
                        <p style={styles.glowText}>סטטוס: {h.housIsTaken?'תפוס':'פנוי'}</p>
                        <p style={styles.glowText}>שכונה: {h.housNeighbourhood}</p>
                        <p style={styles.glowText}>כיווני אוויר : {h.airDirection}</p>
                        <p style={styles.glowText}>קומה: {h.housFloor}</p>
                        
                      </div>
                    ))
                  ) : (
                    <p style={styles.glowText}>אין יחידות כרגע</p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {showDeleteModal && (
        <>
          <div
            onClick={() => setShowDeleteModal(false)}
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
              minWidth: "300px",
              textAlign: "center"
            }}
          >
            <p>האם למחוק את היחידה?</p>

            <button
              onClick={() => setShowDeleteModal(false)}
              style={{ marginLeft: "10px" }}
            >
              ביטול
            </button>

            <button
              onClick={deleteHouse}
              style={{
                background: "red",
                color: "white"
              }}
            >
              מחק
            </button>
          </div>
</>
)}

{selectedHouseId && (
  <div style={{ marginTop: "30px" }}>
    <h3 style={{ color: "#38bdf8" }}>
      מתעניינים בדירה {selectedHouseId}
    </h3>

    {enrichedRenters.length === 0 ? (
      <p>אין מתעניינים</p>
    ) : (
      enrichedRenters.map((item, index) => (
        <div key={index} style={styles.houseCard}>
          {item.renter ? (
            <div style={{ fontSize: "18px" }}>
              <div>קוד: {item.renter.renterId}</div>
              <div>שם: {item.renter.renterFamily}</div>
              <div>טלפון: {item.renter.renterPhone}</div>
              <div>עיר: {item.renter.renterCity}</div>
              <div>חבילה: {item.renter.packageId}</div>
            </div>
          ) : (
            <div>שוכר לא נמצא</div>
          )}
        </div>
      ))
    )}
  </div>
)}



        




     
      {showEditModal && (
  <>
    <div
      onClick={() => setShowEditModal(false)}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        zIndex: 9999,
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
        minWidth: "360px",
        maxHeight: "80vh",
        overflowY: "auto",
      }}
    >
      <h3>עדכון יחידה</h3>

      {Object.keys(editForm).map((key) => {
  if (key === "housIsTaken") {
    return (
      <select
        name={key}
        value={editForm[key] ? "true" : "false"}
        onChange={(e) =>
          setEditForm((prev) => ({
            ...prev,
            housIsTaken: e.target.value === "true",
          }))
        }
      >
        <option value="false">פנוי</option>
        <option value="true">תפוס</option>
      </select>
    );
  }

  return (
    <input
      key={key}
      name={key}
      value={editForm[key]}
      onChange={handleEditChange}
    />
  );
})}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => setShowEditModal(false)}>
          ביטול
        </button>

        <button
          onClick={updateHouse}
          style={{
            background: "green",
            color: "white",
            padding: "6px 12px",
          }}
        >
          שמור
        </button>
      </div>
    </div>
  </>
)}
    </div>
  );
}
const styles = {
  container: {
    backgroundColor: "#000",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start", // ממקם קרוב לחלק העליון
    direction: "rtl",
    fontFamily: "'Alef', 'Assistant', sans-serif",
    color: "#fff",
    padding: "20px",
  },
  centeredCard: {
    width: "400px", // צר יותר
    marginTop: "50px", // מעט מרחק מהחלק העליון
  },
  title: {
    fontSize: "42px",
    color: "#38bdf8",
    textShadow: "0 0 5px #38bdf8, 0 0 10px #ec4899",
    marginBottom: "20px",
    textAlign: "center",
  },
  packageCard: {
    backgroundColor: "#111",
    border: "3px solid",
    borderImage: "linear-gradient(45deg, #22c55e, #eab308, #ec4899, #6366f1) 1",
    borderRadius: "16px",
    padding: "30px",
    textAlign: "center",
    animation: "borderGlow 3s linear infinite",
  },
  houseCard: {
    borderTop: "1px solid #38bdf8",
    padding: "12px 0",
    marginTop: "8px",
  },
  glowText: {
    color: "#fff",
    textShadow:
      "0 0 5px #22c55e, 0 0 10px #22c55e, 0 0 20px #ec4899, 0 0 30px #6366f1",
    fontWeight: "bold",
    margin: "6px 0",
    fontSize: "18px",
  },
  glowLink: {
    display: "inline-block",
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "bold",
    textShadow: "0 0 5px #38bdf8, 0 0 10px #ec4899",
    marginTop: "10px",
    fontSize: "18px",
    transition: "all 0.3s ease-in-out",
  },
  viewHousesButton: {
    padding: "12px 25px",
    borderRadius: "12px",
    border: "2px solid #38bdf8",
    backgroundColor: "transparent",
    color: "#38bdf8",
    fontWeight: "bold",
    cursor: "pointer",
    textShadow: "0 0 5px #38bdf8, 0 0 10px #ec4899",
    transition: "all 0.3s ease-in-out",
    marginTop: "15px",
    fontSize: "16px",
  },
};



export default MyProfile;

