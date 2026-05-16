import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Checkbox } from "primereact/checkbox";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import {WardCreate} from "../Services/WardCreateApi"
import{getBuildingdata} from "../Services/FloorApi"
import{getFloordata} from "../Services/WardCreateApi"

function AddWard() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showPopup, setShowPopup] = useState(false);
   const[buildingdetail,setbuildingDetail]=useState([]);
   const[floordetail,setfloorDetail]=useState([]);

  // Example building and floor lists (replace with API data if needed)
  // const buildingList = [
  //  { id: "692ef3218fce347b4ccb99f1", name: "Building A" },
  //   // { id: "b2", name: "Building B" },
  // ];

  // If floors depend on selected building, you can filter dynamically.
  // For simplicity, we provide a static list here.
  // const floorList = [
  //   { id: "693064c2f6e6dc49c438aafe", name: "Ground Floor" },
  //   // { id: "f2", name: "First Floor" },
  //   // { id: "f3", name: "Second Floor" },
  // ];

  // Saved wards (will show on page after submit)
  

  // Auto open popup when navigated with state.openPopup
  useEffect(() => {
    if (location.state?.openPopup) {
      setShowPopup(true);
    }
  }, [location.state]);

  // Formik
  const formik = useFormik({
    initialValues: {
      buildingId: buildingdetail[0]?._id || "",
      floorId: floordetail[0]?._id || "",
      wardName: "",
      wardType: "",
      totalRooms: "",
      totalBeds: "",
      hourlyCharge: "",
      dailyCharge: "",
      isActive: false,
      notes: "",
    },
    onSubmit: async(values, { resetForm }) => {
      console.log("ward data-------",values);

      try{
        const WardDetail=await WardCreate(values);
        toast.success(WardDetail.data.message);
           } catch (error) {
             toast.error("Something went wrongs!");
             console.log(error);
           }
      
setShowPopup(false);
      resetForm({
        values: {
          buildingId: buildingList[0]?.id || "",
          floorId: floorList[0]?.id || "",
          wardName: "",
          wardType: "",
          totalRoom: "",
          totalBeds: "",
          hourlyCharge: "",
          dailyCharge: "",
          isActive: false,
          notes: "",
        },
      });
    },
  });



   useEffect(() => {
      getBuildingdata()
        .then((res) => {
          setbuildingDetail(res.data);
          console.log("floor data coming:", res.data);
        })
        .catch((err) => {
          console.error("Error fetching patient:", err);
        });
    }, []);


     useEffect(() => {
    getFloordata()
      .then((res) => {
        setfloorDetail(res.data);
        console.log("floor data coming:", res);
      })
      .catch((err) => {
        console.error("Error fetching patient:", err);
      });
  }, []);

  const handleCancel = () => {
    setShowPopup(false);
     navigate("/ManageBed");
    // If you want to navigate back to parent route:
    // navigate("/BedManagementSingleFile");
  };

  const handleSave = () => {
    // Trigger formik submit
    formik.submitForm();
      navigate("/ManageBed");
  };

  return (
    <div className="container p-3">
      {/* <h4>Ward Management</h4>

      <button
        className="btn btn-primary mb-3"
        onClick={() => setShowPopup(true)}
      >
        Add Ward
      </button> */}

      {/* Saved Wards Table */}
      {/* <div>
        <h5>Saved Wards ({wards.length})</h5>
        {wards.length === 0 ? (
          <p>No wards added yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Building</th>
                  <th>Floor</th>
                  <th>Ward Name</th>
                  <th>Type</th>
                  <th>Rooms</th>
                  <th>Beds</th>
                  <th>Hourly</th>
                  <th>Daily</th>
                  <th>Active</th>
                </tr>
              </thead>
              <tbody>
                {wards.map((w) => (
                  <tr key={w.id}>
                    <td>{buildingList.find(b => b.id === w.buildingId)?.name || w.buildingId}</td>
                    <td>{floorList.find(f => f.id === w.floorId)?.name || w.floorId}</td>
                    <td>{w.wardName}</td>
                    <td>{w.wardType}</td>
                    <td>{w.totalRoom}</td>
                    <td>{w.totalBed}</td>
                    <td>{w.hourlyCharges}</td>
                    <td>{w.dailyCharges}</td>
                    <td>{w.isActive ? "Yes" : "No"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div> */}

      {/* Popup */}
      {showPopup && (
        <div
          className="modal show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <h3 className="p-2 m-1">Add Ward</h3>

              <div className="modal-body">
                <select
                  className="form-control mb-3"
                  id="buildingId"
                  name="buildingId"
                  value={formik.values.buildingId}
                  onChange={formik.handleChange}
                >
                  <option value="">Select Building</option>
                  {buildingdetail.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.buildingName}
                    </option>
                  ))}
                </select>

                <select
                  className="form-control mb-3"
                  id="floorId"
                  name="floorId"
                  value={formik.values.floorId}
                  onChange={formik.handleChange}
                >
                  <option value="">Select Floor</option>
                  {floordetail.map((f) => (
                    <option key={f._id} value={f._id}>
                      {f.floorName}
                    </option>
                  ))}
                </select>

                <input
                  id="wardName"
                  name="wardName"
                  type="text"
                  className="form-control mb-3"
                  placeholder="Ward Name"
                  value={formik.values.wardName}
                  onChange={formik.handleChange}
                />

                <input
                  id="wardType"
                  name="wardType"
                  type="text"
                  className="form-control mb-3"
                  placeholder="Ward Type (e.g. General, ICU)"
                  value={formik.values.wardType}
                  onChange={formik.handleChange}
                />

                <input
                  id="totalRooms"
                  name="totalRooms"
                  type="number"
                  className="form-control mb-3"
                  placeholder="Total Rooms"
                  value={formik.values.totalRooms}
                  onChange={formik.handleChange}
                />

                <input
                  id="totalBeds"
                  name="totalBeds"
                  type="number"
                  required
                  className="form-control mb-3"
                  placeholder="Total Beds"
                  value={formik.values.totalBeds}
                  onChange={formik.handleChange}
                />

                <input
                  id="hourlyCharge"
                  name="hourlyCharge"
                  type="number"
                  className="form-control mb-3"
                  placeholder="Hourly Charges"
                  value={formik.values.hourlyCharge}
                  onChange={formik.handleChange}
                />

                <input
                  id="dailyCharge"
                  name="dailyCharge"
                  type="number"
                  className="form-control mb-3"
                  placeholder="Daily Charges"
                  value={formik.values.dailyCharge}
                  onChange={formik.handleChange}
                />

                <div className="mb-3">
                  <label className="d-flex align-items-center">
                    <Checkbox
                      inputId="isActive"
                      checked={formik.values.isActive}
                      // PrimeReact checkbox returns e.checked
                      onChange={(e) => formik.setFieldValue("isActive", e.checked)}
                    />
                    <span className="ms-2">isActive</span>
                  </label>
                </div>

                <input
                  id="notes"
                  name="notes"
                  type="text"
                  className="form-control mb-3"
                  placeholder="Notes"
                  value={formik.values.notes}
                  onChange={formik.handleChange}
                />
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleSave}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddWard;
