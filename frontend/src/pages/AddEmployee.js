import { useState } from "react";
import axios from "axios";

function AddEmployee() {
  // State for form
  const [emp, setEmp] = useState({
    name: "",
    place: "",
    department: "",
    contactNumber: "",
    email: ""
  });

  // Handle input change
  const changeHandler = (e) => {
    setEmp({ ...emp, [e.target.name]: e.target.value });
  };

  // Submit form
  const submitHandler = async (e) => {
    e.preventDefault();

    // Validation (optional)
    if (!emp.name || !emp.email) {
      alert("Name and Email are required");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/employees/add", emp);
      alert("Employee Added Successfully");

      // Clear form
      setEmp({
        name: "",
        place: "",
        department: "",
        contactNumber: "",
        email: ""
      });

    } catch (error) {
      console.error(error);
      alert("Error adding employee");
    }
  };

  return (
    <div className="container">
      <h2>Add Employee</h2>
      <form onSubmit={submitHandler}>

        <input
          name="name"
          value={emp.name}
          placeholder="Name"
          onChange={changeHandler}
        />

        <input
          name="place"
          value={emp.place}
          placeholder="Place"
          onChange={changeHandler}
        />

        <input
          name="department"
          value={emp.department}
          placeholder="Department"
          onChange={changeHandler}
        />

        <input
          name="contactNumber"
          value={emp.contactNumber}
          placeholder="Contact Number"
          onChange={changeHandler}
        />

        <input
          name="email"
          value={emp.email}
          placeholder="Email"
          onChange={changeHandler}
        />

        <button type="submit">Add Employee</button>
      </form>
    </div>
  );
}

export default AddEmployee;
