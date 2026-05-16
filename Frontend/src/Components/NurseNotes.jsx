




import React from "react";
import "../../css/NurseNotes.css";

function NurseNotes() {
  return (
    <div className="nursing-container " style={{marginTop:"60px"}}>
      <h2>DAILY NURSING NOTES</h2>
      <h3>IPD Patient Care Record</h3>

      {/* ================= Patient Details ================= */}
      <table className="nursing-table">
        <tbody>
          <tr>
            <th>Patient Name</th>
            <td>Ramesh Kumar</td>
            <th>UHID / IP No</th>
            <td>SH-2025-0145</td>
          </tr>
          <tr>
            <th>Age / Sex</th>
            <td>52 / Male</td>
            <th>Ward / Bed</th>
            <td>Medicine / Bed 12</td>
          </tr>
          <tr>
            <th>Date of Admission</th>
            <td>18-12-2025</td>
            <th>Diagnosis</th>
            <td>Acute Gastroenteritis</td>
          </tr>
        </tbody>
      </table>

      {/* ================= Morning Shift ================= */}
      <table className="nursing-table">
        <tbody>
          <tr>
            <td colSpan="2" className="section-title">
              MORNING NURSING NOTES
            </td>
          </tr>
          <tr>
            <th>Date & Time</th>
            <td>21-12-2025 | 07:00 AM</td>
          </tr>
          <tr>
            <th>General Condition</th>
            <td>Patient conscious, oriented, cooperative.</td>
          </tr>
          <tr>
            <th>Vitals</th>
            <td>BP 126/80, Pulse 82, Temp 98.6°F, SpO₂ 98%</td>
          </tr>
          <tr>
            <th>Pain Score</th>
            <td>2/10, relieved after medication.</td>
          </tr>
          <tr>
            <th>Medications Given</th>
            <td>Inj Ceftriaxone 1 g IV at 06:30 AM.</td>
          </tr>
          <tr>
            <th>Remarks</th>
            <td>Patient stable, doctor informed.</td>
          </tr>
        </tbody>
      </table>

      {/* ================= Evening Shift ================= */}
      <table className="nursing-table">
        <tbody>
          <tr>
            <td colSpan="2" className="section-title">
              EVENING NURSING NOTES
            </td>
          </tr>
          <tr>
            <th>Date & Time</th>
            <td>21-12-2025 | 07:00 PM</td>
          </tr>
          <tr>
            <th>General Condition</th>
            <td>Patient comfortable, ambulatory.</td>
          </tr>
          <tr>
            <th>Vitals</th>
            <td>BP 124/78, Pulse 80, Temp 98.2°F</td>
          </tr>
          <tr>
            <th>Medications Given</th>
            <td>Tab Pantoprazole 40 mg at 08:00 PM.</td>
          </tr>
          <tr>
            <th>Remarks</th>
            <td>No fresh complaints.</td>
          </tr>
        </tbody>
      </table>

      {/* ================= Nurse Authentication ================= */}
      <table className="nursing-table">
        <tbody>
          <tr>
            <th>Nurse Name</th>
            <td>Staff Nurse Anita</td>
            <th>Designation</th>
            <td>GNM</td>
          </tr>
          <tr>
            <th>Signature</th>
            <td>___________________</td>
            <th>Date</th>
            <td>21-12-2025</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default NurseNotes;

