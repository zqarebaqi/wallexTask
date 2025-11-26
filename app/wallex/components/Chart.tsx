import { Box } from "@mui/material";
const Chart = () => {
  return (
    <Box
      mx={1}
      sx={{
        border: 1,
        borderColor: "divider",
        height: "calc(100vh - 300px)",
        backgroundImage: `url("/chart.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    ></Box>
  );
};

export default Chart;
