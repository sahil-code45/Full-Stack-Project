import React from 'react'

function InputDialogbox() {
  return (
    <div>InputDialogbox</div>
  )
}

export default InputDialogbox





 {showAssign && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded shadow-lg w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Assign Patient to Bed</h2>
              <button
                onClick={() => setShowAssign(false)}
                className="text-gray-600"
              >
                Close
              </button>
            </div>

            <Formik
              initialValues={{
                bedId: editing ? editing._id : "",
                name: detail?.name || "",
                age: detail?.age || "",

                patientUHID: "",

                hourlyCharge: "",
                totalCharge: totalCharge,
              }}
              validationSchema={assignSchema}
              onSubmit={async (values, { setSubmitting, resetForm }) => {
                console.log("valuesssssssssby", values);

                try {
                  // First API call: assign the patient (name, age) to the bed
                  await axios.post(`${API}/beds/${values.bedId}/assign`, {
                    name: values.name,
                    age: values.age ? Number(values.age) : null,
                  });
                  setAssignedBedId(values.bedId);

                  // Second API call: update the same bed with patientId and hourlyCharge
                  // await axios.put(`${API}/beds/${values.bedId}/assign`,{
                  //   patientId: values.patientId,
                  //   hourlyCharge: values.hourlyCharge,
                  // });

                  await axios.put(`${API}/beds/${values.bedId}/assign`, {
                    patientUHID: Uhid,
                    hourlyCharge: values.hourlyCharge,
                    totalCharge: values.totalCharge,
                  });

                  //  await axios.put(`${API}/beds/assign/${bedId}`, { patientId },
                  //       {
                  //                 patientId: values.patientId,
                  //                 hourlyCharge: values.hourlyCharge,
                  //               });

                  //                 const assignBed = async (bedId, patientId) => {
                  //   await axios.put(`${API}/beds/assign/${bedId}`, { patientId });
                  //   fetchBeds();  // refresh beds list
                  // };

                  setSubmitting(false);
                  await fetchBeds();
                  setShowAssign(false);
                  setMessage(`Assigned ${values.name} to ${values.bedId}`);
                  setTimeout(() => setMessage(null), 1500);
                  resetForm();
                } catch (error) {
                  setSubmitting(false);
                  // Handle error
                }
              }}
            >
              {({ values, handleChange, setFieldValue, errors, touched }) => (
                <Form className="grid grid-cols-1 gap-3">
                  <label className="block text-sm">Select Bed</label>
                  <Field
                    as="select"
                    name="bedId"
                    className="w-full p-2 border rounded"
                  >
                    <option value="">-- choose bed --</option>

                    {beds
                      .filter(
                        (b) =>
                          b.status === "available" || b.status === "maintenance"
                      )
                      .map((b) => (
                        <option key={b._id} value={b._id}>
                          {/* Display bedNumber (b.id), but send _id */}
                          {b.id} (F{b.floor} • Ward {b.ward}) — {b.type} —{" "}
                          {b.status}
                        </option>
                      ))}
                  </Field>

                  {errors.bedId && touched.bedId && (
                    <div className="text-xs text-red-600">{errors.bedId}</div>
                  )}

                  <label className="block text-sm">Patient Name</label>
                  <Field name="name" className="w-full p-2 border rounded" />
                  {errors.name && touched.name && (
                    <div className="text-xs text-red-600">{errors.name}</div>
                  )}

                  <label className="block text-sm">
                    Patient Age (optional)
                  </label>
                  <Field name="age" className="w-full p-2 border rounded" />
                  {/* <label className="block text-sm">Bed Charges:</label>
                  <Field
                    name="hourlyCharge"
                    type="number"
                    placeholder="Hourly Charge"
                    className="input"
                  /> */}

                  <div className="flex justify-end gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => setShowAssign(false)}
                      className="px-3 py-2 border rounded"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-2 bg-green-600 text-white rounded"
                    >
                      Assign
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}