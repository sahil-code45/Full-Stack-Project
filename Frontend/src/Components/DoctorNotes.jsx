import React, { useEffect, useState, useRef } from "react";
import "../../css/DoctorNotes.css";
import { Calendar } from "primereact/calendar";
import { useFormik } from "formik";
import { RadioButton } from "primereact/radiobutton";
import { MultiSelect } from "primereact/multiselect";
import axios from "axios";


function DoctorNotes() {
  const [Alltestnames, setAllTestName] = useState([]);
   const [selectedPersons, setSelectedPersons] = useState([]);
  const formik = useFormik({
    initialValues: {
      patientName: "",
      uhid: "",
      ageSex: "",
      wardBed: "",
      admissionDate: "",
      consultant: "",
      date:new Date(),
      time: new Date(),
      subjectiveStatus: "",
      complaint: "No any Fresh Complaint Patients is Stable for Now",
      worsecomplaint: "",
      Remark: "",
      vitals: "",
      RespiratorySystem: "",
      CardiovascularSystem: "",
      CenteralNervesSystem: "",
      AbdormanSystem: "",

      investigations: "",
      diagnosis: "",
      drugs: "",
      fluids: "",
      doctorName: "",
      regNo: "",
    },
    onSubmit: (values) => {
      console.log("Doctor Notes Saved:", values);
    },
  });

   useEffect(() => {
      const fetchData = async () => {
        try {
          const Testdata = await axios.get(
            "http://localhost:5000/api/Servicebilldata/getAllTestNames"
          );
          // setTestDetail(Testdata.data); // .data use करना जरूरी है
          console.log("API Response:", Testdata.data);
  
          const formattedData = Testdata.data.map((item) => ({
            label: item.tpa_name,
            value: String(item._id),
          }));
          setAllTestName(formattedData);
          console.log("selectedPerson", setSelectedPersons);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      };
  
      fetchData();
    }, []);

  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="doctor-notes">
        <h2 className="title">IPD PATIENT PROGRESS SHEET (Doctor's Notes)</h2>

        {/* ================= HEADER ================= */}
        <table className="header-table">
          <tbody>
            <tr>
              <td>
                <div className="field">
                  <span className="label">Patient Name:</span>
                  <input
                    type="text"
                    name="patientName"
                    value={formik.values.patientName}
                    onChange={formik.handleChange}
                  />
                </div>
              </td>
              <td>
                <div className="field">
                  <span className="label">UHID / IP No:</span>
                  <input
                    type="text"
                    name="uhid"
                    value={formik.values.uhid}
                    onChange={formik.handleChange}
                  />
                </div>
              </td>
            </tr>

            <tr>
              <td>
                <div className="field">
                  <span className="label">Age / Sex:</span>
                  <input
                    type="text"
                    name="ageSex"
                    value={formik.values.ageSex}
                    onChange={formik.handleChange}
                  />
                </div>
              </td>
              <td>
                <div className="field">
                  <span className="label">Ward / Bed:</span>
                  <input
                    type="text"
                    name="wardBed"
                    value={formik.values.wardBed}
                    onChange={formik.handleChange}
                  />
                </div>
              </td>
            </tr>

            <tr>
              <td>
                <div className="field">
                  <span className="label">Date of Admission:</span>
                  <input
                    type="text"
                    name="admissionDate"
                    value={formik.values.admissionDate}
                    onChange={formik.handleChange}
                  />
                </div>
              </td>
              <td>
                <div className="field">
                  <span className="label">Consultant:</span>
                  <input
                    type="text"
                    name="consultant"
                    value={formik.values.consultant}
                    onChange={formik.handleChange}
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* ================= DAILY PROGRESS ================= */}
        <table className="note-table">
          <tbody>
            <tr>
              <td colSpan="2">
                <div
                  className="row "
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div className="col-md-4">
                    <p>Date:</p>
                    <Calendar
                      name="date"
                      value={formik.values.date}
                      onChange={(e) => formik.setFieldValue("date", e.value)}
                      showIcon
                      placeholder="Select Date"
                      className="w-100 dateinput"
                      
                    />
                  </div>

                  <div className="col-md-4 ">
                    <p className="">Time:</p>
                    <Calendar
                      name="time"
                      value={formik.values.time}
                      onChange={(e) => formik.setFieldValue("time", e.value)}
                      timeOnly
                      hourFormat="12"
                      placeholder="Select Time"
                      className="w-100 dateinput"
                      showIcon
                      onBlur={formik.handleBlur}
                      icon={<i className="pi pi-clock btn-custom text-xl"></i>}
                    />
                    {formik.errors.time && (
                      <p className="text-danger">{formik.errors.time}</p>
                    )}
                  </div>
                </div>
              </td>
            </tr>

            {/* SUBJECTIVE */}
            <tr>
              <td className="section">S – Subjective</td>
              <td>
                <div className="checkbox-group">
                  <label>
                    <input
                      type="radio"
                      name="subjectiveStatus"
                      value="Better"
                      onChange={formik.handleChange}
                    />{" "}
                    Better
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="subjectiveStatus"
                      value="Same"
                      onChange={formik.handleChange}
                    />{" "}
                    Same
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="subjectiveStatus"
                      value="Worse"
                      onChange={formik.handleChange}
                    />{" "}
                    Worse
                  </label>
                </div>

                {(formik.values.subjectiveStatus === "Better" ||
                  formik.values.subjectiveStatus === "Same") && (
                  <div className="field full">
                    <span className="label">Key complaint / remark:</span>
                    <input
                      type="text"
                      name="complaint"
                      value={formik.values.complaint}
                      // onChange={formik.handleChange}
                    />
                  </div>
                )}

                {formik.values.subjectiveStatus === "Worse" && (
                  <>
                    <div className="field full">
                      <span className="label">Key complaint:</span>
                      <input
                        type="text"
                        name="worsecomplaint"
                        value={formik.values.worsecomplaint}
                        onChange={formik.handleChange}
                        placeholder="Fill by doctor"
                      />
                    </div>

                    <div className="field full">
                      <span className="label">Remark:</span>
                      <input
                        type="text"
                        name="Remark"
                        value={formik.values.Remark}
                        onChange={formik.handleChange}
                        placeholder="Fill by doctor"
                      />
                    </div>
                  </>
                )}
              </td>
            </tr>

            {/* OBJECTIVE */}
            <tr>
              <td className="section">O – Objective</td>
              <td>
                <div className="field full ">
                  <span className="label">Vitals:</span>
                  {/* <input
                    type="text"
                    name="vitals"
                    value={formik.values.vitals}
                    onChange={formik.handleChange}
                  /> */}

                  <div>
                    <RadioButton
                      inputId="level"
                      name="vitals"
                      value="Stable"
                      checked={formik.values.vitals === "Stable"}
                      onChange={(e) => formik.setFieldValue("vitals", e.value)}
                    />
                    <label htmlFor="level" className="ms-2">
                      Stable
                    </label>
                  </div>
                  <div style={{ marginLeft: "300px" }}>
                    <RadioButton
                      inputId="level"
                      name="vitals"
                      value="Unstable"
                      checked={formik.values.vitals === "Unstable"}
                      onChange={(e) => formik.setFieldValue("vitals", e.value)}
                    />
                    <label htmlFor="level" className="ms-2">
                      Unstable
                    </label>
                  </div>
                </div>

                <div
                  className="field full"
                  style={{ display: "flex ", gap: "5px" }}
                >
                  <span className="label">Focused Exam:</span>
                  {/* <span className="label">1. Respiratory System:</span> */}
                  <input
                    type="text"
                    name="RespiratorySystem"
                    value={formik.values.RespiratorySystem}
                    onChange={formik.handleChange}
                    placeholder="Respiratory System"
                  />
                  {/* <span className="label" >2. Cardiovascular System:</span> */}
                  <input
                    type="text"
                    name="CardiovascularSystem"
                    value={formik.values.CardiovascularSystem}
                    onChange={formik.handleChange}
                    placeholder="Cardiovascular System"
                  />

                  {/* <span className="label"  >3. Centeral Nerves System:</span> */}
                  <input
                    type="text"
                    name="CenteralNervesSystem"
                    value={formik.values.CenteralNervesSystem}
                    onChange={formik.handleChange}
                    placeholder=" Centeral Nerves System"
                  />

                  {/* <span className="label">4. Abdorman System:</span> */}
                  <input
                    type="text"
                    name="AbdormanSystem"
                    value={formik.values.AbdormanSystem}
                    onChange={formik.handleChange}
                    placeholder="Abdorman System"
                  />
                </div>

                <div className="field full">
                  <span className="label">New Investigations:</span>
                  {/* <input
                    type="text"
                    name="investigations"
                    value={formik.values.investigations}
                    onChange={formik.handleChange}
                  /> */}
                  <div className="col ">
                    <MultiSelect
                      value={selectedPersons}
                      onChange={(e) => setSelectedPersons(e.value || [])}
                      options={Alltestnames}
                      optionLabel="label"
                      optionValue="value"
                      placeholder="Select your Test"
                      filter
                      filterDelay={400}
                      // panelFooterTemplate={panelFooterTemplate}
                      className="w-full md:w-20rem"
                      display="chip"
                    />
                  </div>
                </div>
              </td>
            </tr>

            {/* ASSESSMENT */}
            <tr>
              <td className="section">A – Assessment</td>
              <td>
                <div className="field full">
                  <span className="label">Working Diagnosis:</span>
                  <input
                    type="text"
                    name="diagnosis"
                    value={formik.values.diagnosis}
                    onChange={formik.handleChange}
                  />
                </div>
              </td>
            </tr>

            {/* PLAN */}
            <tr>
              <td className="section">P – Plan</td>
              <td>
                <div className="field full">
                  <span className="label">Change / Start Drugs:</span>
                  <input
                    type="text"
                    name="drugs"
                    value={formik.values.drugs}
                    onChange={formik.handleChange}
                  />
                </div>

                <div className="field full">
                  <span className="label">Fluids:</span>
                  <input
                    type="text"
                    name="fluids"
                    value={formik.values.fluids}
                    onChange={formik.handleChange}
                  />
                </div>
              </td>
            </tr>

            {/* DOCTOR */}
            <tr>
              <td colSpan="2">
                <div className="inline-field">
                  <span className="label">Doctor Name:</span>
                  <input
                    type="text"
                    name="doctorName"
                    value={formik.values.doctorName}
                    onChange={formik.handleChange}
                  />

                  <span className="label">Reg No:</span>
                  <input
                    type="text"
                    name="regNo"
                    value={formik.values.regNo}
                    onChange={formik.handleChange}
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div style={{ textAlign: "right", marginTop: "10px" }}>
          <button type="submit" className="btn btn-primary">
            Save Notes
          </button>
        </div>
      </div>
    </form>
  );
}

export default DoctorNotes;
