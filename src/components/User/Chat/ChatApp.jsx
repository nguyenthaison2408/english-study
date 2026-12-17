import { MessageCircle, ArrowUpRight } from "lucide-react";
import SideBar from "../SideBar";
import React, { useEffect, useState, useCallback, useRef } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";
import { FaArrowLeft } from "../../UI/Icons";
import "./ChatApp.scss";

import { useAuth } from "../../../hooks/useAuth";
import { useSocket } from "../../../contexts/SocketContext";
import chatService from "../../../services/chatService";

const ChatApp = () => {
  const { user, isAuthenticated, getFriend } = useAuth();
  const { onlineUsers } = useSocket(); // Lấy thông tin socket
  const navigate = useNavigate();
  const location = useLocation();
  const openedFromProfile = useRef(false);

  const [friends, setFriends] = useState([]);
  const [friendsLoading, setFriendsLoading] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);

  const pollingIntervalRef = useRef(null);
  useEffect(() => {
    if (openedFromProfile.current || !location.state?.friendId) return;
    const target = friends.find(
      (friend) => friend.userId === location.state.friendId,
    );
    if (target) {
      openedFromProfile.current = true;
      setSelectedFriend(target);
    }
  }, [friends, location.state?.friendId]);

  const loadFriends = useCallback(async () => {
    try {
      setFriendsLoading(true);
      const result = await getFriend();

      if (result.success && Array.isArray(result.data)) {
        //  Gắn trạng thái online cho từng friend
        const friendsWithStatus = result.data.map((friend) => ({
          ...friend,
          isOnline: onlineUsers.includes(friend.userId),
        }));
        setFriends(friendsWithStatus);
      } else {
        setFriends([]);
      }
    } catch (err) {
      console.error("Load friends error:", err);
      setFriends([]);
    } finally {
      setFriendsLoading(false);
    }
  }, [getFriend, onlineUsers]);

  useEffect(() => {
    setFriends((previous) =>
      previous.map((friend) => ({
        ...friend,
        isOnline: onlineUsers.includes(friend.userId),
      })),
    );
  }, [onlineUsers]);

  const loadChats = useCallback(async () => {
    try {
      const data = await chatService.getChats();
      setChats(Array.isArray(data) ? data : []);

      if (selectedFriend) {
        const updatedChat = (Array.isArray(data) ? data : []).find(
          (c) =>
            (c.user1 === user.userId && c.user2 === selectedFriend.userId) ||
            (c.user2 === user.userId && c.user1 === selectedFriend.userId),
        );
        setSelectedChat(updatedChat || null);
      }
    } catch (err) {
      console.error("Load chats error:", err);
      setChats([]);
    }
  }, [selectedFriend, user?.userId]);

  useEffect(() => {
    const onMessage = () => {
      loadChats();
    };
    window.addEventListener("new-message", onMessage);
    return () => window.removeEventListener("new-message", onMessage);
  }, [loadChats]);

  const handleSelectFriend = (friend) => {
    setSelectedFriend(friend);

    const chat = chats.find(
      (c) =>
        (c.user1 === user.userId && c.user2 === friend.userId) ||
        (c.user2 === user.userId && c.user1 === friend.userId),
    );

    setSelectedChat(chat || null);
  };

  const handleMessageSent = useCallback(async () => {
    await loadChats();
  }, [loadChats]);

  useEffect(() => {
    if (isAuthenticated) {
      loadFriends();
      loadChats();

      pollingIntervalRef.current = setInterval(() => {
        loadChats();
      }, 3000);

      return () => {
        if (pollingIntervalRef.current) {
          clearInterval(pollingIntervalRef.current);
        }
      };
    }
  }, [isAuthenticated, loadFriends, loadChats]);

  const handleGoBack = () => {
    navigate("/userprofile");
  };

  if (!isAuthenticated) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "#18191a",
        }}
      >
        <div className="nav-header">
          <button className="btn-back" onClick={handleGoBack}>
            <FaArrowLeft className="icon" /> Quay lại hồ sơ
          </button>
        </div>
        <div
          className="chat-empty"
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
          }}
        >
          Vui lòng đăng nhập để chat 💬
        </div>
      </div>
    );
  }

  return (
    <div
      className={
        "chat-page-wrapper private-messages " +
        (selectedFriend ? "has-selection" : "")
      }
    >
      <SideBar />
      <header className="private-chat-heading">
        <div>
          <span className="private-chat-mark">
            <MessageCircle size={22} />
          </span>
          <div>
            <h1>Trò chuyện cùng bạn học</h1>
            <p>
              THS English <span aria-hidden="true">/</span> Kết nối & luyện
              TOEIC
            </p>
          </div>
        </div>
        <Link to="/chatpage">
          Trợ lý AI <ArrowUpRight size={16} />
        </Link>
      </header>
      <div className="chat-app" style={{ flex: 1, overflow: "hidden" }}>
        <ChatList
          users={friends}
          loading={friendsLoading}
          selectedUser={selectedFriend}
          onSelect={handleSelectFriend}
        />

        <ChatWindow
          key={selectedFriend?.userId || "empty"}
          friend={
            friends.find((f) => f.userId === selectedFriend?.userId) ||
            selectedFriend
          }
          chat={selectedChat}
          currentUserId={user.userId}
          onBack={() => setSelectedFriend(null)}
          onMessageSent={handleMessageSent}
        />
      </div>
    </div>
  );
};

export default ChatApp;
