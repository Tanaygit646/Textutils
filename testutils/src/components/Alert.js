import React, { useEffect, useState } from "react";

export default function Alert(props) {
    const [visible,setVisible] = useState(false)
    useEffect(()=>{
        if(props.alert){
            setVisible(true)
        }else{
           const timer= setTimeout(() => {
                setVisible(false)
            }, 2000);
            return ()=>clearTimeout(timer)
        }
    },[props.alert])
    if (!visible || !props.alert) return null;

    return (
    <div>
      <div class={`alert alert-${props.alert.type}`} role="alert">
            <strong>{props.alert.type}:{props.alert.msg}</strong>
      </div>
    </div>
  );
}
