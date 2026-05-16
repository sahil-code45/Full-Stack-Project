import React, {  useState } from "react";
import { useNavigate } from 'react-router-dom';

function ManageBed() {

    const navigate = useNavigate()
    
    const handleNavigation = () => {
        // Navigate to the '/about' route
        navigate('/AddWard');
         navigate('/Addfloor');
          navigate('/Addroom');
           navigate('/Addbed');
      }
    
      const [showPopup, setShowPopup] = useState(false);
      const [mode, setMode] = useState(""); // floor | ward | room
      const [inputValue, setInputValue] = useState([]);
      const [selectedWard, setSelectedWard] = useState("");
    
      const openPopup = (type) => {
        setMode(type);
        setInputValue("");
        setSelectedWard("");
        setShowPopup(true);
      };
    
      const handleSave = () => {
        if (mode === "ward") {
          console.log("Saving Ward:", selectedWard, inputValue);
        } else if (mode === "floor") {
          console.log("Saving Floor:", inputValue);
        } else if (mode === "room") {
          console.log("Saving Room:", inputValue);
        } else if (mode === "bed") {
          console.log("Saving Bed:", inputValue);
        }
        setShowPopup(false);
      };
    

  return (
    <>
    
        <div className="flex gap-2" style={{marginTop:"70px"}}>
          <button
      onClick={() => navigate("/ManageBed/Addfloor", { state: { openPopup: true } })}
      className="px-3 py-2 bg-blue-600 text-white rounded"
    >
      + Add Floor
    </button>
 <button
      onClick={() => navigate("/ManageBed/AddWard", { state: { openPopup: true } })}
      className="px-3 py-2 bg-blue-600 text-white rounded"
    >
      + Add Ward
    </button>

          <button
      onClick={() => navigate("/ManageBed/Addroom", { state: { openPopup: true } })}
      className="px-3 py-2 bg-blue-600 text-white rounded"
    >
      + Add Room
    </button>

           <button
      onClick={() => navigate("/ManageBed/Addbed", { state: { openPopup: true } })}
      className="px-3 py-2 bg-blue-600 text-white rounded"
    >
      + Add Bed
    </button>
    </div>
    
    </>
  )
}

export default ManageBed