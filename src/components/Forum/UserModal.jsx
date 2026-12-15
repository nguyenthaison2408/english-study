import UserName from "../UI/UserName";
import { Modal } from "react-bootstrap";
import Avatar from "../UI/Avatar";
import ForumIcon from "./ForumIcon";
// src/components/Forum/UserModal.jsx
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "./Forum.scss"; // Dùng chung SCSS với Forum
import api from "../../utils/axios.config";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const UserModal = ({ user, onClose, currentUserId, onViewPosts }) => {
  const [loading, setLoading] = useState(false);
  const [friendStatus, setFriendStatus] = useState("none"); // 'none', 'pending', 'friends', 'sent'
  const {
    addFriends,
    cancelFriendRequest,
    acceptFriendRequest,
    rejectFriendRequest,
    removeFriend,
  } = useAuth();
  const [requestId, setRequestId] = useState(null);
  const targetId = user?.userId;
  const navigate = useNavigate();
  useEffect(() => {
    if (!targetId) return undefined;
    let active = true;
    setLoading(true);
    api
      .get(`/users/friend-status/${targetId}`)
      .then(({ data }) => {
        if (active) {
          setFriendStatus(data.status);
          setRequestId(data.requestId || null);
        }
      })
      .catch(() => {
        if (active) setFriendStatus("none");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [targetId]);
  if (!user) return null;

  // Hàm xử lý gửi lời mời kết bạn
  const handleSendFriendRequest = async () => {
    if (currentUserId === user._id) {
      toast.info("Đây là tài khoản của bạn!");
      return;
    }

    setLoading(true);
    try {
      // Giả lập API call
      const result = await addFriends(user.userId);
      if (!result.success)
        throw new Error(result.error || "Không thể gửi lời mời");

      toast.success(`Đã gửi lời mời kết bạn đến ${user.name}`);
      setFriendStatus("sent");
      setRequestId(result.data?._id);
    } catch (error) {
      console.error("Lỗi khi gửi lời mời kết bạn:", error);
      toast.error("Không thể gửi lời mời kết bạn");
    } finally {
      setLoading(false);
    }
  };

  // Hàm xử lý hủy lời mời kết bạn
  const handleCancelFriendRequest = async () => {
    setLoading(true);
    try {
      if (!requestId) throw new Error("Không tìm thấy lời mời");
      const result =
        friendStatus === "pending"
          ? await rejectFriendRequest(requestId)
          : await cancelFriendRequest(requestId);
      if (!result.success) throw new Error("Không thể xử lý lời mời");

      toast.info(`Đã hủy lời mời kết bạn với ${user.name}`);
      setFriendStatus("none");
    } catch (error) {
      console.error("Lỗi khi hủy lời mời:", error);
      toast.error("Không thể hủy lời mời");
    } finally {
      setLoading(false);
    }
  };

  // Hàm xử lý chấp nhận lời mời kết bạn
  const handleAcceptFriendRequest = async () => {
    setLoading(true);
    try {
      // TODO: Gọi API chấp nhận lời mời
      if (!requestId) throw new Error("Không tìm thấy lời mời");
      const result = await acceptFriendRequest(requestId);
      if (!result.success) throw new Error("Không thể chấp nhận lời mời");

      toast.success(`Đã chấp nhận lời mời kết bạn từ ${user.name}`);
      setFriendStatus("friends");
    } catch (error) {
      console.error("Lỗi khi chấp nhận lời mời:", error);
      toast.error("Không thể chấp nhận lời mời");
    } finally {
      setLoading(false);
    }
  };

  // Hàm xử lý xóa bạn bè
  const handleRemoveFriend = async () => {
    if (
      !window.confirm(
        `Bạn có chắc muốn xóa ${user.name} khỏi danh sách bạn bè?`,
      )
    ) {
      return;
    }

    setLoading(true);
    try {
      // TODO: Gọi API xóa bạn bè
      const result = await removeFriend(user.userId);
      if (!result.success) throw new Error("Không thể xóa bạn bè");

      toast.info(`Đã xóa ${user.name} khỏi danh sách bạn bè`);
      setFriendStatus("none");
    } catch (error) {
      console.error("Lỗi khi xóa bạn bè:", error);
      toast.error("Không thể xóa bạn bè");
    } finally {
      setLoading(false);
    }
  };

  // Format avatar URL
  const isCurrentUser = currentUserId === user._id;

  return (
    <Modal
      show
      onHide={onClose}
      centered
      scrollable
      className="community-member-dialog"
      aria-label="Thông tin thành viên"
    >
      <div className="user-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="user-modal-header">
          <h3>Thông tin thành viên</h3>
          <button
            className="user-modal-close"
            aria-label="Đóng thông tin thành viên"
            onClick={onClose}
          >
            <ForumIcon className="fa-solid fa-xmark" />
          </button>
        </div>

        {/* Avatar */}
        <div className="user-modal-avatar">
          <Avatar user={user} size={76} />
        </div>

        {/* Thông tin cơ bản */}
        <div className="user-modal-info">
          <h2 className="user-modal-name">
            <UserName user={user} name={user.name || user.username} />
          </h2>

          <div className="user-modal-stats">
            <div className="stat-item">
              <span className="stat-label">Level</span>
              <span className="stat-value">{user.level || 1}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">XP</span>
              <span className="stat-value">{user.xpPoints || 0}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Bài viết</span>
              <span className="stat-value">{user.postCount || 0}</span>
            </div>
          </div>

          {/* Badges */}
          <div className="user-modal-badges">
            {user.role === "admin" && (
              <span className="badge admin">
                <ForumIcon className="fa-solid fa-crown" /> Admin
              </span>
            )}
            {user.isPremium && (
              <span className="badge premium">
                <ForumIcon className="fa-solid fa-gem" /> Premium
              </span>
            )}
            <span className="badge level">
              <ForumIcon className="fa-solid fa-trophy" /> Cấp {user.level || 1}
            </span>
          </div>

          {/* Thông tin thêm */}
          <div className="user-modal-details">
            {user.email && (
              <div className="detail-item">
                <ForumIcon className="fa-solid fa-envelope" />
                <span>{user.email}</span>
              </div>
            )}

            <div className="detail-item">
              <ForumIcon className="fa-solid fa-calendar" />
              <span>
                {user.createdAt
                  ? "Tham gia: " +
                    new Date(user.createdAt).toLocaleDateString("vi-VN")
                  : "Thành viên cộng đồng THS English"}
              </span>
            </div>

            {user.bio && (
              <div className="detail-item bio">
                <ForumIcon className="fa-solid fa-quote-left" />
                <span>{user.bio}</span>
              </div>
            )}
          </div>
        </div>

        {/* Các nút hành động */}
        <div className="user-modal-actions">
          {isCurrentUser ? (
            <button
              className="btn-action edit-profile"
              onClick={() => navigate("/userprofile")}
            >
              <ForumIcon className="fa-solid fa-user-edit" /> Chỉnh sửa hồ sơ
            </button>
          ) : (
            <>
              {friendStatus === "none" && (
                <button
                  className="btn-action add-friend"
                  onClick={handleSendFriendRequest}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <ForumIcon className="fa-solid fa-spinner fa-spin" /> Đang
                      xử lý...
                    </>
                  ) : (
                    <>
                      <ForumIcon className="fa-solid fa-user-plus" /> Gửi lời
                      mời kết bạn
                    </>
                  )}
                </button>
              )}

              {friendStatus === "sent" && (
                <button
                  className="btn-action cancel-request"
                  onClick={handleCancelFriendRequest}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <ForumIcon className="fa-solid fa-spinner fa-spin" /> Đang
                      xử lý...
                    </>
                  ) : (
                    <>
                      <ForumIcon className="fa-solid fa-user-clock" /> Đã gửi
                      lời mời
                    </>
                  )}
                </button>
              )}

              {friendStatus === "pending" && (
                <div className="friend-request-buttons">
                  <button
                    className="btn-action accept"
                    onClick={handleAcceptFriendRequest}
                    disabled={loading}
                  >
                    <ForumIcon className="fa-solid fa-check" /> Chấp nhận
                  </button>
                  <button
                    className="btn-action decline"
                    onClick={handleCancelFriendRequest}
                    disabled={loading}
                  >
                    <ForumIcon className="fa-solid fa-times" /> Từ chối
                  </button>
                </div>
              )}

              {friendStatus === "friends" && (
                <div className="friend-actions">
                  <button
                    className="btn-action message"
                    onClick={() =>
                      navigate("/chatapp", { state: { friendId: user.userId } })
                    }
                  >
                    <ForumIcon className="fa-solid fa-comment" /> Nhắn tin
                  </button>
                  <button
                    className="btn-action remove"
                    aria-label="Hủy kết bạn"
                    title="Hủy kết bạn"
                    onClick={handleRemoveFriend}
                    disabled={loading}
                  >
                    {loading ? (
                      <ForumIcon className="fa-solid fa-spinner fa-spin" />
                    ) : (
                      <ForumIcon className="fa-solid fa-user-minus" />
                    )}
                  </button>
                </div>
              )}

              <button
                className="btn-action view-posts"
                onClick={() => onViewPosts?.(user)}
              >
                <ForumIcon className="fa-solid fa-file-lines" /> Xem bài viết
              </button>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="user-modal-footer">
          <button className="btn-close" onClick={onClose}>
            Đóng
          </button>
        </div>
      </div>
    </Modal>
  );
};
export default UserModal;
