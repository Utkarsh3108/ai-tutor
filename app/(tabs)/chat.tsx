import React, { useState, useCallback, useEffect } from "react";
import { GiftedChat, IMessage } from "react-native-gifted-chat";
import axios from "axios";

interface ChatMessageResponse {
  reply: string;
  history: { user: string; bot: string }[];
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const userId = "u123";
  const chapterId = "u123_ch1";

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: "Hi! Upload a chapter and start learning 🚀",
        createdAt: new Date(),
        user: { _id: 2, name: "Tutor Bot" },
      },
    ]);
  }, []);

  const onSend = useCallback(async (newMessages: IMessage[] = []) => {
    setMessages((previousMessages) =>
      GiftedChat.append(previousMessages, newMessages)
    );

    const userMessage = newMessages[0].text;

    try {
      const res = await axios.post<ChatMessageResponse>(
        "http://YOUR_PC_IP:8000/chat",
        {
          user_id: userId,
          chapter_id: chapterId,
          message: userMessage,
        }
      );

      const botMessage: IMessage = {
        _id: Math.random().toString(),
        text: res.data.reply,
        createdAt: new Date(),
        user: { _id: 2, name: "Tutor Bot" },
      };

      setMessages((previousMessages) =>
        GiftedChat.append(previousMessages, [botMessage])
      );
    } catch (err) {
      console.error(err);
    }
  }, []);

  return (
    <GiftedChat
      messages={messages}
      onSend={(newMessages) => onSend(newMessages)}
      user={{ _id: 1, name: "You" }}
    />
  );
}
