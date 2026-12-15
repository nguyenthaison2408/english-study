import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import EmojiPicker from "./EmojiPicker";
test("emoji picker searches Vietnamese names and inserts the selected emoji", () => {
  const onPick = vi.fn();
  render(<EmojiPicker onPick={onPick} />);
  fireEvent.click(
    screen.getByRole("button", { name: "Chọn biểu tượng cảm xúc" }),
  );
  fireEvent.change(screen.getByLabelText("Tìm emoji"), {
    target: { value: "sách" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Chèn sách học tập" }));
  expect(onPick).toHaveBeenCalledWith("📚");
  fireEvent.change(screen.getByLabelText("Tìm emoji"), {
    target: { value: "cảm xúc không có" },
  });
  expect(screen.getByText(/Chưa tìm thấy/)).toBeInTheDocument();
});
