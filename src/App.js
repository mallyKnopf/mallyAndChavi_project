
// src/components/ConfettiCanvas.jsx
// ```
// import React, { useRef, useEffect } from 'react';


import { useDispatch } from "react-redux";
import { onUserLoggedOut } from "./features/Users/userSlice";
import  ChatBot from "./ChatBot";
import React, { useState, useEffect, useRef } from "react";

import "./App.css"; 
import axios from "axios"; 

import RenterHome from "./features/renters/RenterHome"; 
import Rentors from "./features/rentors/Rentors";
import AllHousing from "./features/HousingUnits/AllHosing"; 
import { Routes, Route, Link } from "react-router-dom"; 
import { useLocation } from "react-router-dom";
import AddHosing from "./features/HousingUnits/AddHosing"
import Login from "./features/Users/Login";
import Register from "./features/Users/Register";
import { useSelector } from "react-redux";
import MembershipPackages from "./features/Users/Packegs";
import MapSelector from "./features/HousingUnits/MapSelector";
import { MdSystemSecurityUpdate } from "react-icons/md";
import MyProfile from "./features/Users/MyProfile";
import IntroShowcase from "./app/IntroShowcase";
import { useNavigate } from "react-router-dom";
import StatsDashboard from "./app/StatsDashboard";
// import { loggedInUser } from "./features/Users/userSlice";
function App() { const [arr, setarr] = useState(); 
const navigate = useNavigate();
const dispatch = useDispatch();
const [hasAccess, setHasAccess] = useState(true);
const user = useSelector(state=>state.users.loggedInUser);
  const [add, setadd] = useState(false); 
  const addRen = () => { setadd(true); }; 

const colors = ['#ff3b3b', '#ff9a3b', '#ffd23b', '#8dff3b', '#3bffea', '#3b7bff', '#a93bff'];
function rand(min, max){ return Math.random() * (max - min) + min; }
const [showIntro, setShowIntro] = useState(true);
const [showLogo, setShowLogo] = useState(false);
  const introAudio = React.useRef(null);
const [fadeOut, setFadeOut] = useState(false);
 useEffect(() => {

if (introAudio.current) {
  introAudio.current.muted = false;
  introAudio.current.volume = 0.35;
}




    // מאזין לאינטראקציה ראשונית של המשתמש
    const handleUserInteraction = () => {
      if (introAudio.current) {
        introAudio.current.volume = 0.35; // עוצמה
        introAudio.current.play().catch(err => console.log("Audio play failed:", err));
      }

      // להסיר את המאזין אחרי הפעלה ראשונה
      window.removeEventListener("click", handleUserInteraction);
      window.removeEventListener("touchstart", handleUserInteraction);
    };

    window.addEventListener("click", handleUserInteraction);
    window.addEventListener("touchstart", handleUserInteraction);

    // אנימציות של ה־Intro
    const logoTimer = setTimeout(() => setShowLogo(true), 3500);
    const endTimer = setTimeout(() => {
      if (introAudio.current) {
        introAudio.current.pause();
        introAudio.current.currentTime = 0;
      }
      setFadeOut(true); // מתחיל אנימציה
setTimeout(() => setShowIntro(false), 1000); // אחרי שנייה מסתיר לחלוטין
    }, 12000);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(endTimer);
      window.removeEventListener("click", handleUserInteraction);
      window.removeEventListener("touchstart", handleUserInteraction);
    };
  }, []);
