import React, { useEffect, useState } from "react";
import { getOutlets, addOutlet, deleteOutlet, updateOutlet } from "../api";

export default function OutletPage() {
  const [outlets, setOutlets] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", address: "" });

  const load = async () => {
    try {
      const res = await getOutlets();
      setOutlets(res.data?.data || res.data || []);
    } catch (err) {
      console.error("Gagal load outlet:", err);
      setOutlets([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAddOrUpdate = async () => {
    if (!form.name) return alert("Nama wajib diisi");

    if (form.id) {
      // Edit outlet
      await updateOutlet(form.id, form);
    } else {
      // Tambah outlet
      await addOutlet(form);
    }

    setForm({ id: null, name: "", address: "" });
    load();
  };

  const handleEdit = (o) => {
    setForm({ id: o.id, name: o.name, address: o.address });
  };

  const handleDelete = async (id) => {
    if (confirm("Yakin hapus outlet ini?")) {
      await deleteOutlet(id);
      load();
    }
  };

  return (
    <div className="container">
      <h3>Kelola Outlet</h3>
      <div className="d-flex gap-2 mb-3">
        <input
          className="form-control"
          placeholder="Nama Outlet"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="form-control"
          placeholder="Alamat"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <button className="btn btn-primary" onClick={handleAddOrUpdate}>
          {form.id ? "Simpan Perubahan" : "Tambah"}
        </button>
        {form.id && (
          <button
            className="btn btn-secondary"
            onClick={() => setForm({ id: null, name: "", address: "" })}
          >
            Batal
          </button>
        )}
      </div>

      <ul className="list-group">
        {Array.isArray(outlets) &&
          outlets.map((o) => (
            <li
              key={o.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>
                {o.name} — {o.address}
              </span>
              <div>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => handleEdit(o)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(o.id)}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}
