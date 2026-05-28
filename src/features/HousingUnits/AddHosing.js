import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./Housing.css";

const AddHousing = () => {
  const navigate = useNavigate();
  const loggedInUser = useSelector(state => state.users.loggedInUser);

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [rentorId, setRentorId] = useState(-1);
  const [h, setH] = useState({
    housCity: "",
    housNeighbourhood: "",
    housStreet: "",
    housFloor: 0,
    housSize: 0,
    housPrice: 0,
    airDirection: 0,
    housDesc: ""
  });
useEffect(()=>{
    axios.post(
        "https://localhost:7150/api/Rentor/addRentor",
{
  rentorName: loggedInUser.renterFamily,
  rentorEmail: loggedInUser.renterEmail

}
         
      ).then(res => {
        setRentorId(res.data);
      }).catch(err => {
        console.error("Error adding rentor:", err);
      });

},[])
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const add = async () => {
    if (!loggedInUser) {
      alert("לא נמצא משתמש מחובר");
      return;
    }

    try {
      const formData = new FormData();

      if (imageFile) {
        formData.append("Image", imageFile);
      }

      formData.append("housCity", h.housCity);
      formData.append("housNeighbourhood", h.housNeighbourhood);
      formData.append("housStreet", h.housStreet);
      formData.append("housFloor", h.housFloor.toString());
      formData.append("housSize", h.housSize.toString());
      formData.append("housPrice", h.housPrice.toString());
      formData.append("airDirection", h.airDirection.toString());
      formData.append("housDesc", h.housDesc);

      // 🔴 תיקון קריטי — כאן הבעיה שלך נפתרה
      //לחפש את הלגאין יוזר בטבלת רנטורס לפי מייל ושם ואז לקחת את הרנטור id 

      formData.append("RentorId", rentorId);

      await axios.post(
        "https://localhost:7150/api/HousingUnits/AddNewHousingUnit",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      alert("הדירה נוספה בהצלחה!");
      navigate("/allHousing");

    } catch (err) {
      console.error(err);
      alert("שגיאה בהוספת הדירה");
    }
  };

  return (
    <div className="page">
      <div className="content glowing-form">
        <h2 className="form-title">הוסף דירה חדשה</h2>

        <input className="input" placeholder="עיר"
          onChange={(e) => setH({ ...h, housCity: e.target.value })} />

        <input className="input" placeholder="שכונה"
          onChange={(e) => setH({ ...h, housNeighbourhood: e.target.value })} />

        <input className="input" placeholder="רחוב"
          onChange={(e) => setH({ ...h, housStreet: e.target.value })} />

        <input className="input" type="number" placeholder="קומה"
          onChange={(e) => setH({ ...h, housFloor: +e.target.value })} />

        <input className="input" type="number" placeholder='גודל במ"ר'
          onChange={(e) => setH({ ...h, housSize: +e.target.value })} />

        <input className="input" type="number" placeholder="מחיר"
          onChange={(e) => setH({ ...h, housPrice: +e.target.value })} />

        <input className="input" type="number" placeholder="כיווני אוויר"
          onChange={(e) => setH({ ...h, airDirection: +e.target.value })} />

        <input className="input" placeholder="תיאור"
          onChange={(e) => setH({ ...h, housDesc: e.target.value })} />

        <div className="image-upload">
          <label>תמונה של הדירה:</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {preview && <img src={preview} alt="Preview" className="preview-image" />}
        </div>

        <button className="btn" onClick={add}>
          הוסף דירה
        </button>
      </div>
    </div>
  );
};

export default AddHousing;