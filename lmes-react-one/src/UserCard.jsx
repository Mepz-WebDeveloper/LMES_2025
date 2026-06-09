import { useState } from "react";

function UserCard({ name, age, work, salary }) {
  let [isLoggedin, setIsLoggedin] = useState(true);
  function onButtonClick() {
    let message = isLoggedin ? "ONLINE" : "OFFLINE";
    alert(name + " is " + message);
    setIsLoggedin(!isLoggedin);
  }

  return (
    <>
      <label>Name:{name}</label>
      <label>Age:{age}</label>
      <label>Designation:{work}</label>
      <label>Salary:{salary}</label>
      <label>Status:{isLoggedin ? "ONLINE" : "OFFLINE"}</label>
      <button onClick={onButtonClick}>User Name</button>
    </>
  );
}

export default UserCard;
