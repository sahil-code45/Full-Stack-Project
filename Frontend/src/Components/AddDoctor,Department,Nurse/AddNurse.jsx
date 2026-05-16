import React from "react";
import { Formik, Form } from "formik";
import { Button } from "primereact/button";
import DynamicArrayForm from "./DynamicArrayForm";
import { toast } from "react-toastify";
import Nurse from "../Nurse";

function AddNurse() {
  return (
    <div className="container-fluid">
      <h2 className="title text-center mt-5">Add Nurses</h2>

      <Formik
        initialValues={{
          Nurse: [{ Name: "" }],
        }}
        onSubmit={async (values) => {
          console.log("Nurse Data:", values);
          toast.success("Nurse Added");
        }}
      >
        {({ values }) => (
          <Form className="form-container">  
            <DynamicArrayForm
              values={values}
              arrayName="Nurse"
              fieldName="Name"
              placeholder="Enter Nurse Name"
              label="Nurse"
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

export default AddNurse;
