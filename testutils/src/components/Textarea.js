import React, { useState } from "react";

export default function Textarea(props) {
  const [text,setText] = useState("");
  const handleChange = (event)=>{
    setText(event.target.value);
  }
  const ConvertToUppercase = ()=>{
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("success","Convert to Uppercase")

  }
  const convertToLowercase = ()=>{
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("success","Convert to lowercase")
  }
  const clearText = ()=>{
    setText("");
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
        <button type="button" className="btn btn-primary my-3 mx-3" onClick={clearText}>Clear Text</button>
      </div>
      <div>
        <h2>Preview</h2>
        <p>{text}</p>
        <h2>Count</h2>
        <p>{text.split(" ").length} and {text.length}</p>
      </div>
    </>
  );
}
