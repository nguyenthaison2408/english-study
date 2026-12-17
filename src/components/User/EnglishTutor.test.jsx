import React from "react";
import { vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import EnglishTutor from "./EnglishTutor";
import { chatWithAI } from "../../services/learningService";
vi.mock("../../services/learningService");
vi.mock("./SideBar", () => ({ default: () => null }));
beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn();
});
const mount = () =>
  render(
    <MemoryRouter>
      <EnglishTutor />
    </MemoryRouter>,
  );
test("AI retry resends the same transcript without duplicating the user message", async () => {
  chatWithAI.mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce({
    data: { reply: "Use went for the simple past." },
  });
  mount();
  fireEvent.change(screen.getByLabelText("Câu hỏi tiếng Anh"), {
    target: { value: "I have went yesterday." },
  });
  fireEvent.click(screen.getByRole("button", { name: "Gửi câu hỏi" }));
  await screen.findByRole("alert");
  fireEvent.click(screen.getByRole("button", { name: "Thử lại" }));
  expect(
    await screen.findByText("Use went for the simple past."),
  ).toBeInTheDocument();
  expect(screen.getAllByText("I have went yesterday.")).toHaveLength(1);
  expect(chatWithAI.mock.calls[0][0]).toEqual(chatWithAI.mock.calls[1][0]);
});
test("starter fills and focuses composer without sending; IME and Shift Enter do not submit", () => {
  mount();
  fireEvent.click(screen.getByRole("button", { name: /Gỡ rối ngữ pháp/ }));
  const field = screen.getByLabelText("Câu hỏi tiếng Anh");
  expect(field).toHaveFocus();
  expect(field.value).toContain("TOEIC Part 5");
  fireEvent.keyDown(field, { key: "Enter", shiftKey: true });
  fireEvent.keyDown(field, { key: "Enter", isComposing: true });
  expect(chatWithAI).not.toHaveBeenCalled();
});
test("duplicate sends are blocked while pending; reset starts a clean transcript", async () => {
  let finish;
  chatWithAI
    .mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    )
    .mockResolvedValueOnce({ data: { reply: "New answer" } });
  mount();
  const field = screen.getByLabelText("Câu hỏi tiếng Anh");
  fireEvent.change(field, { target: { value: "First question" } });
  fireEvent.keyDown(field, { key: "Enter" });
  fireEvent.submit(field.closest("form"));
  expect(chatWithAI).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("button", { name: "Hội thoại mới" })).toBeDisabled();
  finish({ data: { reply: "First answer" } });
  await screen.findByText("First answer");
  fireEvent.click(screen.getByRole("button", { name: "Hội thoại mới" }));
  expect(screen.queryByText("First answer")).not.toBeInTheDocument();
  fireEvent.change(field, { target: { value: "Second question" } });
  fireEvent.keyDown(field, { key: "Enter" });
  await screen.findByText("New answer");
  await waitFor(() =>
    expect(chatWithAI.mock.calls[1][0]).toEqual([
      { role: "user", text: "Second question" },
    ]),
  );
});
