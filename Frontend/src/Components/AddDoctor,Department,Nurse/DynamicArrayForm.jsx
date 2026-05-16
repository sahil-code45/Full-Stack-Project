import React from "react";
import { Field, FieldArray, getIn } from "formik";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";

const Input = ({ field, form, placeholder }) => {
  const errorMessage = getIn(form.errors, field.name);
  return (
    <div className="input-wrapper">
      <input {...field} placeholder={placeholder} className="input-box" />
      {errorMessage && <div className="error-text">{errorMessage}</div>}
    </div>
  );
};

function DynamicArrayForm({
  values,
  arrayName,
  fieldName,
  placeholder,
  label,

  // 🔥 NEW PROPS
  showDropdown = false,
  dropdownOptions = [],
  dropdownLabel,
  dropdownValue,
  dropdownOptionLabel,
  dropdownOptionValue,
  onDropdownChange,
}) {
  return (
    <FieldArray name={arrayName}>
      {({ remove, push }) => (
        <>
          <div className="row d-flex justify-content-between">
            <div className="col-lg-2">
              <Button
                type="button"
                severity="success"
                onClick={() =>
                  push({
                    [fieldName]: "",
                    ...(showDropdown && { Department: "" }),
                  })
                }
              >
                + Add
              </Button>
            </div>
          </div>

          <table className="custom-table">
            <thead>
              <tr>
                <th>{label}</th>
                {showDropdown && <th>{dropdownLabel}</th>}
                <th>Remove</th>
              </tr>
            </thead>

            <tbody>
              {values[arrayName].map((_, index) => (
                <tr key={index}>
                  <td>
                    <Field
                      name={`${arrayName}[${index}].${fieldName}`}
                      component={Input}
                      placeholder={placeholder}
                    />
                  </td>

                  {showDropdown && (
                    <td>
                      <Dropdown
                        value={dropdownValue(index)}
                        options={dropdownOptions}
                        optionLabel={dropdownOptionLabel}
                        optionValue={dropdownOptionValue}
                        placeholder={dropdownLabel}
                        className="w-100"
                        onChange={(e) =>
                          onDropdownChange(index, e.value)
                        }
                      />
                    </td>
                  )}

                  <td>
                    <i
                      className="pi pi-trash text-danger"
                      onClick={() => remove(index)}
                      style={{ cursor: "pointer" }}
                    ></i>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </FieldArray>
  );
}

export default DynamicArrayForm;
