import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Modal } from "react-bootstrap";
import {
  Wallet,
  Plus,
  RefreshCw,
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react";
import QRCode from "qrcode";
import api from "../utils/axios.config";
import { useAuth } from "../hooks/useAuth";
const WalletContext = createContext(null);
const moneyFormatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0,
});
export const formatMoney = (value) => moneyFormatter.format(Number(value) || 0);
export function WalletProvider({ children }) {
  const { user } = useAuth();
  const owner = useRef(user?.userId);
  owner.current = user?.userId;
  const [record, setRecord] = useState(null),
    [error, setError] = useState(""),
    [show, setShow] = useState(false);
  async function refresh() {
    const requestedOwner = owner.current;
    if (!requestedOwner) return;
    try {
      const { data } = await api.get("/wallet");
      if (owner.current === requestedOwner) {
        setRecord({ ...data, owner: requestedOwner });
        setError("");
      }
    } catch {
      if (owner.current === requestedOwner) setError("Chưa tải được số dư ví.");
    }
  }
  const refreshRef = useRef(refresh);
  refreshRef.current = refresh;
  useEffect(() => {
    setRecord(null);
    setError("");
    setShow(false);
    if (!user?.userId) return;
    refreshRef.current();
    const focus = () => refreshRef.current();
    window.addEventListener("focus", focus);
    window.addEventListener("wallet:updated", focus);
    return () => {
      window.removeEventListener("focus", focus);
      window.removeEventListener("wallet:updated", focus);
    };
  }, [user?.userId]);
  async function purchase(quizId, requestKey) {
    const requestedOwner = owner.current;
    const { data } = await api.post("/wallet/purchases", {
      quizId,
      requestKey,
    });
    if (owner.current === requestedOwner)
      setRecord({ ...data, owner: requestedOwner });
    window.dispatchEvent(
      new CustomEvent("payment:completed", { detail: { quizId } }),
    );
    return data;
  }
  const value = {
    data: record?.owner === user?.userId ? record : null,
    error,
    refresh,
    purchase,
    openWallet: () => {
      setShow(true);
      refresh();
    },
  };
  return (
    <WalletContext.Provider value={value}>
      {children}
      <WalletDialog
        key={user?.userId || "guest"}
        show={show && !!user}
        close={() => setShow(false)}
        wallet={value}
      />
    </WalletContext.Provider>
  );
}
export const useWallet = () => useContext(WalletContext);
export function WalletButton({ compact = false }) {
  const wallet = useWallet();
  const { isAuthenticated } = useAuth();
  if (!wallet || !isAuthenticated) return null;
  return (
    <button
      type="button"
      className={"wallet-button" + (compact ? " is-compact" : "")}
      onClick={wallet.openWallet}
      title="Ví học tập mô phỏng"
    >
      <Wallet size={18} strokeWidth={1.5} />
      <span>
        <small>Ví mô phỏng</small>
        <strong>{wallet.data ? formatMoney(wallet.data.balance) : "—"}</strong>
      </span>
    </button>
  );
}
function WalletDialog({ show, close, wallet }) {
  const [amount, setAmount] = useState(50000),
    [order, setOrder] = useState(null),
    [qr, setQr] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [success, setSuccess] = useState("");
  const key = useRef(crypto.randomUUID());
  async function create(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      const { data } = await api.post("/wallet/deposits", {
        amount: Number(amount),
        requestKey: key.current,
      });
      setOrder(data);
      setQr(await QRCode.toDataURL(data.qrPayload, { width: 220, margin: 3 }));
    } catch (e) {
      setError(
        e.response?.data?.message ||
          "Chưa tạo được yêu cầu nạp. Thử lại để tiếp tục cùng yêu cầu.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function confirm() {
    if (!order || busy) return;
    setBusy(true);
    setError("");
    try {
      await api.post("/wallet/deposits/" + order.id + "/confirm", {});
      await wallet.refresh();
      setSuccess("Đã nạp " + formatMoney(order.amount) + " vào ví mô phỏng");
      setOrder(null);
      setQr("");
      key.current = crypto.randomUUID();
    } catch (e) {
      setError(
        e.response?.data?.message ||
          "Chưa xác nhận được. Bạn có thể thử lại cùng mã nạp.",
      );
    } finally {
      setBusy(false);
    }
  }
  const change = (value) => {
    setAmount(value);
    setOrder(null);
    setQr("");
    setSuccess("");
    key.current = crypto.randomUUID();
  };
  return (
    <Modal
      show={show}
      onHide={busy ? () => {} : close}
      centered
      size="lg"
      className="wallet-dialog"
      aria-labelledby="wallet-title"
    >
      <Modal.Header closeButton={!busy}>
        <div>
          <p className="ths-eyebrow">THS English / Ví học tập</p>
          <h2 id="wallet-title">
            <Wallet size={22} />
            Ví mô phỏng
          </h2>
        </div>
      </Modal.Header>
      <Modal.Body>
        <p className="wallet-notice">
          Chỉ dùng để kiểm thử · không chuyển tiền thật · chỉ mua đề minh họa
        </p>
        <div className="wallet-summary">
          <span>Số dư hiện tại</span>
          <strong>
            {wallet.data ? formatMoney(wallet.data.balance) : "Đang tải…"}
          </strong>
          <button
            type="button"
            onClick={wallet.refresh}
            disabled={busy}
            aria-label="Tải lại ví"
          >
            <RefreshCw size={17} />
          </button>
        </div>
        {wallet.error && <p role="alert">{wallet.error}</p>}
        <div className="wallet-body-grid">
          <section>
            <h3>Nạp vào ví</h3>
            <form onSubmit={create}>
              <label htmlFor="wallet-amount">Số tiền mô phỏng</label>
              <div className="wallet-amounts">
                {[10000, 25000, 50000, 100000].map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={Number(amount) === value}
                    disabled={busy}
                    onClick={() => change(value)}
                  >
                    {formatMoney(value)}
                  </button>
                ))}
              </div>
              <input
                id="wallet-amount"
                type="number"
                min="1000"
                max="5000000"
                step="1000"
                value={amount}
                disabled={busy}
                onChange={(e) => change(e.target.value)}
              />
              <button
                type="submit"
                className="ths-button"
                disabled={busy || !wallet.data?.enabled}
              >
                <Plus size={17} />
                {busy ? "Đang xử lý…" : "Tạo mã nạp mô phỏng"}
              </button>
            </form>
            {qr && (
              <div className="wallet-qr">
                <img
                  src={qr}
                  width="200"
                  height="200"
                  alt="QR nạp ví mô phỏng, không chuyển tiền thật"
                />
                <p>Mã có hiệu lực 15 phút · {formatMoney(order?.amount)}</p>
                <button
                  type="button"
                  className="ths-button"
                  disabled={busy}
                  onClick={confirm}
                >
                  Xác nhận nạp mô phỏng
                </button>
              </div>
            )}
            {error && (
              <p role="alert" className="wallet-error">
                {error}
              </p>
            )}
            {success && (
              <p role="status" className="wallet-success">
                {success}
              </p>
            )}
          </section>
          <section>
            <h3>Lịch sử ví</h3>
            {!wallet.data?.transactions?.length ? (
              <p className="wallet-empty">Chưa có giao dịch</p>
            ) : (
              <ol className="wallet-history">
                {wallet.data.transactions.map((item) => (
                  <li key={item._id}>
                    <span className="wallet-history__icon">
                      {item.amount > 0 ? (
                        <ArrowDownLeft size={18} />
                      ) : (
                        <ArrowUpRight size={18} />
                      )}
                    </span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>
                        {new Date(item.createdAt).toLocaleString("vi-VN")}
                      </small>
                    </span>
                    <span
                      className={
                        item.amount > 0 ? "wallet-credit" : "wallet-debit"
                      }
                    >
                      {item.amount > 0 ? "+" : ""}
                      {formatMoney(item.amount)}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </Modal.Body>
    </Modal>
  );
}
