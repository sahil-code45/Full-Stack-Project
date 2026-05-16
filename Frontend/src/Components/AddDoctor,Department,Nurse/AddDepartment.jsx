// import React, { useEffect, useState } from "react";
// import { Field, FieldArray, Formik, Form, getIn } from "formik";
// import { Button } from "primereact/button";
// import "../../../css/servise.css";
// import { toast } from "react-toastify";

// function AddDepartment() {
//       const [heading, setHeading] = useState();

//       const Input = ({ field, form, placeholder }) => {
//         const errorMessage = getIn(form.errors, field.name);
//         return (
//           <div className="input-wrapper">
//             <input {...field} placeholder={placeholder} className="input-box" />
//             {errorMessage && <div className="error-text">{errorMessage}</div>}
//           </div>
//         );
//       };
//   return (
//      <>
//          {/* dynamic show form by URL (Params) */}
   
//          <div className="container-fluid">
//            <div className="text-center">
//              <h2 className="title" style={{ marginTop: "100px" }}>
//                {heading} Add Department Form
//              </h2>
//            </div>
//            <Formik
//              // enableReinitialize
//              initialValues={{
              
//                Department: [
//                  {
//                    AddDepartment: "",
//                 //    Amount: 0,
//                 //    Discount: 0,
//                 //    Totalamount: 0,
//                  },
//                ],
//              }}
//             //  validationSchema={validationSchema}
//              onSubmit={async (values, { resetForm }) => {
//                console.log(values);
   
//                try {
//                  const ourresponse = await Servicebill(values);
//                  toast.success(ourresponse.data.message);
//                  resetForm();
   
//                  console.log("Final Submitted Data:", values);
//                } catch (error) {
//                  toast.error(error.response.data.message);
//                  console.log("errordata", error);
//                  resetForm();
//                }
//              }}
//            >
//              {({ values, handleSubmit }) => (
//                <Form
//                  onSubmit={handleSubmit}
//                  className="form-container"
//                  style={{ margin: "100px" }}
//                >
//                  <FieldArray name="Department">
//                    {({ remove, push }) => (
//                      <div>
//                        <div className="row d-flex justify-content-between">
                        
   
//                          <div className="col-lg-2">
//                            <Button
//                              type="button"
//                              severity="success"
//                              onClick={() =>
//                                push({
//                                  AddDepartment: "",
//                                 //  Amount: 0,
//                                 //  Discount: 0,
//                                 //  Totalamount: 0,
//                                })
//                              }
//                            >
//                              + Add
//                            </Button>
//                          </div>
//                        </div>
//                        <table className="custom-table">
//                          <thead>
//                            <tr>
//                              <th>Add Department <span><img src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRBqWNr1xRRWxbpYoYaAxpwgKRIHWJ5TS_58aIK4d2L_4Qizv-L7ulSNaOGc3vRrtgLabKOcFJI" alt=""  style={{width:"45px" ,height:"40px" ,borderRadius:"50%"}}/></span></th>
//                                <th>Remove</th>
//                              {/* <th>Amount</th>
//                              <th>Discount</th>
//                              <th>Total</th>
//                              <th>Action</th> */}
//                            </tr>
//                          </thead>
//                          <tbody>
//                            {values.Department.map((val, index) => (
//                              <tr key={index}>
//                                <td>
//                                  <Field
//                                    name={`Department[${index}].Name`}
//                                    component={Input}
//                                    placeholder="Enter Department"
//                                  />
//                                </td>
//                                {/* <td>
//                                  <Field
//                                    name={`service[${index}].Amount`}
//                                    component={Input}
//                                    placeholder="Enter Amount"
//                                  />
//                                </td> */}
// {/*    
//                                <td className="discount-cell">
//                                  <div className="input-with-symboldd">
//                                    <Field
//                                      name={`service[${index}].Discount`}
//                                      component={Input}
//                                      placeholder="Discount"
//                                    /> */}
//                                    {/* <span className="percent-symbol">%</span> */}
//                                  {/* </div>
//                                </td> */}
   
//                                {/* <td className="total-cell">
//                                  {
//                                    (val.Totalamount =
//                                      val.Amount -
//                                      (val.Amount * val.Discount) / 100)
//                                  }
//                                </td> */}
                               
//                                <td>
//                                  <a onClick={() => remove(index)}>
//                                    <i className="pi pi-trash text-danger"></i>
//                                  </a>
//                                </td>
//                              </tr>
//                            ))}
//                          </tbody>
//                        </table>
//                      </div>
//                    )}
//                  </FieldArray>
   
//                  <div className="submit-row">
//                    <Button type="submit" severity="info">
//                      Submit
//                    </Button>
//                  </div>
//                </Form>
//              )}
//            </Formik>
//          </div>
//        </>
//   )
// }

// export default AddDepartment




import React from "react";
import { Formik, Form } from "formik";
import { Button } from "primereact/button";
import DynamicArrayForm from "./DynamicArrayForm";
import { toast } from "react-toastify";

function AddDepartment() {
  return (
    <div className="container-fluid">
      <h2 className="title text-center mt-5">Add Department</h2>

      <Formik
        initialValues={{
          Department: [{ Name: "" }],
        }}
        onSubmit={async (values) => {
          console.log("Department Data:", values);
          toast.success("Department Added");
        }}
      >
        {({ values }) => (
          <Form className="form-container">
            <DynamicArrayForm
              values={values}
              arrayName="Department"
              fieldName="Name"
              placeholder="Enter Department Name"
              label="Department"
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

export default AddDepartment;
