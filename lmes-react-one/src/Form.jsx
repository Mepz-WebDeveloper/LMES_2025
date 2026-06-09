import { useContext, useState } from "react";
import { LoginContext } from "./Context/LoginContext";

function Form() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { setIsLoggedIn, setUserName } = useContext(LoginContext);
  const [error, setError] = useState("");

  const handleOnChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const onSumbitClick = async (e) => {
    e.preventDefault();
    let api_address = import.meta.env.VITE_API_KEY;
    if (!formData.email || !formData.password) {
      setError("Please fill all the fields");
      return;
    }
    let response = await fetch(`${api_address}users/login`, {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        "content-type": "application/json",
      },
    });

    if (response.status == 403) {
      alert("Wrong Credentials");
    } else {
      var token = await response.text();
      setIsLoggedIn(true);
      localStorage.setItem("token", token);
      localStorage.setItem("isLoggedValue", true);
    }
    console.log("Login attempt ", formData);
    alert(`loging in with ${formData.email}`);
    setUserName(formData.email);
    setFormData({ email: "", password: "" });
    setError("");
  };
  return (
    <>
      <div
        style={{
          maxWidth: "400px",
          margin: "50px auto",
          padding: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      >
        <h2>login</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <form onSubmit={onSumbitClick}>
          <div style={{ marginBottom: "15px" }}>
            <label htmlFor="email">Email</label>
            <input
              style={{
                width: "92%",
                padding: "10px",
                marginTop: "5px",
                border: "1px solid #ccc",
                borderRadius: "4px",
              }}
              id="email"
              name="email"
              type="text"
              value={formData.email}
              placeholder="Enter Email"
              onChange={handleOnChange}
            ></input>
          </div>
          <div style={{ marginBottom: "20px" }}>
            <label htmlFor="password">Password</label>
            <input
              style={{
                width: "92%",
                padding: "10px",
                marginTop: "5px",
                border: "1px solid #ccc",
                borderRadius: "4px",
              }}
              id="password"
              name="password"
              type="Password"
              value={formData.password}
              placeholder="Enter Pssword"
              onChange={handleOnChange}
            ></input>
          </div>
          <button
            type="submit"
            style={{
              width: "99%",
              padding: "12px",
              cursor: "pointer",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Login
          </button>
        </form>
      </div>
    </>
  );
}

export default Form;
