export type Conversation = {
  id: string;
  name: string;
  lastMessage: string;
  unread: boolean;
  lastTime: string;
};

export type Message = {
  id: string;
  from: "doctor" | "patient";
  text: string;
  createdAt: string;
};

const fakeConversations: Conversation[] = [
  {
    id: "1",
    name: "Sorour Heidari",
    lastMessage: "پس دستتون ممنون ازتون ❤️ خدا قوت",
    unread: true,
    lastTime: "14:32",
  },
  {
    id: "2",
    name: "سامان صمدی نژاد",
    lastMessage: "نتیجه آزمایش رو هم ارسال کردم...",
    unread: false,
    lastTime: "13:10",
  },
];

const fakeMessages: Record<string, Message[]> = {
  "1": [
    {
      id: "m1",
      from: "patient",
      text: "سلام وقت بخیر دکتر، چند وقتی بود دل‌درد داشتم...",
      createdAt: "2023-09-07T10:25:00Z",
    },
    {
      id: "m2",
      from: "doctor",
      text: "سلام، لطفاً بفرمایید درد بیشتر سمت راست هست یا چپ؟",
      createdAt: "2023-09-07T10:40:00Z",
    },
  ],
  "2": [
    {
      id: "m3",
      from: "patient",
      text: "سلام دکتر، جواب آزمایش رو براتون فرستادم...",
      createdAt: "2023-09-07T11:10:00Z",
    },
  ],
};

export async function getConversations(): Promise<Conversation[]> {
  await new Promise((res) => setTimeout(res, 400));
  return fakeConversations;
}

export async function getMessages(conversationId: string): Promise<Message[]> {
  await new Promise((res) => setTimeout(res, 400));
  return fakeMessages[conversationId] || [];
}

export async function sendMessage(
  conversationId: string,
  text: string,
): Promise<Message> {
  await new Promise((res) => setTimeout(res, 300));
  const newMsg: Message = {
    id: String(Date.now()),
    from: "doctor",
    text,
    createdAt: new Date().toISOString(),
  };
  if (!fakeMessages[conversationId]) fakeMessages[conversationId] = [];
  fakeMessages[conversationId].push(newMsg);
  return newMsg;
}
