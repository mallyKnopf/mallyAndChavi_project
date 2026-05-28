import React, { useEffect, useMemo, useState } from "react";

import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#ec4899", "#a855f7"];

export default function StatsDashboard() {
  const [renters, setRenters] = useState([]);
  const [rentors, setRentors] = useState([]);
  const [houses, setHouses] = useState([]);
  const [cityData, setCityData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [r1, r2, h1] = await Promise.all([
          axios.get("https://localhost:7150/api/Renter/GetAll"),
          axios.get("https://localhost:7150/api/Rentor/GetAll"),
          axios.get("https://localhost:7150/api/HousingUnits/GetAllHousing"),
        ]);

        const rentersData = r1.data ?? [];
        const rentorsData = r2.data ?? [];
        const housesData = h1.data ?? [];

        setRenters(rentersData);
        setRentors(rentorsData);
        setHouses(housesData);

        const cityMap = {};
        housesData.forEach((h) => {
          const city = h?.housCity || "לא ידוע";
          cityMap[city] = (cityMap[city] || 0) + 1;
        });

        setCityData(
          Object.entries(cityMap).map(([name, value]) => ({
            name,
            value,
          }))
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // KPI חכמים
  const stats = useMemo(() => {
    const totalUsers = renters.length + rentors.length;
    const taken = houses.filter(h => h.housIsTaken).length;
    const free = houses.length - taken;

    const occupancyRate = houses.length
      ? ((taken / houses.length) * 100).toFixed(1)
      : 0;

    const avgSize =
      houses.length > 0
        ? (
            houses.reduce((sum, h) => sum + (Number(h.housSize) || 0), 0) /
            houses.length
          ).toFixed(1)
        : 0;

    const avgPrice =
      houses.length > 0
        ? (
            houses.reduce((sum, h) => sum + (Number(h.housPrice) || 0), 0) /
            houses.length
          ).toFixed(0)
        : 0;

    return {
      totalUsers,
      taken,
      free,
      occupancyRate,
      avgSize,
      avgPrice,
    };
  }, [renters, rentors, houses]);

  const pieData = [
    { name: "שוכרים", value: renters.length },
    { name: "משכירים", value: rentors.length },
  ];

  const housingData = [
    { name: "תפוסות", value: stats.taken },
    { name: "פנויות", value: stats.free },
  ];

  if (loading) {
    return (
      <div style={{ color: "#fff", textAlign: "center", padding: 50 }}>
        טוען נתונים...
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>דשבורד חכם - ניתוח מערכת</h1>

      {/* KPI CARDS */}
      <div style={styles.kpiGrid}>
        <div style={styles.kpiCard}>סה״כ משתמשים: {stats.totalUsers}</div>
        <div style={styles.kpiCard}>יחידות תפוסות: {stats.taken}</div>
        <div style={styles.kpiCard}>יחידות פנויות: {stats.free}</div>
        <div style={styles.kpiCard}>אחוז תפוסה: {stats.occupancyRate}%</div>
        <div style={styles.kpiCard}>גודל ממוצע: {stats.avgSize} מ״ר</div>
        <div style={styles.kpiCard}>מחיר ממוצע: {stats.avgPrice} ₪</div>
      </div>

      <div style={styles.grid}>
        {/* משתמשים */}
        <div style={styles.card}>
          <h2>פילוח משתמשים</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90} label>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* יחידות */}
        <div style={styles.card}>
          <h2>סטטוס יחידות</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={housingData} dataKey="value" outerRadius={90} label>
                {housingData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* ערים */}
        <div style={styles.cardFull}>
          <h2>פילוח לפי ערים</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={cityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#ec4899" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    direction: "rtl",
    color: "#fff",
    background: "radial-gradient(circle at top, #020617, #000)",
    minHeight: "100vh",
  },
  title: {
    fontSize: "42px",
    textAlign: "center",
    marginBottom: "20px",
    color: "#38bdf8",
  },
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "10px",
    marginBottom: "25px",
  },
  kpiCard: {
    background: "#0f172a",
    padding: "12px",
    borderRadius: "12px",
    textAlign: "center",
    fontWeight: "bold",
    color: "#38bdf8",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
  },
  card: {
    background: "#0f172a",
    borderRadius: "16px",
    padding: "20px",
  },
  cardFull: {
    gridColumn: "span 2",
    background: "#0f172a",
    borderRadius: "16px",
    padding: "20px",
  },
};