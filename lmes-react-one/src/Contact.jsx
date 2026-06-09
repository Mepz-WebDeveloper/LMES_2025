import { Box, Button, Paper, TextField } from "@mui/material";
import { useState } from "react";

function Contact() {
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    phone: "",
    password: "",
  });

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    let response = await fetch("http://localhost:3000/users/register", {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        authorization: localStorage.getItem("token"),
        "Content-type": "application/json",
      },
    });
    let responseData = await response.text;
    console.log(responseData);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        height: "100vh",
      }}
    >
      <Button
        variant="contained"
        sx={{ width: "150px", mb: 2 }}
        onClick={() => setShowForm(true)}
      >
        Add Form
      </Button>

      {showForm && (
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            width: "300px",
          }}
        >
          {/* <Paper> */}
          <TextField
            label="User Name"
            name="userName"
            value={formData.userName}
            onChange={handleChange}
            required
          />

          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <TextField
            label="Phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <TextField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Button type="submit" variant="contained">
            Submit
          </Button>
          {/* </Paper> */}
        </Box>
      )}
    </Box>
  );
}

export default Contact;
