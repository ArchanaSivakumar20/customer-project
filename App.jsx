import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    salary: "",
    dob: "",
  });

  const [customers, setCustomers] = useState([]);
  const [searchCity, setSearchCity] = useState("");
  const [colorIndex, setColorIndex] = useState(0);

  const colors = ["color1", "color2", "color3", "color4"];

  // Change background color every 4 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex((prev) => (prev + 1) % colors.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Fetch customers from backend
  const fetchCustomers = async (city = "") => {
    const res = await axios.get(`http://localhost:5000/customers?city=${city}`);
    setCustomers(res.data);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add customer
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/add", form);
    fetchCustomers();
    setForm({ name: "", phone: "", city: "", salary: "", dob: "" });
  };

  return (
    <div className={`main-box ${colors[colorIndex]}`}>
      <h2>Customer Data</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="form">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          required
        />
        <input
          name="salary"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="dob"
          value={form.dob}
          onChange={handleChange}
          required
        />
        <button type="submit">Submit</button>
      </form>

      {/* Search */}
      <input
        className="search"
        placeholder="Search City (Dharmapuri)"
        value={searchCity}
        onChange={(e) => {
          setSearchCity(e.target.value);
          fetchCustomers(e.target.value);
        }}
      />

      {/* Centered Table */}
      <div className="table-wrapper">
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>City</th>
                <th>Salary</th>
                <th>DOB</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.phone}</td>
                  <td>{c.city}</td>
                  <td>{c.salary}</td>
                  <td>{c.dob?.slice(0, 10)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
