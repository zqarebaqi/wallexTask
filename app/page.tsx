import ChatLayout from "@/components/ChatLayout";
import { Box } from "@mui/material";
import { ChatProvider } from "@/context/ChatContext";
export default function HomePage() {
  return (
    <ChatProvider>
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "#e5e5e5",
          p: 2,
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 1200,
            height: "80vh",
            maxHeight: 800,
            borderRadius: 2,
            boxShadow: 3,
            overflow: "hidden",
            bgcolor: "#fff",
          }}
        >
          <ChatLayout />
        </Box>
      </Box>
    </ChatProvider>
  );
}
