// import React from "react";

// function HospitalRegistrationPrint({
//   hospitalName = "City Hospital",
//   uhid = "UHID-2026-001",
//   registrationDate = new Date().toLocaleDateString(),

//   patient = {
//     name: "Sahil Singh",
//     age: 24,
//     gender: "Male",
//     mobile: "9876543210",
//     address: "Delhi, India",
//   },

//   doctor = {
//     name: "Dr. Amit Sharma",
//     department: "General Physician",
//     fees: 500,
//   },
// }) {
//   return (
//     <div
//       id="page-content"
//       style={{
//         padding: "24px",
//         fontFamily: "Arial, sans-serif",
//         color: "#000",
//         maxWidth: "800px",
//         margin: "auto",
//         border: "1px solid #000",
//       }}
//     >
//       {/* ================= HEADER ================= */}
//       <div style={{ textAlign: "center", marginBottom: "16px" }}>
//         <h2 style={{ margin: 0 }}>{hospitalName}</h2>
//         <p style={{ margin: 0 }}>Patient Registration Slip</p>
//       </div>

//       <hr />

//       {/* ================= REGISTRATION INFO ================= */}
//       <table width="100%" style={{ marginBottom: "16px" }}>
//         <tbody>
//           <tr>
//             <td><strong>UHID:</strong> {uhid}</td>
//             <td align="right">
//               <strong>Date:</strong> {registrationDate}
//             </td>
//           </tr>
//         </tbody>
//       </table>

//       {/* ================= PATIENT DETAILS ================= */}
//       <h4>Patient Details</h4>
//       <table width="100%" border="1" cellPadding="8" cellSpacing="0">
//         <tbody>
//           <tr>
//             <td width="30%"><strong>Name</strong></td>
//             <td>{patient.name}</td>
//           </tr>
//           <tr>
//             <td><strong>Age</strong></td>
//             <td>{patient.age}</td>
//           </tr>
//           <tr>
//             <td><strong>Gender</strong></td>
//             <td>{patient.gender}</td>
//           </tr>
//           <tr>
//             <td><strong>Mobile No</strong></td>
//             <td>{patient.mobile}</td>
//           </tr>
//           <tr>
//             <td><strong>Address</strong></td>
//             <td>{patient.address}</td>
//           </tr>
//         </tbody>
//       </table>

//       {/* ================= DOCTOR DETAILS ================= */}
//       <h4 style={{ marginTop: "20px" }}>Doctor Details</h4>
//       <table width="100%" border="1" cellPadding="8" cellSpacing="0">
//         <tbody>
//           <tr>
//             <td width="30%"><strong>Doctor Name</strong></td>
//             <td>{doctor.name}</td>
//           </tr>
//           <tr>
//             <td><strong>Department</strong></td>
//             <td>{doctor.department}</td>
//           </tr>
//           <tr>
//             <td><strong>Consultation Fees</strong></td>
//             <td>₹ {doctor.fees}</td>
//           </tr>
//         </tbody>
//       </table>

//       {/* ================= FOOTER ================= */}
//       <div style={{ marginTop: "40px" }}>
//         <table width="100%">
//           <tbody>
//             <tr>
//               <td>
//                 <p>Patient Signature</p>
//                 <div style={{ borderBottom: "1px solid #000", width: "200px" }}></div>
//               </td>
//               <td align="right">
//                 <p>Authorized Sign</p>
//                 <div style={{ borderBottom: "1px solid #000", width: "200px" }}></div>
//               </td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default HospitalRegistrationPrint;
