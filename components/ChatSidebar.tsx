"use client";

import { Box, Typography, List } from "@mui/material";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import { useQuery } from "@tanstack/react-query";
import { getConversations, Conversation } from "@/lib/chatApi";
import ConversationListItem from "./ConversationListItem";

export default function ChatSidebar() {
  const { data, isLoading } = useQuery<Conversation[]>({
    queryKey: ["conversations"],
    queryFn: getConversations,
  });

  return (
    <Box
      sx={{
        width: 320,
        borderLeft: "1px solid #ddd",
        bgcolor: "#fff",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          px: 2,
          py: 1.5,
          borderBottom: "1px solid #eee",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <ChatBubbleOutlineIcon />
        <Typography variant="subtitle1" fontWeight={600}>
          سوالات پزشکی
        </Typography>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {isLoading && (
          <Typography sx={{ p: 2 }} variant="body2">
            در حال بارگذاری...
          </Typography>
        )}

        <List disablePadding>
          {data?.map((conv) => (
            <ConversationListItem key={conv.id} conversation={conv} />
          ))}
        </List>
      </Box>
    </Box>
  );
}
