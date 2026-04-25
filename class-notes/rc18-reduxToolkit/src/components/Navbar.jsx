import React from "react";
import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { kullaniciSil } from "../features/yetkiSlice";


const Navbar = () => {
const {email}=useSelector((state)=>state.yetkiSlice)

const dispatch=useDispatch()
const navigate=useNavigate()

const cikis=()=>{

dispatch(kullaniciSil())

navigate("/login")

}
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="secondary">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Clarusway News
          </Typography>

          {email ? (
            <Button onClick={cikis} color="inherit">
              LOGOUT
            </Button>
          ) : (
            <Button color="inherit">Sign Up</Button>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
