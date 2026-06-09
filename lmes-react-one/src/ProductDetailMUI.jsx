import * as React from "react";
import Typography from "@mui/material/Typography";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Rating from "@mui/material/Rating";
import { Box, Button } from "@mui/material";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import ShirtOne from "./assets/ShirtModelOne.jpg";
import BasicTabs from "./TabMUI";
function ProductDetailMUI() {
  const [value, setValue] = React.useState(2);
  return (
    <div>
      <div style={{ display: "flex", gap: 20 }}>
        <img src={ShirtOne} height="500vh" width=""></img>
        <div style={{ textAlign: "left" }}>
          <Breadcrumbs aria-label="breadcrumb">
            <Link underline="hover" color="inherit" href="/">
              MUI
            </Link>
            <Link
              underline="hover"
              color="inherit"
              href="/material-ui/getting-started/installation/"
            >
              Core
            </Link>
            <Typography sx={{ color: "text.primary" }}>Breadcrumbs</Typography>
          </Breadcrumbs>
          <Typography variant="h2" sx={{ mt: 3, mb: 3 }}>
            Plain White Shirt
          </Typography>
          <Box sx={{ display: "flex", gap: "2", alignItems: "left", mb: 3 }}>
            <Rating name="simple-controlled" value={2.5} />
            <Typography>(15)</Typography>
          </Box>
          <Box sx={{ display: "flex", gap: "2", alignItems: "left", mb: 3 }}>
            <Typography
              variant="h4"
              sx={{ fontWeight: "light", textDecoration: "line-through" }}
            >
              $69.00
            </Typography>

            <Typography variant="h4">$59.00</Typography>
          </Box>
          <Box sx={{ mb: 3 }}>
            <Typography variant="p" sx={{ fontSize: "0.750rem" }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Blanditiis voluptatem rem sequi quae minima numquam itaque hic! In
              non provident quod cum laboriosam, repellendus quaerat at dolorum.
              Dicta, sequi impedit.
            </Typography>
          </Box>
          <Select
            sx={{ display: "block", width: "200px", mb: 3 }}
            value={1}
            labelId="demo-simple-select-label"
            id="demo-simple-select"
          >
            <MenuItem value={1}>Select Size</MenuItem>
            <MenuItem value={10}>XL</MenuItem>
            <MenuItem value={20}>Large</MenuItem>
            <MenuItem value={30}>Medium</MenuItem>
            <MenuItem value={30}>Small</MenuItem>
          </Select>
          <Button
            sx={{ display: "block", padding: "12px", width: "200px" }}
            variant="contained"
          >
            Add to Chart
          </Button>
        </div>
      </div>
      <BasicTabs />
    </div>
  );
}

export default ProductDetailMUI;
