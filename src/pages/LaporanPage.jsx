import React, { useEffect, useState } from "react";
import { getSummary } from "../api";

export default function LaporanPage() {
  const [sum, setSum] = useState(null);

  const load = async () => {
    const res = await getSummary();
    setSum(res.data);
  };
  useEffect(() => { load(); }, []);

  if (!sum) return <p className="text-center mt-5">Memuat laporan...</p>;

  return (
    <div className="container text-center">
      <h3>Laporan Keuangan</h3>
      <div className="card p-4 mx-auto" style={{ maxWidth: 400 }}>
        <p>Pemasukkan: <b>Rp{sum.pemasukkan.toLocaleString()}</b></p>
        <p>Pengeluaran: <b>Rp{sum.pengeluaran.toLocaleString()}</b></p>
        <p>Laba: <b>Rp{sum.laba.toLocaleString()}</b></p>
        <button className="btn btn-outline-primary mt-3" onClick={load}>Refresh</button>
      </div>
    </div>
  );
}
