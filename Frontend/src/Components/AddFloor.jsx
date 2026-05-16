import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Checkbox } from "primereact/checkbox";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import { FloorData } from "../Services/FloorApi";
import { getBuildingdata } from "../Services/FloorApi";

function AddFloor() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showPopup, setShowPopup] = useState(false);
  const[buildingdetail,setbuildingDetail]=useState([]);
 
  

  // const buildingList = [
  //   { id: "692ef3218fce347b4ccb99f1", name: "Building A" },
  //   // { id: "7777777777799999999", name: "Building B" },
  //   // { id: "744444534538888888888", name: "Building C" },
  // ];

  const formik = useFormik({
    initialValues: {
      buildingId: buildingdetail[0]?._id || "",
      floorNumber: "",
      floorName: "",
      totalWards: "",
      isActive: false,
      notes: "",
    },
    onSubmit: async (values, { resetForm }) => {
      console.log("Submitting form values:", values);

      try {
        const floordetail = await FloorData(values);

        toast.success(floordetail.data.message);
      } catch (error) {
        toast.error("Something went wrongs!");
        console.log(error);
      }

      resetForm({
        values: {
          buildingId: buildingList[0]?.id || "",
          floorNumber: "",
          floorName: "",
          totalWards: "",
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
        console.log("floor data coming:", res);
      })
      .catch((err) => {
        console.error("Error fetching patient:", err);
      });
  }, []);

  useEffect(() => {
    if (location.state?.openPopup) {
      setShowPopup(true);
    }
  }, [location.state]);

  const handleSave = () => {
    formik.handleSubmit();

    setShowPopup(false);
    navigate("/ManageBed");
  };

  const handleCancel = () => {
    setShowPopup(false);
    navigate("/ManageBed");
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
              <h3 className="p-2 m-1">Add Floor</h3>

              <div className="modal-body">
                {/* Building Select */}
                <select
                  id="buildingId"
                  name="buildingId"
                  className="form-control mb-3"
                  onChange={formik.handleChange}
                  value={formik.values.buildingId}
                >
                  <option value="">Select Building</option>

                  {buildingdetail.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.buildingName}
                    </option>
                  ))}
                </select>

                <input
                  id="floorNumber"
                  name="floorNumber"
                  type="text"
                  className="form-control mb-3"
                  placeholder="Floor Number"
                  onChange={formik.handleChange}
                  value={formik.values.floorNumber}
                />

                <input
                  id="floorName"
                  name="floorName"
                  type="text"
                  className="form-control mb-3"
                  placeholder="Floor Name"
                  onChange={formik.handleChange}
                  value={formik.values.floorName}
                />

                <input
                  id="totalWards"
                  name="totalWards"
                  type="text"
                  className="form-control mb-3"
                  placeholder="Total Wards"
                  onChange={formik.handleChange}
                  value={formik.values.totalWards}
                />

                <div className="col-md-4">
                  <label>
                    <Checkbox
                      id="isActive"
                      onChange={(e) =>
                        formik.setFieldValue("isActive", e.checked)
                      }
                      checked={formik.values.isActive}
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
                  onChange={formik.handleChange}
                  value={formik.values.notes}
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

export default AddFloor;