useEffect(() => {

  const checkAccess = async () => {

    if (!user?.renterId)
      return;

    try {

      const res = await axios.get(
        `https://localhost:7289/api/Renter/check-access/${user.renterId}`
      );

     if (res.data === false) {

  setHasAccess(false);

  navigate("/membership");
}
else {

  setHasAccess(true);
}

    } catch (err) {

      console.log(err);
    }
  };

  checkAccess();

}, [user]);



  return ( 
  
    <>
  
  
  
  
  {showIntro && (



  <div
  style={{
    position: "fixed",
    inset: 0,
    background:
      "radial-gradient(circle at center, #020617 0%, #000000 60%, #000000 100%)",
    overflow: "hidden",
    zIndex: 999999,

opacity: fadeOut ? 0 : 1,          // <--- הוספה כאן
      transition: "opacity 1s ease-in-out", // <--- הוספה כאן

  }}
>

<audio ref={introAudio} src="/sounds/intro.mp3" autoPlay muted />




    <div className="starsLayer"></div>
    <div className="starsLayer2"></div>
    <div className="starsLayer3"></div>

    <div
      style={{
        position: "absolute",
        width: "700px",
        height: "700px",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(0,255,247,0.12), rgba(255,0,230,0.08), transparent 70%)",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        filter: "blur(50px)",
        animation: "pulseGalaxy 5s ease-in-out infinite",
      }}
    />

    {showLogo && (
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        <h1 className="cinematicLogo">
          {"NextNest".split("").map((char, index) => (
            <span
              key={index}
              style={{
                animationDelay: `${index * 0.18}s`,
              }}
            >
              {char}
            </span>
          ))}
        </h1>

        <div className="introSubTitle">
          הדור הבא של המגורים
        </div>
      </div>
    )}

    <style>{`

.starsLayer,
.starsLayer2,
.starsLayer3{
  position:absolute;
  inset:0;
  overflow:hidden;
  perspective:1000px;
}

/* שכבה 1 */

.starsLayer::before{
  content:"";
  position:absolute;
  inset:-200%;
  background-image:
    radial-gradient(#00fff7 1.2px, transparent 1.2px),
    radial-gradient(#ff00e6 1px, transparent 1px),
    radial-gradient(#ffe600 1px, transparent 1px),
    radial-gradient(#ffffff 1px, transparent 1px);

  background-size:
    160px 160px,
    240px 240px,
    320px 320px,
    200px 200px;

  animation:
    hyperspace 7s linear infinite;

  opacity:0.9;
}

/* שכבה 2 */

.starsLayer2::before{
  content:"";
  position:absolute;
  inset:-200%;

  background-image:
    radial-gradient(#00fff7 1px, transparent 1px),
    radial-gradient(#ffffff 1px, transparent 1px);

  background-size:
    100px 100px,
    180px 180px;

  animation:
    hyperspaceFast 4.5s linear infinite;

  opacity:0.5;
}

/* שכבה 3 */

.starsLayer3::before{
  content:"";
  position:absolute;
  inset:-200%;

  background-image:
    radial-gradient(#ff00e6 1.5px, transparent 1.5px);

  background-size:240px 240px;

  animation:
    hyperspaceUltra 2.8s linear infinite;

  opacity:0.22;
}


/* תנועה לתוך המסך */

@keyframes hyperspace{
  0%{
    transform:
      translateZ(-1800px)
      scale(0.2);
    opacity:0;
  }

  100%{
    transform:
      translateZ(1200px)
      scale(4.5);
    opacity:1;
  }
}

@keyframes hyperspaceFast{
  0%{
    transform:
      translateZ(-2200px)
      scale(0.15);
    opacity:0;
  }

  100%{
    transform:
      translateZ(1600px)
      scale(6);
    opacity:1;
  }
}

@keyframes hyperspaceUltra{
  0%{
    transform:
      translateZ(-2600px)
      scale(0.1);
    opacity:0;
  }

  100%{
    transform:
      translateZ(2000px)
      scale(8);
    opacity:1;
  }
}


/* זוהר מרכזי */

@keyframes pulseGalaxy{
  0%{
    transform:translate(-50%, -50%) scale(1);
    opacity:0.45;
  }

  50%{
    transform:translate(-50%, -50%) scale(1.35);
    opacity:1;
  }

  100%{
    transform:translate(-50%, -50%) scale(1);
    opacity:0.45;
  }
}


/* NEXTNEST */

.cinematicLogo{
  display:flex;
  gap:6px;
  justify-content:center;
  align-items:center;
  font-size:190px;
  font-weight:900;
  font-family:'Montserrat','Segoe UI',sans-serif;
  letter-spacing:4px;
  margin:0;

  direction:ltr;
}

/* כל אות */

.cinematicLogo span{
  opacity:0;

  transform:
    translateY(180px)
    rotateX(90deg)
    scale(0.3);

  display:inline-block;

  background:
    linear-gradient(
      90deg,
      #00fff7,
      #ff00e6,
      #ffe600,
      #00fff7
    );

  background-size:400% 400%;

  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;

  text-shadow:
    0 0 12px rgba(0,255,247,0.8),
    0 0 30px rgba(255,0,230,0.8),
    0 0 70px rgba(0,255,247,0.6);

  animation:
    writeLetter 1.2s forwards,
    gradientFlow 5s linear infinite;
}


/* כתיבת האותיות */

@keyframes writeLetter{

  0%{
    opacity:0;

    transform:
      translateY(180px)
      rotateX(90deg)
      scale(0.25);

    filter:blur(20px);
  }

  55%{
    opacity:1;

    transform:
      translateY(-18px)
      rotateX(0deg)
      scale(1.15);

    filter:blur(0px);
  }

  100%{
    opacity:1;

    transform:
      translateY(0px)
      rotateX(0deg)
      scale(1);

    filter:blur(0px);
  }
}


/* טקסט תחתון */

.introSubTitle{
  margin-top:30px;
  font-size:46px;
  font-weight:700;
  letter-spacing:2px;

  background:
    linear-gradient(
      90deg,
      #ffffff,
      #00fff7,
      #ff00e6,
      #ffffff
    );

  background-size:300% 300%;

  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;

  animation:
    gradientFlow 5s linear infinite,
    subtitleFade 3s ease forwards;

  opacity:0;
  animation-delay:2.8s;
}


/* גרדיאנט */

@keyframes gradientFlow{
  0%{
    background-position:0% 50%;
  }

  50%{
    background-position:100% 50%;
  }

  100%{
    background-position:0% 50%;
  }
}


/* subtitle */

@keyframes subtitleFade{
  from{
    opacity:0;
    transform:translateY(50px);
  }

  to{
    opacity:1;
    transform:translateY(0px);
  }
}


/* fade למסך כולו */

@keyframes introFadeOut{
  0%{
    opacity:1;
    filter:blur(0px);
  }

  100%{
    opacity:0;
    filter:blur(10px);
    visibility:hidden;
  }
}

`}</style>
  </div>
)}
  
  
  
  
  <div style={{ 
    minHeight: "100vh", 
    background: "radial-gradient(circle at top, #020617 0%, #000000 55%, #020617 100%)", 
    color: "#f9fafb", fontFamily: "Alef, Assistant, sans-serif", 
    direction: "rtl", 
    padding: "16px 20px", position: "relative", 
    overflow: "hidden", }} > 
    {/* עיגול זוהר ברקע כמו ב-RenterHome */}
     <div style={{ position: "absolute", top: "-140px", 
      right: "-80px", width: "280px", height: "280px", 
      borderRadius: "50%", 
      background: "conic-gradient(from 90deg, rgba(56,189,248,0.4), rgba(236,72,153,0.4), rgba(129,140,248,0.5), rgba(56,189,248,0.4))", 
      filter: "blur(30px)", 
      opacity: 0.5,
       animation: "slowSpin 26s linear infinite", 
       pointerEvents: "none", zIndex: 0, }} /> 
       {/* טקסט נע למעלה – אחיד עם RenterHome */} 
       <div style={{ position: "relative", overflow: "hidden", 
       whiteSpace: "nowrap", borderBottom: "1px solid rgba(148,163,184,0.4)", 
       paddingBottom: "8px", marginBottom: "18px", zIndex: 1, }} > 
       <div style={{ display: "inline-block", 
       animation: "marquee 30s linear infinite", 
       fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", 
       fontSize: "30px", 
       color: "  #ec4899",
  
        }} > 
       מערכת חכמה לשכירת ומכירת יחידות דיור •  NextNest • 
        מערכת חכמה לשכירת ומכירת יחידות דיור   • NextNest  • 
        </div> 
        </div> 
       {/* ניווט עליון מעוצב */} 
       
       <nav style={{ position: "relative", 
       zIndex: 1, 
       display: "flex", 
       gap: "12px", 
       alignItems: "center", 
       marginBottom: "20px", 
       padding: "10px 14px", 
       borderRadius: "999px", 
       background: "rgba(15,23,42,0.9)", 
       boxShadow: "0 14px 35px rgba(0,0,0,0.8)", 
       border: "1px solid rgba(148,163,184,0.5)", 
       backdropFilter: "blur(10px)", }} > 
       <span style={{ fontSize: "14px", 
       fontWeight: 700, 
       letterSpacing: "0.08em", 
       textTransform: "uppercase", color: "#a5b4fc", 
       marginLeft: "8px", }} > Housing Manager </span> 


       {user?.role == "admin" && 
       <Link to="/renter" style={{ textDecoration: "none", 
       padding: "6px 14px", 
       borderRadius: "999px", 
       background: "linear-gradient(135deg, rgba(56,189,248,0.2), rgba(129,140,248,0.35))", 
       color: "#e5e7eb", 
       fontSize: "13px", 
       fontWeight: 600, 
       boxShadow: "0 8px 20px rgba(37,99,235,0.5)", 
       transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease", }} > שוכרים </Link> 
}    {hasAccess && (
       <Link to="/housing" style={{ textDecoration: "none", 
       padding: "6px 14px", 
       borderRadius: "999px", 
       background: "linear-gradient(135deg, rgba(34,197,94,0.25), rgba(234,179,8,0.35))", 
       color: "#e5e7eb", 
       fontSize: "13px", 
       fontWeight: 600, 
       boxShadow: "0 8px 20px rgba(22,163,74,0.5)", 
       
       transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease", }} > יחידות דיור </Link> )}
{user?.role == "admin" && 
<Link to="/rentor" style={{ textDecoration: "none", 
       padding: "6px 14px", 
       borderRadius: "999px", 
       background: "linear-gradient(135deg, rgba(34,197,94,0.25), rgba(234,179,8,0.35))", 
       color: "#e5e7eb", 
       fontSize: "13px", 
       fontWeight: 600, 
       boxShadow: "0 8px 20px rgba(22,163,74,0.5)", 
       
       transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease", }} > משכירים  </Link> 

}



{user == null && 
<Link to="/login" style={{ textDecoration: "none", 
       padding: "6px 14px", 
       borderRadius: "999px", 
       background: "linear-gradient(135deg, rgba(34,197,94,0.25), rgba(234,179,8,0.35))", 
       color: "#e5e7eb", 
       fontSize: "13px", 
       fontWeight: 600, 
       boxShadow: "0 8px 20px rgba(22,163,74,0.5)", 
       
       transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease", }} > להתחברות  </Link> 

}
{user == null &&
<Link to="/register" style={{ textDecoration: "none", 
       padding: "6px 14px", 
       borderRadius: "999px", 
       background: "linear-gradient(135deg, rgba(34,197,94,0.25), rgba(234,179,8,0.35))", 
       color: "#e5e7eb", 
       fontSize: "13px", 
       fontWeight: 600, 
       boxShadow: "0 8px 20px rgba(22,163,74,0.5)", 
       
       transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease", }} > להרשמה  </Link> 
}

<Link to="/membership" style={{ textDecoration: "none", 
       padding: "6px 14px", 
       borderRadius: "999px", 
       background: "linear-gradient(135deg, rgba(34,197,94,0.25), rgba(234,179,8,0.35))", 
       color: "#e5e7eb", 
       fontSize: "13px", 
       fontWeight: 600, 
       boxShadow: "0 8px 20px rgba(22,163,74,0.5)", 
       
       transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease", }} > לרכישת חבילה  </Link> 
{hasAccess && (
<Link to="/my-profile" style={{ textDecoration: "none", 
       padding: "6px 14px", 
       borderRadius: "999px", 
       background: "linear-gradient(135deg, rgba(34,197,94,0.25), rgba(234,179,8,0.35))", 
       color: "#e5e7eb", 
       fontSize: "13px", 
       fontWeight: 600, 
       boxShadow: "0 8px 20px rgba(22,163,74,0.5)", 
       transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease", }} > לפרופיל שלי </Link> )}
{user?.role == "admin" && 
<Link to="/stats" style={{ textDecoration: "none", 
       padding: "6px 14px", 
       borderRadius: "999px", 
       background: "linear-gradient(135deg, rgba(34,197,94,0.25), rgba(234,179,8,0.35))", 
       color: "#e5e7eb", 
       fontSize: "13px", 
       fontWeight: 600, 
       boxShadow: "0 8px 20px rgba(22,163,74,0.5)", 
       
       transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease", }} >לפילוח נתונים </Link> 
}

<Link to="/movie" style={{ textDecoration: "none", 
       padding: "6px 14px", 
       borderRadius: "999px", 
       background: "linear-gradient(135deg, rgba(34,197,94,0.25), rgba(234,179,8,0.35))", 
       color: "#e5e7eb", 
       fontSize: "13px", 
       fontWeight: 600, 
       boxShadow: "0 8px 20px rgba(22,163,74,0.5)", 
       transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease", }} >לסרטון הסברה</Link> 



{/* <button onClick={() => loggedInUser = null}>התנתקות</button> */}
{user &&
<button onClick={() => dispatch(onUserLoggedOut())}>
  התנתקות
</button> }

{/* <Link to="/maps" style={{ textDecoration: "none", 
       padding: "6px 14px", 
       borderRadius: "999px", 
       background: "linear-gradient(135deg, rgba(34,197,94,0.25), rgba(234,179,8,0.35))", 
       color: "#e5e7eb", 
       fontSize: "13px", 
       fontWeight: 600, 
       boxShadow: "0 8px 20px rgba(22,163,74,0.5)", 
       
       transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease", }} >  מפות  </Link>  */}

       </nav> 
{user && (
  <>
    <h1 className="welcomeText">
      שלום , {user?.username}!
    </h1>

    <style>{`
      .welcomeText{
        font-size:48px;
        font-weight:900;
        text-align:center;
        background:linear-gradient(270deg,#22c55e,#3b82f6,#eab308,#ec4899);
        background-size:600% 600%;
        -webkit-background-clip:text;
        -webkit-text-fill-color:transparent;
        animation:colorMove 6s ease infinite;
      }

      @keyframes colorMove{
        0%{background-position:0% 50%}
        50%{background-position:100% 50%}
        100%{background-position:0% 50%}
      }
    `}</style>
  </>
)}


       {/* אזור התוכן – הראוטים שלך */} 
       <div style={{ position: "relative", zIndex: 1, marginTop: "4px", }} > 
        <Routes> 
        <Route path="/renter" element={<RenterHome />} /> 
     

        <Route path="/rentor" element={<Rentors/>} />
        <Route path="/stats" element={<StatsDashboard />} />
        <Route path="/housing" element={<AllHousing />} />
        <Route path="/addHosing" element={<AddHosing/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/my-profile" element={<MyProfile />} />
        <Route path="/maps" element={<MapSelector />} />
        <Route path="/membership" element={<MembershipPackages />} />
         <Route path="/movie" element={<IntroShowcase />} />
         </Routes> 
        </div>
         
       <div>


<div
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 60,
    marginBottom: 60,
    zIndex: 2,
  }}
>
  <div
    style={{
      // background: "#000106",
      padding: "60px 40px 40px 40px",
      borderRadius: "24px",
      display: "inline-block",
      position: "relative",
      // boxShadow: "0 8px 32px #000a, 0 1.5px 8px #00fff733",
    }}
  >
    <svg
  width={1100}
  height={160}
  style={{
    position: "absolute",
    top: 100,
    left: "50%",
    transform: "translateX(-50%)",
    pointerEvents: "none",
  }}
  xmlns="http://www.w3.org/2000/svg"
>
  <defs>
    <linearGradient id="roofGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#00fff7" />
      <stop offset="100%" stopColor="#ff00e6" />
    </linearGradient>
    <filter
      id="glow"
      x="-50%"
      y="-50%"
      width="200%"
      height="200%"
    >
      <feGaussianBlur stdDeviation="7" result="coloredBlur" />
      <feMerge>
        <feMergeNode in="coloredBlur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
  <polyline
    points="220,150 550,20 880,150"
    style={{
      fill: "none",
      stroke: "url(#roofGradient)",
      strokeWidth: 32,
      filter: "url(#glow)",
    }}
  />
</svg>
    <span
      style={{
        fontFamily: "'Montserrat', 'Segoe UI', Arial, sans-serif",
        fontSize: 180,
        fontWeight: 700,
        background: "linear-gradient(90deg, #00fff7, #ff00e6, #ffe600, #00fff7, #ff00e6)",
        backgroundSize: "400% 400%",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        animation: "gradient 3s linear infinite",
        textShadow: "0 0 6px #00fff755, 0 0 8px #ff00e633",
        display: "block",
        textAlign: "center",
        marginTop: 170,
        letterSpacing: 2,
      }}
      className="nextnest-logo-text"
    >
      NextNest
    
    </span>
   <h1 id="fff"
  style={{
    color: "rgb(31, 247, 240)",
    fontSize: "50px",
    fontFamily: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    fontWeight: 700,
    textAlign: "center",
    marginTop: 0,
    letterSpacing: 2,
    position: "relative",
    overflow: "hidden",
    zIndex: 1,
    animation: "pulse 2s ease-in-out infinite",
  }}
>
  <span className="shimmer">
    הדור הבא של המגורים
  </span>
</h1>
    <style>
{`
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&display=swap');
@keyframes gradient {
  0% {background-position:0% 50%;}
  50% {background-position:100% 50%;}
  100% {background-position:0% 50%;}
}
@keyframes pulse {
  0% {transform: scale(1);}
  50% {transform: scale(1.08);}
  100% {transform: scale(1);}
}
@keyframes shimmer {
  0% {background-position: -200px 0;}
  100% {background-position: 200px 0;}
}
.pulse {
  animation: pulse 2s ease-in-out infinite;
}
.shimmer {
  background: linear-gradient(90deg, #fff 0%, #00fff7 40%, #ff00e6 60%, #fff 100%);
  background-size: 200px 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: shimmer 2.5s linear infinite;
}
.nextnest-logo-text {
  animation: gradient 3s linear infinite;
}
`}
</style>


<div style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 1000 }}>
        <ChatBot />
      </div>
    </div>

  {/* </div> */}

</div>

       </div>

         {/* אנימציות משותפות (כמו ב-RenterHome) */} 
         <style>{` @keyframes marquee { 0% { transform: translateX(100%); } 100% 
         { transform: translateX(-100%); } } @keyframes slowSpin 
          { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } `}</style> 
         </div>
</>
);
}
       export default App; 