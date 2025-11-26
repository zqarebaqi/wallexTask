'use client';

import { Box, Typography } from '@mui/material';
import type { Message } from '@/lib/chatApi';

type MessageBubbleProps = {
  message: Message;
};

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isDoctor = message.from === 'doctor';

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: isDoctor ? 'flex-end' : 'flex-start',
      }}
    >
      <Box
        sx={{
          maxWidth: '70%',
          borderRadius: 2,
          px: 1.5,
          py: 1,
          bgcolor: isDoctor ? '#1976d2' : '#fff',
          color: isDoctor ? '#fff' : 'inherit',
          boxShadow: 1,
        }}
      >
        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
          {message.text}
        </Typography>
        <Typography
          variant="caption"
          sx={{ display: 'block', mt: 0.5, opacity: 0.7, textAlign: 'left' }}
        >
          {new Date(message.createdAt).toLocaleTimeString('fa-IR', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Typography>
      </Box>
    </Box>
  );
}
