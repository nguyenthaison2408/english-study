import { useState } from "react";
import { Dropdown } from "react-bootstrap";
import { Smile, Search, Heart, Hand, Shapes } from "lucide-react";
const groups = [
  {
    id: "faces",
    name: "Mặt cười",
    Icon: Smile,
    items: [
      ["😀", "vui vẻ"],
      ["😃", "cười tươi"],
      ["😄", "cười vui"],
      ["😁", "cười rạng rỡ"],
      ["😆", "cười lớn"],
      ["😅", "cười nhẹ nhõm"],
      ["😂", "cười ra nước mắt"],
      ["🤣", "cười lăn"],
      ["😊", "mỉm cười"],
      ["🙂", "cười nhẹ"],
      ["😉", "nháy mắt"],
      ["😍", "yêu thích"],
      ["🥰", "hạnh phúc"],
      ["😘", "gửi nụ hôn"],
      ["😎", "tự tin"],
      ["🤓", "chăm học"],
      ["🤔", "suy nghĩ"],
      ["🤗", "ôm"],
      ["😮", "ngạc nhiên"],
      ["😢", "buồn"],
      ["😭", "khóc"],
      ["😴", "buồn ngủ"],
      ["🥳", "ăn mừng"],
      ["😇", "thiên thần"],
    ],
  },
  {
    id: "hands",
    name: "Cử chỉ",
    Icon: Hand,
    items: [
      ["👍", "thích tốt lắm"],
      ["👎", "không thích"],
      ["👏", "vỗ tay"],
      ["🙌", "hoan hô"],
      ["🤝", "bắt tay"],
      ["🙏", "cảm ơn"],
      ["💪", "cố lên"],
      ["👌", "đồng ý"],
      ["✌️", "chiến thắng"],
      ["👋", "xin chào"],
      ["🤞", "may mắn"],
      ["🫶", "yêu thương"],
    ],
  },
  {
    id: "hearts",
    name: "Trái tim",
    Icon: Heart,
    items: [
      ["❤️", "tim đỏ"],
      ["🧡", "tim cam"],
      ["💛", "tim vàng"],
      ["💚", "tim xanh lá"],
      ["💙", "tim xanh dương"],
      ["💜", "tim tím"],
      ["🩷", "tim hồng"],
      ["🤍", "tim trắng"],
      ["💕", "hai trái tim"],
      ["💖", "tim lấp lánh"],
      ["💝", "trái tim món quà"],
      ["💔", "tim tan vỡ"],
    ],
  },
  {
    id: "things",
    name: "Học tập & khác",
    Icon: Shapes,
    items: [
      ["📚", "sách học tập"],
      ["📖", "đọc sách"],
      ["✏️", "bút chì"],
      ["📝", "ghi chú"],
      ["🎓", "tốt nghiệp"],
      ["💡", "ý tưởng"],
      ["🎧", "nghe nhạc"],
      ["🎯", "mục tiêu"],
      ["🏆", "cúp thành công"],
      ["⭐", "ngôi sao"],
      ["✨", "lấp lánh"],
      ["🔥", "tuyệt vời"],
      ["✅", "hoàn thành"],
      ["💯", "một trăm điểm"],
      ["🎉", "chúc mừng"],
      ["🌟", "tỏa sáng"],
      ["☕", "cà phê"],
      ["🌈", "cầu vồng"],
      ["🌻", "hoa hướng dương"],
      ["🍀", "cỏ may mắn"],
    ],
  },
];
export const quickEmojis = new Set(
  groups.flatMap((group) => group.items.map(([emoji]) => emoji)),
);
export default function EmojiPicker({ onPick, disabled = false }) {
  const [open, setOpen] = useState(false),
    [category, setCategory] = useState("faces"),
    [query, setQuery] = useState("");
  const normalized = query
    .toLocaleLowerCase("vi")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const items = query
    ? groups
        .flatMap((group) => group.items)
        .filter(
          ([emoji, name]) =>
            emoji.includes(query) ||
            name
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .includes(normalized),
        )
    : groups.find((group) => group.id === category).items;
  return (
    <Dropdown
      drop="up"
      show={open}
      onToggle={setOpen}
      autoClose="outside"
      className="chat-emoji-picker"
    >
      <Dropdown.Toggle
        disabled={disabled}
        variant="light"
        className="emoji-trigger"
        aria-label="Chọn biểu tượng cảm xúc"
      >
        <Smile size={21} />
      </Dropdown.Toggle>
      <Dropdown.Menu
        className="emoji-menu"
        aria-label="Bảng biểu tượng cảm xúc"
      >
        <header>
          <strong>Biểu tượng cảm xúc</strong>
          <span>{items.length}</span>
        </header>
        <label className="emoji-search">
          <Search size={15} />
          <span className="visually-hidden">Tìm emoji</span>
          <input
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
            placeholder="Tìm cảm xúc…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            maxLength={50}
          />
        </label>
        <nav aria-label="Nhóm emoji">
          {groups.map(({ id, name, Icon }) => (
            <button
              type="button"
              key={id}
              aria-label={name}
              aria-pressed={!query && category === id}
              onClick={() => {
                setCategory(id);
                setQuery("");
              }}
            >
              <Icon size={17} />
            </button>
          ))}
        </nav>
        <div className="emoji-grid">
          {items.map(([emoji, name]) => (
            <button
              type="button"
              className="emoji-cell"
              key={emoji}
              title={name}
              aria-label={"Chèn " + name}
              onClick={() => onPick(emoji)}
            >
              {emoji}
            </button>
          ))}
        </div>
        {!items.length && (
          <p className="emoji-empty">
            Chưa tìm thấy. Thử “vui”, “tim” hoặc “sách”.
          </p>
        )}
        <footer>Chọn một emoji để thêm vào tin nhắn.</footer>
      </Dropdown.Menu>
    </Dropdown>
  );
}
