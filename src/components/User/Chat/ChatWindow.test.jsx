import React from "react";
import { vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ChatWindow from "./ChatWindow";
import chatService from "../../../services/chatService";
import { uploadAttachment } from "../../../services/attachmentService";
vi.mock("../../../services/chatService", () => ({
  default: { sendChat: vi.fn() },
}));
vi.mock("../../../services/attachmentService", () => ({
  ACCEPTED_FILES: ".txt",
  uploadAttachment: vi.fn(),
  fileSize: () => "12 B",
  fetchAttachment: vi.fn(),
}));
vi.mock("../../UI/UserName", () => ({
  default: ({ user }) => <span>{user?.name}</span>,
}));
vi.mock("./EmojiPicker", () => ({
  default: () => null,
  quickEmojis: new Set(["👍"]),
}));
const friend = { userId: "friend", name: "Bạn học" };
beforeEach(() => {
  chatService.sendChat.mockReset();
  uploadAttachment.mockReset();
});
test("multiline composer ignores Shift Enter and IME, retaining the draft when sending fails", async () => {
  chatService.sendChat
    .mockRejectedValueOnce(new Error("offline"))
    .mockResolvedValueOnce({});
  const onMessageSent = vi.fn();
  render(
    <ChatWindow
      friend={friend}
      currentUserId="me"
      onMessageSent={onMessageSent}
    />,
  );
  const input = screen.getByRole("textbox", { name: "Tin nhắn" });
  fireEvent.change(input, { target: { value: "  Một câu hỏi\nvề TOEIC  " } });
  fireEvent.keyDown(input, { key: "Enter", shiftKey: true });
  fireEvent.keyDown(input, { key: "Enter", isComposing: true });
  expect(chatService.sendChat).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "Enter" });
  await screen.findByRole("alert");
  expect(input.value).toBe("  Một câu hỏi\nvề TOEIC  ");
  expect(onMessageSent).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Gửi tin nhắn" }));
  await waitFor(() => expect(onMessageSent).toHaveBeenCalledTimes(1));
  expect(chatService.sendChat).toHaveBeenLastCalledWith(
    "friend",
    "Một câu hỏi\nvề TOEIC",
    [],
  );
  expect(input.value).toBe("");
});
test("file-only messages keep the uploaded ID and intended recipient in the compact composer", async () => {
  uploadAttachment.mockResolvedValue({
    id: "file-1",
    name: "toeic.txt",
    size: 12,
    mime: "text/plain",
  });
  chatService.sendChat.mockResolvedValue({});
  const onMessageSent = vi.fn();
  render(
    <ChatWindow
      friend={friend}
      currentUserId="me"
      onMessageSent={onMessageSent}
    />,
  );
  const file = new File(["TOEIC notes"], "toeic.txt", { type: "text/plain" });
  fireEvent.change(screen.getByLabelText("Chọn tệp gửi trong chat"), {
    target: { files: [file] },
  });
  await screen.findByText("toeic.txt");
  expect(uploadAttachment).toHaveBeenCalledWith(file, "chat", "friend");
  fireEvent.click(screen.getByRole("button", { name: "Gửi tin nhắn" }));
  await waitFor(() => expect(onMessageSent).toHaveBeenCalledTimes(1));
  expect(chatService.sendChat).toHaveBeenCalledWith("friend", "", ["file-1"]);
  expect(screen.queryByText("toeic.txt")).not.toBeInTheDocument();
});
