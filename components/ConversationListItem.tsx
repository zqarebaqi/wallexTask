'use client';

import {
  Avatar,
  Badge,
  Box,
  Divider,
  ListItemButton,
  ListItemAvatar,
  ListItemText,
  Typography,
} from '@mui/material';
import { Conversation } from '@/lib/chatApi';
import { useChat } from '@/context/ChatContext';

type ConversationListItemProps = {
  conversation: Conversation;
};

export default function ConversationListItem({
  conversation,
}: ConversationListItemProps) {
  const { selectedConversationId, setSelectedConversationId } = useChat();

  const isSelected = selectedConversationId === conversation.id;

  const handleClick = () => {
    setSelectedConversationId(conversation.id);
  };

  return (
    <>
      <ListItemButton
        selected={isSelected}
        onClick={handleClick}
        sx={{
          alignItems: 'flex-start',
          py: 1.5,
        }}
      >
        <ListItemAvatar>
          <Badge
            color="error"
            variant="dot"
            invisible={!conversation.unread}
            overlap="circular"
          >
            <Avatar sx={{ width: 32, height: 32 }}>
              {/* مثلاً حرف اول اسم */}
              {conversation.name?.[0]}
            </Avatar>
          </Badge>
        </ListItemAvatar>

        <ListItemText
          primary={
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 0.5,
              }}
            >
              <Typography variant="subtitle2" fontWeight={600}>
                {conversation.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {conversation.lastTime}
              </Typography>
            </Box>
          }
          secondary={
            <Typography variant="body2" color="text.secondary" noWrap>
              {conversation.lastMessage}
            </Typography>
          }
        />
      </ListItemButton>

      <Divider component="li" />
    </>
  );
}
