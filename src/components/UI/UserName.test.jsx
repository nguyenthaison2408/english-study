import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, it, expect, vi } from "vitest";
import UserName, { BadgeCollection } from "./UserName";
import { useIdentity } from "../../contexts/IdentityContext";
vi.mock("../../contexts/IdentityContext", () => ({ useIdentity: vi.fn() }));
afterEach(cleanup);
beforeEach(() => useIdentity.mockReturnValue(undefined));
it("shows no badge below 20 and places an earned badge before the name", () => {
  const { rerender, container } = render(
    <UserName user={{ name: "Minh Anh", level: 19 }} />,
  );
  expect(screen.queryByRole("img")).toBeNull();
  rerender(<UserName user={{ name: "Minh Anh", level: 20 }} />);
  expect(screen.getByRole("img", { name: "Huy hiệu cấp 20" })).toBeTruthy();
  expect(
    container.querySelector(".identity-name").firstElementChild.className,
  ).toContain("level-badge-mark");
});
it("uses the live directory for names on old posts and caps the final badge", () => {
  useIdentity.mockReturnValue({ name: "Tên hiện tại", level: 205 });
  render(<UserName userId="member" name="Tên trong bài cũ" level={1} />);
  expect(screen.getByText("Tên hiện tại")).toBeTruthy();
  expect(screen.getByRole("img", { name: "Huy hiệu cấp 200" })).toBeTruthy();
});
it("shows ten milestones with only earned badges unlocked", () => {
  const { container } = render(<BadgeCollection level={40} />);
  expect(screen.getAllByRole("img")).toHaveLength(10);
  expect(
    container.querySelectorAll(".badge-collection__grid > .is-earned"),
  ).toHaveLength(2);
});
