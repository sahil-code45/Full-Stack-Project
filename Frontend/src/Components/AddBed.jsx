import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Checkbox } from "primereact/checkbox";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import { CreateBed } from "../Services/AddBedApi";
import { getBuildingdata } from "../Services/FloorApi";
import { getFloordata } from "../Services/WardCreateApi";
import { getWarddata } from "../Services/RoomCreateApi";
import { getRoomdata } from "../Services/AddBedApi";

function AddBed() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showPopup, setShowPopup] = useState(false);
  const [buildingdetail, setbuildingDetail] = useState([]);
  const [floordetail, setfloorDetail] = useState([]);
  const [warddetail, setWardDetail] = useState([]);
  const [roomdetail, setRoomdetail] = useState([]);
  console.log("roomdetailsssssssss",roomdetail);
  

  // Example lists (replace with your API data)
  // const buildingList = [{ id: "692ef3218fce347b4ccb99f1", name: "Building A" }];
  // const floorList = [{ id: "693064c2f6e6dc49c438aafe", name: "Ground Floor" }];
  // const wardList = [
  //   { id: "69306e18b838fa48f42b6652", name: "General Ward" },
  //   { id: "w2", name: "ICU" },
  // ];

  // const roomList = [
  //   { id: "r1", name: "Room 101" },
  //   { id: "r2", name: "Room 102" }, ]

  useEffect(() => {
    if (location.state?.openPopup) {
      setShowPopup(true);
    }
  }, [location.state]);

  // Formik
  const formik = useFormik({
    initialValues: {
      wardId: warddetail[0]?._id || "",
      floorId: floordetail[0]?._id || "",
      roomId: roomdetail[0]?._id || "",
      beds: [ 
        {
          bedNumber: "",
          status: "",
        },
      ],
      isActive: false,
      notes: "",
    },
    onSubmit: async (values, { resetForm }) => {
    
      console.log("Bed submitted:", values);

      try {
        const RoomDetail = await CreateBed(values);
        toast.success(RoomDetail.data.message);
      } catch (error) {
        toast.error("Somthing went wrong..");
        console.log(error);
         }

      // close popup and reset form
      setShowPopup(false);
      resetForm({
        values: {
          wardId: warddetail[0]?._id || "",
          floorId: floordetail[0]?._id || "",
          roomId: roomdetail[0]?._id || "",
          beds: [
            {
              bedNumber: "",
              status: "",
            },
          ],
          isActive: false,
          notes: "",
        },
      });

      // navigate back to parent route (same as room behaviour)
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
        console.log("ward data coming:", res);
      })
      .catch((err) => {
        console.error("Error fetching patient:", err);
      });
  }, []);

  useEffect(() => {
    getRoomdata()
      .then((res) => {
        setRoomdetail(res.data);
        console.log("floor data comingssssss:", res);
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
              <h3 className="p-2 m-1">Add Bed</h3>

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

                <select
                  className="form-control mb-3"
                  id="roomId"
                  name="roomId"
                  value={formik.values.roomId}
                  onChange={formik.handleChange}
                >
                  <option value="">Select Room Number</option>
                  {roomdetail.map((r) => (
                    <option key={r._id} value={r._id}>
                      {r.roomNumber}
                    </option>
                  ))}
                </select>

                {/* <input
                  id="bedLabel"
                  name="bedLabel"
                  type="text"
                  className="form-control mb-3"
                  placeholder="Add Bed"
                  value={formik.values.bedLabel}
                  onChange={formik.handleChange}
                /> */}

                <input
                  id="bedNumber"
                  name="beds[0].bedNumber"
                  type="text"
                  className="form-control mb-3"
                  placeholder="Bed Number"
                  value={formik.values.beds[0].bedNumber}
                  onChange={formik.handleChange}
                />

                <input
                  id="status"
                  name="beds[0].status"
                  type="text"
                  className="form-control mb-3"
                  placeholder="Bed Status"
                  value={formik.values.beds[0].status}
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

export default AddBed;
