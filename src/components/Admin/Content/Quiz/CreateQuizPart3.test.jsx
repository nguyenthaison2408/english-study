import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import CreateQuizPart3 from "./CreateQuizPart3";
import { getQuizById, putUpdateQuiz } from "../../../../services/quizService";
vi.mock("../../../../services/quizService", () => ({
  getQuizById: vi.fn(),
  putUpdateQuiz: vi.fn(),
  postCreateNewQuiz: vi.fn(),
}));
vi.mock("react-toastify", () => ({
  toast: { error: vi.fn(), success: vi.fn() },
}));
afterEach(cleanup);
beforeEach(() => {
  vi.clearAllMocks();
  putUpdateQuiz.mockResolvedValue({ data: { success: true } });
});
const question = (i) => ({
  questionText: ["Question content " + i],
  questionImage: "",
  point: 1,
  correctAnswer: "A",
  explanation: "",
  options: ["A", "B", "C", "D"].map((text) => ({ text, image: "" })),
});
function open(count) {
  const questions = Array.from({ length: count }, (_, i) => question(i + 1));
  getQuizById.mockResolvedValue({
    data: { title: "Đề Part 3 ngắn", audio: "/fixture.wav", questions },
  });
  render(
    <MemoryRouter initialEntries={["/edit/short-test"]}>
      <Routes>
        <Route path="/edit/:id" element={<CreateQuizPart3 />} />
        <Route path="/admin/manage-quiz/part/3" element={<p>Đã lưu đề</p>} />
      </Routes>
    </MemoryRouter>,
  );
  return questions;
}
it("opens and saves a six-question Part 3 without adding phantom questions", async () => {
  const questions = open(6);
  await screen.findByDisplayValue("Đề Part 3 ngắn");
  expect(screen.getByDisplayValue("Question content 6")).toBeTruthy();
  expect(screen.queryByText("Question 38")).toBeNull();
  fireEvent.click(
    screen.getByRole("button", { name: /CẬP NHẬT BÀI THI PART 3/i }),
  );
  await waitFor(() =>
    expect(putUpdateQuiz).toHaveBeenCalledWith(
      "short-test",
      expect.objectContaining({ questions }),
    ),
  );
  await screen.findByText("Đã lưu đề");
});
it("edits the graphic on an incomplete final conversation without appending questions", async () => {
  open(37);
  await screen.findByDisplayValue("Đề Part 3 ngắn");
  const graphics = screen.getAllByPlaceholderText("Link ảnh...");
  fireEvent.change(graphics.at(-1), {
    target: { value: "https://example.com/chart.png" },
  });
  fireEvent.click(
    screen.getByRole("button", { name: /CẬP NHẬT BÀI THI PART 3/i }),
  );
  await waitFor(() => expect(putUpdateQuiz).toHaveBeenCalled());
  const payload = putUpdateQuiz.mock.calls[0][1];
  expect(payload.questions).toHaveLength(37);
  expect(payload.questions[36].questionImage).toBe(
    "https://example.com/chart.png",
  );
  expect(payload.questions[35].questionImage).toBe("");
});
