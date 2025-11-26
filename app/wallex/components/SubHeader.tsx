import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import Image from "next/image";
import SubToggleButton from "./SubToggleButton";
const SubHeader = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100vw",
        px: 10,
        py: 6,

      }}
    >
      <Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 4,
          }}
        >
          <Image src="/BTC.svg" width={30} height={30} alt="logo of Btc" />
          <Box>
            <Typography>TMN / BTC </Typography>
            <Typography>تومان / بیت کوین </Typography>
          </Box>
          <Box>
            <Typography color="#009688">10,080,810,022 </Typography>
            <Typography variant="caption" sx={{ direction: "rtl" }}>
              88,039.70 USDT
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption">تغییرات 24h </Typography>
            <Typography> 1.07%+</Typography>
          </Box>
          <Box>
            <Typography variant="caption">بالا ترین قیمت ۲۴h </Typography>
            <Typography>10,210,222,235</Typography>
          </Box>
          <Box>
            <Typography variant="caption">حجم معامله‌ 24h (BTC) </Typography>
            <Typography>10,210,222,235</Typography>
          </Box>
          <Box>
            <Typography variant="caption">قیمت شاخص (TMN) </Typography>
            <Typography fontSize={16}>10,046,560,043</Typography>
          </Box>
        </Box>
      </Box>

      <Box>
        <SubToggleButton/>
      </Box>
    </Box>
  );
};

export default SubHeader;
