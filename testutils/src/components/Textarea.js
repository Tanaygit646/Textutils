import React, { useState } from "react";

export default function Textarea() {
  const [text,setText] = useState("");
  const handleChange = (event)=>{
    setText(event.target.value);
  }
  const ConvertToUppercase = ()=>{
    let newText = text.toUpperCase();
    setText(newText);
  }
  const convertToLowercase = ()=>{
    let newText = text.toLowerCase();
    setText(newText);
  }
  return (
    <>
      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label">
          Example textarea
        </label>
        <textarea
          className="form-control"
          id="exampleFormControlTextarea1"
          rows="8"
          onChange={handleChange}
          value={text}
        ></textarea>
        <button type="button" className="btn btn-primary my-3 mx-3" onClick={ConvertToUppercase}>Convert to Uppercase</button>
        <button type="button" className="btn btn-primary my-3 mx-3" onClick={convertToLowercase}>Convert to Lowercase</button>
        <button type="button" className="btn btn-primary my-3 mx-3">Clear Text</button>
        <button type="button" className="btn btn-primary my-3 mx-3">Word Count</button>
        <button type="button" className="btn btn-primary my-3 mx-3">Character Count</button>
      </div>
    </>
  );
}
