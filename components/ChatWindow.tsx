"use client";

import {
  Box,
  Typography,
  IconButton,
  Stack,
  TextField,
  Button,
} from "@mui/material";
import PhoneEnabledIcon from "@mui/icons-material/PhoneEnabled";
import VideoCallIcon from "@mui/icons-material/VideoCall";
import SendIcon from "@mui/icons-material/Send";

import { useChat } from "@/context/ChatContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMessages, sendMessage, Message } from "@/lib/chatApi";
import { useState } from "react";
import MessageBubble from "./MessageBubble";

export default function ChatWindow() {
  const { selectedConversationId } = useChat();
  const queryClient = useQueryClient();
  const [text, setText] = useState("");

  const { data: messages, isLoading } = useQuery<Message[]>({
    queryKey: ["messages", selectedConversationId],
    queryFn: () => getMessages(selectedConversationId as string),
    enabled: !!selectedConversationId,
  });

  const sendMutation = useMutation({
    mutationFn: ({
      conversationId,
      text,
    }: {
      conversationId: string;
      text: string;
    }) => sendMessage(conversationId, text),
    onSuccess: () => {
      setText("");
      queryClient.invalidateQueries({
        queryKey: ["messages", selectedConversationId],
      });
    },
  });

  const handleSend = () => {
    if (!text.trim() || !selectedConversationId) return;
    sendMutation.mutate({ conversationId: selectedConversationId, text });
  };

  if (!selectedConversationId) {
    return (
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "#fafafa",
        }}
      >
        <Typography color="text.secondary">
          یک گفت‌وگو را از لیست سمت راست انتخاب کنید.
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        bgcolor: "#fff",
      }}
    >
      <Box
        sx={{
          px: 2,
          py: 1.5,
          borderBottom: "1px solid #eee",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography variant="subtitle1" fontWeight={600}>
            نام بیمار ( Sorour Heidari)
          </Typography>
          <Typography variant="caption" color="text.secondary">
            سوالات پزشکی • مشاوره آنلاین
          </Typography>
        </Box>
        <Box>
          <IconButton size="small">
            <PhoneEnabledIcon fontSize="small" />
          </IconButton>
          <IconButton size="small">
            <VideoCallIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          p: 2,
          bgcolor: "#f8f8f8",
        }}
      >
        {isLoading ? (
          <Typography variant="body2">در حال بارگذاری پیام‌ها...</Typography>
        ) : (
          <Stack spacing={1.5}>
            {messages?.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
          </Stack>
        )}
      </Box>

      {/* اینپوت پایین */}
      <Box
        sx={{
          borderTop: "1px solid #eee",
          px: 2,
          py: 1,
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <TextField
          fullWidth
          size="small"
          placeholder="پیام خود را اینجا بنویسید"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <Button
          variant="contained"
          endIcon={<SendIcon />}
          onClick={handleSend}
          disabled={sendMutation.isLoading || !text.trim()}
        >
          ارسال
        </Button>
      </Box>
    </Box>
  );
}
