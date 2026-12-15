import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import SpeechButton from "./SpeechButton";
test("sound button pronounces the selected word in English without opening its parent", () => {
  const parent = vi.fn(),
    speak = vi.fn(),
    cancel = vi.fn();
  vi.stubGlobal(
    "SpeechSynthesisUtterance",
    class {
      constructor(text) {
        this.text = text;
      }
    },
  );
  vi.stubGlobal("speechSynthesis", {
    speak,
    cancel,
    getVoices: () => [{ lang: "en-US", name: "English" }],
  });
  const view = render(
    <div onClick={parent}>
      <SpeechButton text="contract" />
    </div>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Phát âm từ contract" }));
  expect(speak).toHaveBeenCalledTimes(1);
  expect(speak.mock.calls[0][0]).toMatchObject({
    text: "contract",
    lang: "en-US",
    voice: { name: "English" },
  });
  expect(parent).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Dừng đọc contract" }));
  expect(cancel).toHaveBeenCalledTimes(2);
  view.unmount();
  vi.unstubAllGlobals();
});
