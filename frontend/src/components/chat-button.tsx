"use client";

import { Button } from "@/components/ui/button";

const FIXED_WIDTH = 600;
const FIXED_HEIGHT = 800;

export function ChatButton() {
  const openChat = () => {
    const left = (window.screen.width - FIXED_WIDTH) / 2;
    const top = (window.screen.height - FIXED_HEIGHT) / 2;

    window.open(
      "/chat",
      "whereissue-chat",
      `width=${FIXED_WIDTH},height=${FIXED_HEIGHT},left=${left},top=${top},resizable=yes,scrollbars=no,menubar=no,toolbar=no,location=no,status=no`,
    );
  };

  return (
    <Button variant="outline" onClick={openChat}>
      채팅하기
    </Button>
  );
}
