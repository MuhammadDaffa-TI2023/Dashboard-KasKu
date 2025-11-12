let outlets = [
    { id: 1, name: "Outlet A", address: "Jl. Sudirman No.1" },
    { id: 2, name: "Outlet B", address: "Jl. Merdeka No.2" },
  ];
  
  let transactions = [
    {
      id: 1,
      type: "pemasukkan",
      amount: 500000,
      note: "Penjualan",
      outletId: 1,
      date: new Date(),
    },
    {
      id: 2,
      type: "pengeluaran",
      amount: 200000,
      note: "Biaya Listrik",
      outletId: 2,
      date: new Date(),
    },
  ];
  
  
  export function getOutlets() {
    return { data: outlets };
  }
  
  export function addOutlet(outlet) {
    const newOutlet = { id: Date.now(), ...outlet };
    outlets.push(newOutlet);
    return { data: newOutlet };
  }
  
  export function updateOutlet(id, data) {
    outlets = outlets.map((o) => (o.id === id ? { ...o, ...data } : o));
    return { data: outlets.find((o) => o.id === id) };
  }
  
  export function deleteOutlet(id) {
    outlets = outlets.filter((o) => o.id !== id);
    return { message: "Outlet deleted" };
  }
  
  
  
  export function getTransactions() {
    const data = transactions.map((t) => ({
      ...t,
      outlet: outlets.find((o) => o.id === t.outletId),
    }));
    return { data };
  }
  
  export function addTransaction(t) {
    const newT = { id: Date.now(), date: new Date(), ...t };
    transactions.push(newT);
    return { data: newT };
  }
  
  export function updateTransaction(id, data) {
    transactions = transactions.map((t) => (t.id === id ? { ...t, ...data } : t));
    return { data: transactions.find((t) => t.id === id) };
  }
  
  export function deleteTransaction(id) {
    transactions = transactions.filter((t) => t.id !== id);
    return { message: "Transaction deleted" };
  }
  
 
  export function getSummary() {
    const totalIn = transactions
      .filter((t) => t.type === "pemasukkan")
      .reduce((a, b) => a + Number(b.amount || 0), 0);
    const totalOut = transactions
      .filter((t) => t.type === "pengeluaran")
      .reduce((a, b) => a + Number(b.amount || 0), 0);
    return {
      data: {
        pemasukkan: totalIn,
        pengeluaran: totalOut,
        laba: totalIn - totalOut,
      },
    };
  }
  
  
  //AUTH API
  
  let users = [
    { id: 1, email: "pemilik@gmail.com", password: "123456", role: "pemilik" },
    { id: 2, email: "kasir@gmail.com", password: "123456", role: "kasir" },
  ];
  
  // 🔹 Login User
  export function loginUser({ email, password }) {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!user) {
      throw new Error("Email atau password salah");
    }
  
    const token = btoa(`${user.email}:${Date.now()}`);
    return { data: { token, user } };
  }
  
  //Register User
  export function registerUser({ email, password, role }) {
    const exist = users.find((u) => u.email === email);
    if (exist) {
      throw new Error("Email sudah terdaftar!");
    }
  
    const newUser = {
      id: Date.now(),
      email,
      password,
      role: role || "kasir", 
    };
  
    users.push(newUser);
    const token = btoa(`${newUser.email}:${Date.now()}`);
    return { data: { token, user: newUser } };
  }
  