'use client';

import { Box } from '@mui/material';
import ChatSidebar from './ChatSidebar';
import ChatWindow from './ChatWindow';

export default function ChatLayout() {
  return (
    <Box sx={{ height: '100%', display: 'flex', bgcolor: '#f5f5f5' }}>
      <ChatSidebar />
      <ChatWindow />
    </Box>
  );
}
