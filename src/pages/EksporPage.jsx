import React from "react";
import * as XLSX from "xlsx-js-style";

export default function EksporPage() {
  // 🔹 Data dummy untuk testing
  const data = [
    { id: 1, nama: "Transaksi A", total: 50000, tanggal: "2025-11-10" },
    { id: 2, nama: "Transaksi B", total: 75000, tanggal: "2025-11-09" },
    { id: 3, nama: "Transaksi C", total: 120000, tanggal: "2025-11-08" },
  ];

  // 🔸 Ekspor CSV
  const handleExportCSV = () => {
    const csvRows = [];
    const headers = Object.keys(data[0]);
    csvRows.push(headers.join(","));

    for (const row of data) {
      csvRows.push(Object.values(row).join(","));
    }

    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "data_transaksi.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  // 🔸 Ekspor XLSX
  const handleExportXLSX = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Transaksi");
    XLSX.writeFile(workbook, "data_transaksi.xlsx");
  };

  return (
    <div className="container text-center">
      <h3 className="mb-4">📦 Ekspor Data</h3>
      <button onClick={handleExportCSV} className="btn btn-outline-success m-2">
        Download CSV
      </button>
      <button onClick={handleExportXLSX} className="btn btn-outline-info m-2">
        Download XLSX
      </button>

      
    </div>
  );
}
