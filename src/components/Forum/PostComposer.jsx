import { useEffect, useState } from "react";
import { Send, ImagePlus, X } from "lucide-react";
import { AttachmentPicker } from "../UI/Attachments";
import "./PostForm.scss";
export default function PostComposer({
  onSubmit,
  initialData = null,
  onCancel,
  loading = false,
  mode = "create",
}) {
  const [fields, setFields] = useState({ title: "", content: "", image: "" });
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    setFields({
      title: initialData?.title || "",
      content: initialData?.content || "",
      image: initialData?.image || "",
    });
    setFiles(initialData?.attachments || []);
    setError("");
  }, [initialData]);
  const busy = loading || pending || uploading;
  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setError("");
    if (!fields.title.trim() || fields.content.trim().length < 10) {
      setError("Nhập tiêu đề và nội dung có ít nhất 10 ký tự.");
      return;
    }
    if (fields.image) {
      try {
        if (!["http:", "https:"].includes(new URL(fields.image).protocol))
          throw Error();
      } catch {
        setError("Đường dẫn ảnh chưa hợp lệ. Bạn cũng có thể chọn ảnh từ máy.");
        return;
      }
    }
    setPending(true);
    try {
      const result = await onSubmit({
        ...fields,
        title: fields.title.trim(),
        content: fields.content.trim(),
        attachments: files.map((f) => f.id),
      });
      if (result?.success === false)
        throw Error(result.error || "Chưa lưu được bài.");
      if (mode === "create") {
        setFields({ title: "", content: "", image: "" });
        setFiles([]);
      }
    } catch (err) {
      setError(
        err.message || "Chưa lưu được bài. Nội dung được giữ để bạn thử lại.",
      );
    } finally {
      setPending(false);
    }
  };
  return (
    <section className="post-form-container revision-composer">
      <header>
        <div>
          <span>Chia sẻ trong cộng đồng</span>
          <h2>
            {mode === "edit"
              ? "Chỉnh sửa bài viết"
              : "Hôm nay bạn muốn chia sẻ gì?"}
          </h2>
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            aria-label="Đóng trình soạn bài"
          >
            <X size={20} />
          </button>
        )}
      </header>
      <form onSubmit={submit}>
        <label htmlFor="post-title">Tiêu đề</label>
        <input
          id="post-title"
          value={fields.title}
          onChange={(e) => setFields({ ...fields, title: e.target.value })}
          maxLength={100}
          required
          disabled={busy}
          placeholder="Một mẹo học hay, một câu hỏi mới…"
        />
        <label htmlFor="post-content">Nội dung</label>
        <textarea
          id="post-content"
          value={fields.content}
          onChange={(e) => setFields({ ...fields, content: e.target.value })}
          maxLength={1000}
          minLength={10}
          required
          rows={6}
          disabled={busy}
          placeholder="Chia sẻ câu chuyện học tiếng Anh của bạn."
        />
        <span className="composer-count">{fields.content.length}/1000</span>
        <AttachmentPicker
          files={files}
          onChange={setFiles}
          scope="post"
          disabled={loading || pending}
          onBusyChange={setUploading}
        />
        <details className="composer-url">
          <summary>
            <ImagePlus size={16} /> Dùng ảnh từ URL
          </summary>
          <label className="visually-hidden" htmlFor="post-image-url">
            URL ảnh minh họa
          </label>
          <input
            id="post-image-url"
            type="url"
            value={fields.image}
            onChange={(e) => setFields({ ...fields, image: e.target.value })}
            placeholder="https://…"
            disabled={busy}
          />
          {fields.image && <img src={fields.image} alt="Ảnh xem trước" />}
        </details>
        {error && (
          <p role="alert" className="attachment-error">
            {error}
          </p>
        )}
        <footer>
          <p>Bài viết hiển thị trong cộng đồng THS English.</p>
          <button className="ths-button" type="submit" disabled={busy}>
            {busy
              ? "Đang xử lý…"
              : mode === "edit"
                ? "Lưu thay đổi"
                : "Đăng bài"}
            <Send size={16} />
          </button>
        </footer>
      </form>
    </section>
  );
}
