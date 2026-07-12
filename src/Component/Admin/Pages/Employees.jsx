import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import axios from "axios";
import { useEffect } from "react";
let baseUrl = import.meta.env.VITE_BASE_URL;

function Employees() {
  let [empData, setEmpData] = useState({});
  let [errors, setErrors] = useState({});
  let [openModal, setOpenModal] = useState(false);
  let [openEditModal, setOpenEditModal] = useState(false);
  let [empFormData, setEmpFormData] = useState([]);
  let [editData, setEditData] = useState(null);

  // ---------- Create Account states ----------
  let [openCreateModal, setOpenCreateModal] = useState(false);
  let [createEmployee, setCreateEmployee] = useState(null);
  let [accountData, setAccountData] = useState({
    password: "",
    confirmPassword: "",
    role: "employee",
  });
  // --------------------------------------------

  let handleChange = (e) => {
    let { name, value } = e.target;
    setEmpData({ ...empData, [name]: value });
  };

  let handleValidate = (data) => {
    let validationErrors = {};

    if (!data.employeeemail) {
      validationErrors.employeeemail = "Email is required.";
    }
    if (!data.employeeID) {
      validationErrors.employeeID = "Employee ID is required.";
    }
    if (!data.employeename) {
      validationErrors.employeename = "Employee Name is required.";
    }
    if (!data.phonenumber) {
      validationErrors.phonenumber = "Employee Phone Number is required.";
    } else if (data.phonenumber && data.phonenumber.length !== 10) {
      validationErrors.phonenumber =
        "Employee Phone Number must be of 10 numbers.";
    }
    if (!data.dateofbirth) {
      validationErrors.dateofbirth = "Employee Date of Birth is mandatory.";
    }
    if (!data.designation) {
      validationErrors.designation = "Employee Designation is required.";
    }
    if (!data.address) {
      validationErrors.address = "Please fill your address.";
    }
    if (!data.joiningdate) {
      validationErrors.joiningdate = "Employee Joining date is required.";
    }
    if (!data.department) {
      validationErrors.department = "Employee Department is required.";
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      axios
        .post(`${baseUrl}/post/employees`, data)
        .then((res) => {
          let { success, message } = res.data;
          if (success) {
            alert(message);
            setOpenModal(false);
            setEmpData({});
            getEmployees();
          }
        })
        .catch((err) => {
          console.log(err.response?.data || err);
          let { success, message } = err.response?.data || {};
          if (success === false && message) alert(message);
        });
    }
  };

  // console.log(empData);

  let handleClick = () => {
    handleValidate(empData);
  };

  let getEmployees = () => {
    axios
      .get(`${baseUrl}/get/employees`)
      .then((res) => {
        let { data } = res.data;
        setEmpFormData(data);
      })
      .catch((err) => {
        console.log(err.response?.data);
      });
  };

  useEffect(() => {
    getEmployees();
  }, []);

  let handleEditChange = (e) => {
    let { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  let handleEditClick = () => {
    if (!editData?._id) return;

    axios
      .put(`${baseUrl}/update/byid/${editData._id}`, editData)
      .then((res) => {
        let { success, message } = res.data;

        if (success) {
          alert(message);
          setOpenEditModal(false);
          getEmployees();
        }
      })
      .catch((err) => {
        console.log(err.response?.data);
      });
  };

  // console.log("Data:", empFormData);

  let handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete?"))
      axios
        .delete(`${baseUrl}/delete/${id}`)
        .then((res) => {
          let { success, message } = res.data;

          if (success) {
            alert(message);
            getEmployees();
          }
        })
        .catch((err) => {
          console.log(err.response?.data);
        });
  };

  // ---------- Create Account functions ----------
  let createAccount = (employee) => {
    setCreateEmployee(employee);
    setOpenCreateModal(true);
  };

  let handleAccountChange = (e) => {
    let { name, value } = e.target;
    setAccountData({ ...accountData, [name]: value });
  };

  let handleCreateAccountSubmit = () => {
    // Basic validation
    if (!accountData.password) {
      alert("Password is required.");
      return;
    }
    if (accountData.password !== accountData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    if (!accountData.role) {
      alert("Please select a role.");
      return;
    }

    
    let payload = {
      name: createEmployee.employeename,
      email: createEmployee.employeeemail, // email as username
      password: accountData.password,
      confirmPassword: accountData.confirmPassword,
      role: accountData.role,
    };

    console.log("Submitting account data:", payload); // optional

   
    axios
      .post(`${baseUrl}/signup`, payload)
      .then((res) => {
        let { success, message } = res.data;
        if (success) {
          alert(message);
          setOpenCreateModal(false);
          setAccountData({
            password: "",
            confirmPassword: "",
            role: "employee",
          });
          getEmployees();
        } else {
          alert(message || "Failed to create account.");
        }
      })
      .catch((err) => {
        console.error(err.response?.data);
        alert(err.response?.data?.message || "Error creating account");
      });
  };
  // ----------------------------------------------------

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Employees</CardTitle>
          <CardDescription>Employee Details</CardDescription>
          <CardAction>
            <Dialog open={openModal} onOpenChange={setOpenModal}>
              <DialogTrigger className="border-2 border-blue-500 rounded-2xl p-2 bg-blue-300">
                Add Employee
              </DialogTrigger>
            </Dialog>
            <Dialog open={openModal}>
              <DialogContent className="p-6 h-150 scroll-smooth overflow-auto scrollbar-gutter-auto scrollbar-thumb-sky-200 scrollbar-track-sky-100">
                <DialogHeader>
                  <DialogTitle className="mb-4">
                    New to the organisation? Add yourself⭐
                  </DialogTitle>
                  <DialogDescription>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee ID
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter your Employee ID"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="employeeID"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.employeeID}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Name
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter your Name"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="employeename"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.employeename}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Email
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter your email."
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="employeeemail"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.employeeemail}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Phone number
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter your phone number."
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="phonenumber"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.phonenumber}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Date of Birth
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="date"
                        placeholder=" Enter your DOB"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="dateofbirth"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.dateofbirth}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Designation
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter Employee designation"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="designation"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.designation}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Address
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter your Address."
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="address"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.address}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Joining Date.
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="date"
                        placeholder=" Enter Employee Joining Date"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="joiningdate"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.joiningdate}</p>
                    </div>
                    <div>
                      <label className="font-semibold text-black ">
                        Employee Department
                      </label>
                    </div>
                    <div className="mb-2">
                      <input
                        type="text"
                        placeholder=" Enter department"
                        className="w-full h-8 border-2 border-black rounded-md mt-2 "
                        name="department"
                        onChange={handleChange}
                      />
                      <p className="text-red-600">{errors.department}</p>
                    </div>

                    <div className="flex justify-end gap-3 mt-5">
                      <button
                        className="px-5 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
                        onClick={() => {
                          setOpenModal(false);
                        }}
                      >
                        Close
                      </button>
                      <button
                        className="px-5 py-2 rounded-lg bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
                        onClick={handleClick}
                      >
                        Add
                      </button>
                    </div>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p>
            <table className="w-full border-collapse border border-gray-400 ...">
              <thead>
                <tr>
                  <th className="border border-gray-300 ...">Emp ID</th>
                  <th className="border border-gray-300 ...">Emp Name</th>
                  <th className="border border-gray-300 ...">Emp Email</th>
                  <th className="border border-gray-300 ...">
                    Emp Phone-number
                  </th>
                  <th className="border border-gray-300 ...">Emp DOB</th>
                  <th className="border border-gray-300 ...">
                    Emp Designation
                  </th>
                  <th className="border border-gray-300 ...">Emp Address</th>
                  <th className="border border-gray-300 ...">
                    Emp Joining Date
                  </th>
                  <th className="border border-gray-300 ...">
                    Emp Department
                  </th>
                  <th className="border border-gray-300 ...">Action</th>
                </tr>
              </thead>
              <tbody>
                {empFormData.length > 0 ? (
                  empFormData.map((item, index) => (
                    <tr key={item._id || index}>
                      <td className="border border-gray-300 p-2">
                        {item.employeeID}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.employeename}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.employeeemail}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.phonenumber}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.dateofbirth}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.designation}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.address}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.joiningdate}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.department}
                      </td>
                      <td className="border border-gray-300 p-2">
                        <button
                          className="border-2 border-blue-400 rounded-b-sm p-1.5 bg-blue-300"
                          onClick={() => {
                            setEditData(item);
                            setOpenEditModal(true);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="border-2 border-green-500 rounded-b-sm p-1.5 bg-green-300 ml-2"
                          onClick={() => createAccount(item)}
                        >
                          Create Account
                        </button>
                        <button
                          className="border-2 border-red-500 rounded-b-sm p-1.5 bg-red-400 ml-2"
                          onClick={() => handleDelete(item._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="10"
                      className="border border-gray-300 p-3 text-center text-gray-500"
                    >
                      No employee data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </p>
        </CardContent>
      </Card>

      {/* Edit Employee Record Modal */}
      <Dialog open={openEditModal} onOpenChange={setOpenEditModal}>
        <DialogContent className="p-6 h-150 scroll-smooth overflow-auto scrollbar-gutter-auto scrollbar-thumb-sky-200 scrollbar-track-sky-100">
          <DialogHeader>
            <DialogTitle className="mb-4">
              Want to change details ? Do it here☕
            </DialogTitle>
            <DialogDescription>
              <div>
                <label className="font-semibold text-black ">
                  Employee ID
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter your Employee ID"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="employeeID"
                  value={editData?.employeeID || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Name
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter your Name"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="employeename"
                  value={editData?.employeename || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Email
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter your email."
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="employeeemail"
                  value={editData?.employeeemail || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Phone number
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter your phone number."
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="phonenumber"
                  value={editData?.phonenumber || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Date of Birth
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="date"
                  placeholder=" Enter your DOB"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="dateofbirth"
                  value={editData?.dateofbirth || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Designation
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter Employee designation"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="designation"
                  value={editData?.designation || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Address
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter your Address."
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="address"
                  value={editData?.address || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Joining Date.
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="date"
                  placeholder=" Enter Employee Joining Date"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="joiningdate"
                  value={editData?.joiningdate || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div>
                <label className="font-semibold text-black ">
                  Employee Department
                </label>
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder=" Enter department"
                  className="w-full h-8 border-2 border-black rounded-md mt-2 "
                  name="department"
                  value={editData?.department || ""}
                  onChange={handleEditChange}
                />
              </div>
              <div className="flex justify-end gap-3 mt-5">
                <button
                  className="px-5 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
                  onClick={() => {
                    setOpenEditModal(false);
                  }}
                >
                  Close
                </button>
                <button
                  className="px-5 py-2 rounded-lg bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
                  onClick={handleEditClick}
                >
                  Save
                </button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      {/* ---------- Create Account Modal with auto-filled Name & Email ---------- */}
      <Dialog open={openCreateModal} onOpenChange={setOpenCreateModal}>
        <DialogContent className="p-6">
          <DialogHeader>
            <DialogTitle className="mb-4">
              Create Account for {createEmployee?.employeename || "Employee"}
            </DialogTitle>
            <DialogDescription>
              {/* Employee Name - read-only */}
              <div>
                <label className="font-semibold text-black">Employee Name</label>
                <div className="mb-2">
                  <input
                    type="text"
                    className="w-full h-8 border-2 border-gray-300 rounded-md mt-2 px-2 bg-gray-100 cursor-not-allowed"
                    value={createEmployee?.employeename || ""}
                    disabled
                    readOnly
                  />
                </div>
              </div>
              {/* Employee Email - read-only */}
              <div>
                <label className="font-semibold text-black">Employee Email</label>
                <div className="mb-2">
                  <input
                    type="text"
                    className="w-full h-8 border-2 border-gray-300 rounded-md mt-2 px-2 bg-gray-100 cursor-not-allowed"
                    value={createEmployee?.employeeemail || ""}
                    disabled
                    readOnly
                  />
                </div>
              </div>
              {/* Password */}
              <div>
                <label className="font-semibold text-black">Password</label>
                <div className="mb-2">
                  <input
                    type="password"
                    placeholder="Enter password"
                    className="w-full h-8 border-2 border-black rounded-md mt-2 px-2"
                    name="password"
                    value={accountData.password}
                    onChange={handleAccountChange}
                  />
                </div>
              </div>
              {/* Confirm Password */}
              <div>
                <label className="font-semibold text-black">
                  Confirm Password
                </label>
                <div className="mb-2">
                  <input
                    type="password"
                    placeholder="Confirm password"
                    className="w-full h-8 border-2 border-black rounded-md mt-2 px-2"
                    name="confirmPassword"
                    value={accountData.confirmPassword}
                    onChange={handleAccountChange}
                  />
                </div>
              </div>
              {/* Role selection */}
              <div>
                <label className="font-semibold text-black">Role</label>
                <div className="mb-2">
                  <select
                    className="w-full h-8 border-2 border-black rounded-md mt-2 px-2"
                    name="role"
                    value={accountData.role}
                    onChange={handleAccountChange}
                  >
                    <option value="employee">Employee</option>
                    <option value="manager">Manager</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-5">
                <button
                  className="px-5 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
                  onClick={() => {
                    setOpenCreateModal(false);
                    setAccountData({
                      password: "",
                      confirmPassword: "",
                      role: "employee",
                    });
                  }}
                >
                  Cancel
                </button>
                <button
                  className="px-5 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors"
                  onClick={handleCreateAccountSubmit}
                >
                  Create Account
                </button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default Employees;