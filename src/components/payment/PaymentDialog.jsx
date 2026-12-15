import { useWallet, formatMoney } from "../../contexts/WalletContext";
import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import {
  QrCode,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
  RefreshCw,
  LockKeyhole,
} from "lucide-react";
import QRCode from "qrcode";
import { getAllQuiz } from "../../services/quizService";
import paymentService from "../../services/paymentService";
import api from "../../utils/axios.config";

export default function PaymentDialog({ initialQuizId, onClose }) {
  const wallet = useWallet();
  const [quizzes, setQuizzes] = useState([]);
  const [selected, setSelected] = useState(initialQuizId || "");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState(null);
  const [qr, setQr] = useState("");
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let alive = true;
    setLoading(true);
    getAllQuiz()
      .then((res) => {
        const rows = res?.data || res?.DT || res;
        const vip = Array.isArray(rows)
          ? rows.filter((q) => String(q.vip) === "1")
          : [];
        if (alive) {
          setQuizzes(vip);
          setSelected((old) => old || String(vip[0]?._id || ""));
        }
      })
      .catch(() => {
        if (alive) setError("Chưa tải được các đề có mở khóa. Hãy thử lại.");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [retry]);
  const quiz = quizzes.find((q) => String(q._id) === selected);
  const [walletKey, setWalletKey] = useState(crypto.randomUUID());
  const payWallet = async () => {
    if (!quiz || busy) return;
    setBusy(true);
    setError("");
    try {
      await wallet.purchase(selected, walletKey);
      setComplete(true);
    } catch (error) {
      setError(
        error.response?.data?.message || "Chưa thanh toán được bằng ví.",
      );
    } finally {
      setBusy(false);
    }
  };
  const choose = (e) => {
    setWalletKey(crypto.randomUUID());
    setSelected(e.target.value);
    setOrder(null);
    setQr("");
    setComplete(false);
    setError("");
  };
  const create = async () => {
    if (!quiz || busy) return;
    setBusy(true);
    setError("");
    try {
      const status = await paymentService.checkPaymentStatus(selected);
      if (status.data?.hasPaid) {
        setComplete(true);
        return;
      }
      const data = quiz.demoPayment
        ? (await api.post("/vnpay/demo", { quizId: selected })).data
        : await paymentService.createPaymentUrl(selected);
      const payload = data.qrPayload || data.paymentUrl;
      if (!payload) throw Error("Chưa tạo được QR thanh toán.");
      const image = await QRCode.toDataURL(payload, {
        width: 256,
        margin: 3,
        errorCorrectionLevel: "M",
        color: { dark: "#25344b", light: "#ffffff" },
      });
      setOrder(data);
      setQr(image);
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Chưa tạo được mã QR.",
      );
    } finally {
      setBusy(false);
    }
  };
  const confirm = async () => {
    if (!order?.id || busy) return;
    setBusy(true);
    setError("");
    try {
      await api.post("/vnpay/demo/" + order.id + "/confirm");
      setComplete(true);
      window.dispatchEvent(
        new CustomEvent("payment:completed", { detail: { quizId: selected } }),
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Chưa xác nhận được. Hãy thử lại.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <Modal
      show
      onHide={busy ? () => {} : onClose}
      size="lg"
      centered
      className="payment-dialog"
      aria-labelledby="checkout-title"
    >
      <Modal.Header closeButton={!busy}>
        <div>
          <p className="ths-eyebrow">THS English / Thanh toán</p>
          <h2 id="checkout-title">
            <QrCode size={24} /> Thanh toán QR
          </h2>
        </div>
      </Modal.Header>
      <Modal.Body>
        <div className="checkout-layout">
          <section className="checkout-summary">
            <span className="checkout-icon">
              <LockKeyhole size={25} />
            </span>
            <h3>
              Thêm thử thách.
              <br />
              Thêm cơ hội tiến bộ.
            </h3>
            <p>
              Chọn bài luyện bạn muốn mở khóa. Quyền truy cập được lưu theo tài
              khoản.
            </p>
            <label htmlFor="checkout-quiz">Bài luyện</label>
            <select
              id="checkout-quiz"
              value={selected}
              onChange={choose}
              disabled={loading || busy || complete}
            >
              {!quizzes.length && (
                <option value="">
                  {loading ? "Đang tải…" : "Chưa có đề mở khóa"}
                </option>
              )}
              {quizzes.map((q) => (
                <option key={q._id} value={q._id}>
                  {q.title}
                </option>
              ))}
            </select>
            {quiz && (
              <div className="checkout-total">
                <span>
                  {quiz.demoPayment ? "Giá trị minh họa" : "Thanh toán"}
                </span>
                <strong>
                  {Number(quiz.price || 50000).toLocaleString("vi-VN")}{" "}
                  <small>₫</small>
                </strong>
              </div>
            )}
            <small>
              <ShieldCheck size={15} /> Mã và số tiền do máy chủ xác nhận.
            </small>
          </section>
          <section className="checkout-qr">
            {!complete && quiz?.demoPayment && wallet && (
              <div className="checkout-wallet">
                <p>
                  Ví mô phỏng:{" "}
                  <strong>
                    {wallet.data
                      ? formatMoney(wallet.data.balance)
                      : "Đang tải…"}
                  </strong>
                </p>
                <button
                  type="button"
                  disabled={busy || !wallet.data?.enabled}
                  onClick={payWallet}
                >
                  Mua đề bằng ví mô phỏng
                </button>
                <button
                  type="button"
                  className="checkout-topup"
                  disabled={busy}
                  onClick={wallet.openWallet}
                >
                  Nạp thêm vào ví
                </button>
              </div>
            )}
            {complete ? (
              <div className="checkout-success" role="status">
                <CheckCircle2 size={54} />
                <h3>Đã mở khóa bài luyện!</h3>
                <p>
                  {quiz?.demoPayment
                    ? "Đã hoàn tất mô phỏng. Không có giao dịch tiền thật."
                    : "Quyền truy cập của bạn đã được xác nhận."}
                </p>
                <a
                  className="ths-button"
                  href={
                    Number(quiz?.part) === 0
                      ? "/test-full/" + selected
                      : "/test-part" + quiz?.part + "/" + selected
                  }
                >
                  Vào làm bài <ArrowUpRight size={17} />
                </a>
              </div>
            ) : (
              <>
                {quiz?.demoPayment ? (
                  <div className="checkout-mode">
                    MÔ PHỎNG · KHÔNG CHUYỂN TIỀN
                  </div>
                ) : (
                  <div className="checkout-mode real">VNPay / Thanh toán</div>
                )}
                {quiz?.walletOnly ? (
                  <div className="checkout-wallet-intro">
                    <h3>Mua đề bằng số dư ví</h3>
                    <p>
                      Nạp ví mô phỏng bằng QR, sau đó bấm mua đề. Số dư được máy
                      chủ kiểm tra và chỉ trừ một lần khi giao dịch thành công.
                    </p>
                  </div>
                ) : qr ? (
                  <>
                    <img
                      src={qr}
                      width={230}
                      height={230}
                      alt={
                        quiz?.demoPayment
                          ? "Mã QR mô phỏng, không dùng để chuyển tiền"
                          : "Mã QR mở cổng thanh toán VNPay"
                      }
                    />
                    <p>
                      {quiz?.demoPayment
                        ? "QR minh họa luồng thanh toán, không phải mã ngân hàng."
                        : "Quét QR để mở trang thanh toán VNPay, hoặc bấm nút bên dưới."}
                    </p>
                    {quiz?.demoPayment ? (
                      <button
                        className="ths-button"
                        onClick={confirm}
                        disabled={busy}
                      >
                        {busy
                          ? "Đang xác nhận…"
                          : "Xác nhận thanh toán mô phỏng"}
                      </button>
                    ) : (
                      <a className="ths-button" href={order.paymentUrl}>
                        Mở cổng VNPay <ArrowUpRight size={17} />
                      </a>
                    )}
                    <button
                      className="checkout-reset"
                      onClick={() => {
                        setOrder(null);
                        setQr("");
                      }}
                      disabled={busy}
                    >
                      Tạo mã khác
                    </button>
                  </>
                ) : (
                  <>
                    <div className="checkout-placeholder">
                      <QrCode size={72} strokeWidth={1} />
                    </div>
                    <h3>
                      {quiz?.demoPayment
                        ? "Trải nghiệm QR minh họa"
                        : "Thanh toán ngay trên web"}
                    </h3>
                    <p>
                      {quiz?.demoPayment
                        ? "Bạn có thể kiểm thử đầy đủ thao tác mở khóa mà không chuyển tiền."
                        : "Tạo mã QR và tiếp tục qua cổng VNPay."}
                    </p>
                    <button
                      className="ths-button"
                      onClick={create}
                      disabled={!quiz || busy || loading}
                    >
                      {busy ? "Đang tạo…" : "Tạo mã QR"}
                      <QrCode size={17} />
                    </button>
                  </>
                )}
                {error && (
                  <p role="alert" className="attachment-error">
                    {error}
                  </p>
                )}
                {!loading && !quizzes.length && (
                  <button
                    className="checkout-reset"
                    onClick={() => {
                      setError("");
                      setRetry((n) => n + 1);
                    }}
                  >
                    <RefreshCw size={15} /> Tải lại danh sách
                  </button>
                )}
              </>
            )}
          </section>
        </div>
      </Modal.Body>
    </Modal>
  );
}
