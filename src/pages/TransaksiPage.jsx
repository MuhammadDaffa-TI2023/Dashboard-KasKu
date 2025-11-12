import React, { useEffect, useState } from "react";
import {
  getTransactions,
  addTransaction,
  deleteTransaction,
  updateTransaction,
  getOutlets,
} from "../api";

export default function TransaksiPage() {
  const [trx, setTrx] = useState([]);
  const [outlets, setOutlets] = useState([]);
  const [form, setForm] = useState({
    id: null,
    type: "pemasukkan",
    amount: "",
    note: "",
    outletId: "",
  });

  const load = async () => {
    const [t, o] = await Promise.all([getTransactions(), getOutlets()]);
    setTrx(t.data);
    setOutlets(o.data);
  };
  useEffect(() => {
    load();
  }, []);

  const handleAddOrUpdate = async () => {
    if (!form.amount) return alert("Jumlah wajib diisi");

    if (form.id) {
      await updateTransaction(form.id, form);
    } else {
      await addTransaction(form);
    }

    setForm({ id: null, type: "pemasukkan", amount: "", note: "", outletId: "" });
    load();
  };

  const handleEdit = (t) => {
    setForm({
      id: t.id,
      type: t.type,
      amount: t.amount,
      note: t.note,
      outletId: t.outletId,
    });
  };

  const handleDelete = async (id) => {
    if (confirm("Yakin hapus transaksi ini?")) {
      await deleteTransaction(id);
      load();
    }
  };

  return (
    <div className="container">
      <h3>Input Transaksi</h3>
      <div className="d-flex gap-2 mb-3 flex-wrap">
        <select
          className="form-select"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="pemasukkan">Pemasukkan</option>
          <option value="pengeluaran">Pengeluaran</option>
        </select>
        <input
          className="form-control"
          type="number"
          placeholder="Jumlah"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />
        <input
          className="form-control"
          placeholder="Catatan"
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
        />
        <select
          className="form-select"
          value={form.outletId}
          onChange={(e) => setForm({ ...form, outletId: e.target.value })}
        >
          <option value="">Pilih Outlet</option>
          {outlets.map((o) => (
            <option key={o.id} value={o.id}>
              {o.name}
            </option>
          ))}
        </select>
        <button className="btn btn-success" onClick={handleAddOrUpdate}>
          {form.id ? "Simpan Perubahan" : "Tambah"}
        </button>
        {form.id && (
          <button
            className="btn btn-secondary"
            onClick={() =>
              setForm({
                id: null,
                type: "pemasukkan",
                amount: "",
                note: "",
                outletId: "",
              })
            }
          >
            Batal
          </button>
        )}
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Jenis</th>
            <th>Jumlah</th>
            <th>Catatan</th>
            <th>Outlet</th>
            <th>Tanggal</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {trx.map((t) => (
            <tr key={t.id}>
              <td>{t.type}</td>
              <td>{t.amount}</td>
              <td>{t.note}</td>
              <td>{t.outlet?.name || "-"}</td>
              <td>{new Date(t.date).toLocaleDateString()}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => handleEdit(t)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(t.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
