import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Checkbox } from "primereact/checkbox";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import{Roomdata}from "../Services/RoomCreateApi"
import{getBuildingdata} from "../Services/FloorApi"
import{getFloordata} from "../Services/WardCreateApi"
import {getWarddata} from "../Services/RoomCreateApi"

function AddRoom() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showPopup, setShowPopup] = useState(false);
     const[buildingdetail,setbuildingDetail]=useState([]);
     const[floordetail,setfloorDetail]=useState([]);
     const[warddetail,setWardDetail]=useState([]);

  // Example lists (replace with your API data)
  // const buildingList = [
  //   { id: "692ef3218fce347b4ccb99f1", name: "Building A" },
    
  // ];
  // const floorList = [
  //   { id: "693064c2f6e6dc49c438aafe", name: "Ground Floor" },
    
  // ];


 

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
      wardId: warddetail[0]?._id || "",
      roomNumber: "",
      totalBeds: "",
      isActive: false,
      notes: "",
    },
    onSubmit: async (values, { resetForm }) => {
      console.log("Room submitted:", values);

      try {
        const RoomDetail = await Roomdata(values);
        toast.success(RoomDetail.data.message);
      } catch (error) {
        toast.error("Something went wrongs!");
        console.log(error);
      }

      // close popup and reset form
      setShowPopup(false);
      resetForm({
        values: {
          buildingId: buildingdetail[0]?._id || "",
          floorId: floordetail[0]?._id || "",
          wardId: warddetail[0]?._id || "",
          roomNumber: "",
          totalBeds: "",
          isActive: false,
          notes: "",
        },
      });

      // navigate back to parent route (same as floor behaviour)
      navigate("/ManageBed");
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

      useEffect(() => {
      getWarddata()
        .then((res) => {
          setWardDetail(res.data);
          console.log("floor data coming:", res);
        })
        .catch((err) => {
          console.error("Error fetching patient:", err);
        });
    }, []);

  const handleCancel = () => {
    setShowPopup(false);
    navigate("/ManageBed");
  };

  const handleSave = () => {
    // trigger formik submit
    formik.submitForm();
  };

  return (
    <>
      {showPopup && (
        <div
          className="modal show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <h3 className="p-2 m-1">Add Room</h3>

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

                <select
                  className="form-control mb-3"
                  id="wardId"
                  name="wardId"
                  value={formik.values.wardId}
                  onChange={formik.handleChange}
                >
                  <option value="">Select Ward</option>
                  {warddetail.map((w) => (
                    <option key={w._id} value={w._id}>
                      {w.wardName}
                    </option>
                  ))}
                </select>

                <input
                  id="roomNumber"
                  name="roomNumber"
                  type="text"
                  className="form-control mb-3"
                  placeholder="Room Number"
                  value={formik.values.roomNumber}
                  onChange={formik.handleChange}
                />

                <input
                  id="totalBeds"
                  name="totalBeds"
                  type="number"
                  className="form-control mb-3"
                  placeholder="Total Bed"
                  value={formik.values.totalBeds}
                  onChange={formik.handleChange}
                />

                <div className="mb-3">
                  <label className="d-flex align-items-center">
                    <Checkbox
                      inputId="isActive"
                      checked={formik.values.isActive}
                      onChange={(e) =>
                        formik.setFieldValue("isActive", e.checked)
                      }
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
    </>
  );
}

export default AddRoom;
