import { useEffect, useState } from "react";
import axios from "axios";

function ViewEmployee() {
  const [employees, setEmployees] = useState([]);

  // Fetch employees on page load
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/employees");
      setEmployees(res.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching employees");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="container">
      <h2>Employee List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Place</th>
            <th>Department</th>
            <th>Contact</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="5">No employees found</td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr key={emp._id}>
                <td>{emp.name}</td>
                <td>{emp.place}</td>
                <td>{emp.department}</td>
                <td>{emp.contactNumber}</td>
                <td>{emp.email}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewEmployee;
