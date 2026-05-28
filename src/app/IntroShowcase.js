import React, { useState, useEffect } from "react";

const IntroShowcase = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [textIndex, setTextIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const texts = [
    "ברוכים הבאים ל-NextNest",
    "הדור הבא של מגורים דיגיטליים",
    "גלו את יחידות החלומות במהירות ובקלות",
    "ניהול חכם, קל ומהיר",
    "צפו, בחרו והתחילו לחיות את החלום",
  ];

  const images = [
    "/Images/fe341a30-f93a-49ab-9073-0f94dde4cfdb.jpg",
    "/Images/1ba3114c-45e2-4038-bdbe-e4504218ab7f.jpg",
    "/Images/d41c05a1-c6a8-423f-9b4d-c79ee930d0f8.jpg",
    "/Images/ccb5726b5b21.jpg",
  ];

  useEffect(() => {
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % texts.length);
    }, 4000);

    const bgInterval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setBgIndex((prev) => (prev + 1) % images.length);
        setFade(true);
      }, 700);
    }, 5000);

    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 60000);

    return () => {
      clearInterval(textInterval);
      clearInterval(bgInterval);
      clearTimeout(timer);
    };
  }, []);

  if (!showIntro) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          width: "1000px",
          height: "600px",
          borderRadius: "24px",
          overflow: "hidden",
          position: "relative",
          boxShadow: "0 0 80px rgba(0,255,247,0.35)",
          border: "2px solid #00fff7",
        }}
      >
        {/* רקע תמונה מתחלפת */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${images[bgIndex]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.75) contrast(1.1)",
            opacity: fade ? 1 : 0,
            transition: "opacity 0.8s ease-in-out",
            transform: "scale(1.08)",
          }}
        />

        {/* שכבת כהות */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at center, rgba(0,0,0,0.2), rgba(0,0,0,0.85))",
          }}
        />

        {/* טקסט מרכזי */}
        <h1
          style={{
            position: "absolute",
            top: "42%",
            width: "100%",
            textAlign: "center",
            fontSize: "48px",
            fontWeight: "800",
            color: "transparent",
            background:
              "linear-gradient(90deg, #00fff7, #ff00e6, #ffe600)",
            WebkitBackgroundClip: "text",
            textShadow: "0 0 25px rgba(0,255,247,0.3)",
          }}
        >
          {texts[textIndex]}
        </h1>

        {/* טאג תחתון */}
        <div
          style={{
            position: "absolute",
            bottom: "25px",
            width: "100%",
            textAlign: "center",
            color: "#00fff7",
            fontSize: "15px",
            opacity: 0.8,
            letterSpacing: "2px",
          }}
        >
          NextNest • Smart Living Experience
        </div>
      </div>
    </div>
  );
};

export default IntroShowcase;