import React from 'react'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,

} from "@/components/ui/dialog"
import { useState } from 'react'

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"


export default function Employees() {

  let [empData, setEmpData]= useState({});
  // let [error, setError] = useState({});

  let handleChange=(event)=>{

    let {name, value} = event.target;
    setEmpData({ ...empData, [name]: value});

  };


  console.log(empData)

  // let formError = {};

  //   let handleValidate = (empData) => {

  //       if (!empData.empId){
  //           formError.empName = "Employee ID is required!";
  //       }
  //       else if (!empData.empName){
  //           formError.empEmail = "Employee Name is required!";
  //       }else if (!empData.empEmail){
  //           formError.empEmail = "Employee Email is required!";
  //       }else if (!empData.empPhone){
  //           formError.empPhone = "Employee Phone is required!";
  //       }else if (!empData.empAge){
  //           formError.empAge = "Employee Age is required!";
  //       }else if (!empData.empGender){
  //           formError.empGender = "Employee Gender is required!";
  //       }else if (!empData.empAddress){
  //           formError.empAddress = "Employee Address is required!";
  //       }else if (!empData.empDateofbirth){
  //           formError.empDateofbirth = "Employee DOB is required!";    
  //       }else if (!empData.empJoin){
  //           formError.empJoin = "Employee Joining Date is required!";     
  //       }else if (!empData.empDepartment){
  //           formError.empDepartment = "Employee Department is required!";
  //       }else{
  //         console.log("Api data", empData);
  //       }           

  //       };
  //       setError(formError);

  //   let handleClick = () => {
        
  //       handleValidate(empData);


  //   };

  //   console.log(error.empId)
  //   console.log(error.empName)
  //   console.log(error.empEmail)
  //   console.log(error.empAddress)
  //   console.log(error.empDateofbirth)
  //   console.log(error.empAge)
  //   console.log(error.empGender)
  //   console.log(error.empDepartment)
    


  return (
      <>
        <Card>
  <CardHeader>
    <CardTitle>Employee</CardTitle>
    <CardAction>

      <Dialog>
        <form>
  <DialogTrigger className="h-10 w-50 rounded-md border-4 absolute right-8 bg-blue-500">Add Employee➕👔</DialogTrigger>
  <DialogContent className=" h-170 scroll-smooth overflow-scroll">
    <DialogHeader>
      <DialogTitle>Employee Form</DialogTitle>
      <DialogDescription>
        <div>
      <label className="font-bold text-black">Emp ID</label>
      </div>
      <div>
      <input type="text" placeholder="Enter the Employee ID" name='empId' className="w-full h-10 border-2 rounded-md" onChange={handleChange}/>
      {/* <p className="mt-2 text-sm text-red-600">{error.empId}</p> */}
      </div>
        <div className="mt-5">
      <label className="font-bold text-black">Name</label>
      </div>
      <div>
      <input type="text" placeholder="Enter your Employee Name" name='empName' className="w-full h-10 border-2 rounded-md" onChange={handleChange}/>
       {/* <p className="mt-2 text-sm text-red-600">{error.empName}</p> */}
      </div>
        <div className="mt-5">
      <label className="font-bold text-black">Email</label>
      </div>
      <div>
      <input type="text" placeholder="Enter your Employee Email" name='empEmail' className="w-full h-10 border-2 rounded-md"onChange={handleChange}/>
      {/* <p className="mt-2 text-sm text-red-600">{error.empEmail}</p> */}
      </div>
        <div className="mt-5">
      <label className="font-bold text-black">Phone number</label>
      </div>
      <div>
      <input type="number" placeholder="Enter your Employee Phone no." name='empPhone' className="w-full h-10 border-2 rounded-md" onChange={handleChange}/>
      {/* <p className="mt-2 text-sm text-red-600">{error.empPhone}</p> */}
      </div>
      <div className="mt-5">
      <label className="font-bold text-black">Age</label>
      </div>
      <div>
      <input type="number" placeholder="Enter your Employee Age" name='empAge' className="w-full h-10 border-2 rounded-md" onChange={handleChange}/>
      {/* <p className="mt-2 text-sm text-red-600">{error.empAge}</p> */}
      </div>
      <div className="mt-5">
      <label className="font-bold text-black">Gender</label>
      
      </div>
      <div>
      <input type="text" placeholder="Enter your Employee Gender" name='empGender' className="w-full h-10 border-2 rounded-md" onChange={handleChange}/>
      {/* <p className="mt-2 text-sm text-red-600">{error.empGender}</p> */}
      </div>
        <div className="mt-5">
      <label className="font-bold text-black">Address</label>
      </div>
      <div>
      <input type="text" placeholder="Enter your Employee Address" name='empAddress' className="w-full h-10 border-2 rounded-md" onChange={handleChange}/>
      {/* <p className="mt-2 text-sm text-red-600">{error.empAddress}</p> */}
      </div>
        <div className="mt-5">
      <label className="font-bold text-black">Date of Birth</label>
      </div>
      <div>
      <input type="date" placeholder="Enter your Employee DOB" name='empDateofbirth' className="w-full h-10 border-2 rounded-md" onChange={handleChange}/>
      {/* <p className="mt-2 text-sm text-red-600">{error.empDateofbirth}</p> */}
      </div>
        <div className="mt-5">
      <label className="font-bold text-black">Joining Date</label>
      </div>
      <div>
      <input type="date" placeholder="Enter your Employee Join Date" name='empJoin' className="w-full h-10 border-2 rounded-md" onChange={handleChange}/>
      {/* <p className="mt-2 text-sm text-red-600">{error.empJoin}</p> */}
      </div>
        <div className="mt-5">
      <label className="font-bold text-black">Department</label>
      </div>
      <div>
      <input type="text" placeholder="Enter your Employee Department" name='empDepartment' className="w-full h-10 border-2 rounded-md" onChange={handleChange}/>
      {/* <p className="mt-2 text-sm text-red-600">{error.empDepartment}</p> */}
      </div>
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild>
        <div className='mr-3'>
        <Button variant="outline">Close</Button>
        </div>
      </DialogClose>
      <Button type="Submit">Submit</Button>
    </DialogFooter>
  </DialogContent>
  </form>
</Dialog>

    </CardAction>
  </CardHeader>
  <CardContent>

    <table class="w-full border-collapse border border-gray-400 ...">
  <thead>
    <tr>
      <th class="border border-gray-300 ...">Emp ID</th>
      <th class="border border-gray-300 ...">Emp Name</th>
      <th class="border border-gray-300 ...">Emp Email</th>
      <th class="border border-gray-300 ...">Emp Phone</th>
      <th class="border border-gray-300 ...">Emp DOB</th>
      <th class="border border-gray-300 ...">Emp Age</th>
      <th class="border border-gray-300 ...">Emp Gender</th>
      <th class="border border-gray-300 ...">Emp Department</th>
      <th class="border border-gray-300 ...">Emp Joining Date</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="border border-gray-300 ...">{empData.empId}</td>
      <td class="border border-gray-300 ...">{empData.empName}</td>
      <td class="border border-gray-300 ...">{empData.empEmail}</td>
      <td class="border border-gray-300 ...">{empData.empPhone}</td>
      <td class="border border-gray-300 ...">{empData.empDateofbirth}</td>
      <td class="border border-gray-300 ...">{empData.empGender}</td>
      <td class="border border-gray-300 ...">{empData.empDepartment}</td>
      <td class="border border-gray-300 ...">{empData.empJoin}</td>
      <td class="border border-gray-300 ...">{empData.empAge}</td>
    </tr>
  </tbody>
</table>
   

  </CardContent>
  <CardFooter>
    <p>Card Footer</p>
  </CardFooter>
</Card>
       
      </>
    
  )
}
