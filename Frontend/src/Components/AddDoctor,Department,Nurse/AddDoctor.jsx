import React from "react";
import { Formik, Form } from "formik";
import { Button } from "primereact/button";
import DynamicArrayForm from "./DynamicArrayForm";
import { toast } from "react-toastify";

function AddDoctor() {

    const departments=[{_id:1,Name:"Medicine"},{_id:2,Name:"CTC"},{_id:3,Name:"X-ray"}]
  
  return (
    <div className="container-fluid">
      <h2 className="title text-center mt-5">Add Doctors</h2>

      <Formik
    initialValues={{
    Doctors: [{ Name: "", Department: "" }],
  }}
  onSubmit={(values) => {
    console.log(values);
    toast.success("Doctors Added");
  }}
>
  {({ values, setFieldValue }) => (
    <Form className="form-container">
      <DynamicArrayForm
        values={values}
        arrayName="Doctors"
        fieldName="Name"
        placeholder="Enter Doctor Name"
        label="Doctors"

        // 🔥 Dropdown config
        showDropdown={true}
        dropdownLabel="Select Department"
        dropdownOptions={departments}
        dropdownOptionLabel="Name"
        dropdownOptionValue="_id"
        dropdownValue={(index) =>
          values.Doctors[index].Department
        }
        onDropdownChange={(index, value) =>
          setFieldValue(
            `Doctors[${index}].Department`,
            value
          )
        }
      />
             <div className="submit-row">
                   <Button type="submit" severity="info">
                    Submit
                   </Button>
                </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default AddDoctor;


