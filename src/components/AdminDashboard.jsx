import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [success, setSuccess] = useState(false);
  const [bookings, setBookings] = useState([]);

  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    description: ""
  });

  const API = "http://127.0.0.1:8000/api/admin";

  useEffect(() => {
    // fetch(`${API}/total-products`)
    //   .then(res => res.json())
    //   .then(data => setTotalProducts(data.total));

    // fetch(`${API}/total-prebookings`)
    //   .then(res => res.json())
    //   .then(data => setTotalUsers(data.total));

    // fetch(`${API}/total-revenue`)
    //   .then(res => res.json())
    //   .then(data => setTotalRevenue(data.revenue));

     fetch("http://127.0.0.1:8000/api/admin/dashboard/")
    .then(res => res.json())
    .then(data => {
      setTotalProducts(data.total_products);
      setTotalUsers(data.total_prebookings);
      setTotalRevenue(data.total_revenue || 0);
    });

  fetch("http://127.0.0.1:8000/api/admin/prebookings/")
    .then(res => res.json())
    .then(data => {
      setBookings(data);
    });

  

  }, []);

  const handleChange = (e) => {
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/admin/add-product/", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(newProduct)
})

    const data = await response.json();

    if (response.ok) {
      setSuccess(true);
      setNewProduct({ title: "", price: "", description: "" });
      setTotalProducts(prev => prev + 1);

      setTimeout(() => {
        setSuccess(false);
        
      }, 1500);
    } else {
      alert("Error adding product");
    }
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Products</h3>
          <h2>{totalProducts}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Pre-Bookings</h3>
          <h2>{totalUsers}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Revenue</h3>
          <h2>₹ {totalRevenue}</h2>
        </div>
      </div>

      <div className="product-form-section">
        <h2>Add New Product</h2>

        {success && <div className="success-message">✅ Product Added Successfully!</div>}

        <form onSubmit={handleAddProduct} className="product-form">
          <input
            type="text"
            name="title"
            placeholder="Product Title"
            value={newProduct.title}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={newProduct.price}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={newProduct.description}
            onChange={handleChange}
            required
          />

          <button type="submit">Add Product</button>
        </form>

      </div>
      <div className="prebooking-section">
  <h2>Pre-Bookings List</h2>

  <table border="1">
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
      </tr>
    </thead>
    <tbody>
      {bookings.map((booking) => (
        <tr key={booking.id}>
          <td>{booking.id}</td>
          <td>{booking.name}</td>
          <td>{booking.email}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    </div>
  );
};

export default AdminDashboard;