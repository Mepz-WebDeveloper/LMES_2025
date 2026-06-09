import { Box, CircularProgress } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styled from "styled-components";
import { LoginContext } from "./Context/LoginContext";
import { MailContext } from "./Context/MailContext";
import { useDispatch, useSelector } from "react-redux";
import { decrease, increase } from "./Redux/reducer";
function PortalComponent({ children }) {
  const portalDiv = document.getElementById("portal");
  if (!portalDiv) return null;
  return createPortal(children, portalDiv);
}
function Counter() {
  const { isLoggedIn, userName } = useContext(LoginContext);
  console.log(isLoggedIn);
  //const { count, setCount } = useContext(MailContext);
  const [loading, setLoading] = useState(false);
  // useSelector((store)=> store.counter.count())
  const count = useSelector((store) => store.counter.count);
  const dispatch = useDispatch();
  useEffect(() => {
    console.log("Mounting");
  }, []);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, [count]);
  useEffect(() => {
    return () => {
      console.log("unMounting");
    };
  }, []);
  const Button = styled.button`
    color: red;
    background-color: yellow;
    border: none;
  `;
  // let warning = (
  //   <Box style={{ height: "100px" }}>
  //     You have increamented as much as you can now stop increamenting
  //   </Box>
  // );
  if (count > 3) {
    return new Error("Something went wrong");
  }
  return (
    <>
      {count == 3 && (
        <PortalComponent>
          <div
            style={{
              height: "200px",
              background: "linear-gradient(45deg, yellow, orange)",
              border: "8px solid darkred",
              padding: "30px",
              color: "darkblue",
              fontSize: "24px",
              fontWeight: "bold",
              margin: "10px 0",
            }}
          >
            Warning Message : We have added portal Successfully
          </div>
        </PortalComponent>
      )}
      <label>Welcome {userName}</label>
      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",

          alignItems: "center",
        }}
      >
        <Button onClick={() => dispatch(increase())}>+</Button>
        {loading ? <CircularProgress color="Black" /> : <label>{count}</label>}
        <Button onClick={() => dispatch(decrease())}>-</Button>
      </div>
    </>
  );
}

export default Counter;
