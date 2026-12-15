import { createContext, useContext, useEffect, useRef, useState } from "react";
import api from "../utils/axios.config";
import { useAuth } from "../hooks/useAuth";
import { useSocket } from "./SocketContext";
const IdentityContext = createContext({});
export function IdentityProvider({ children }) {
  const { user, refreshUser } = useAuth(),
    { socket } = useSocket();
  const [directory, setDirectory] = useState({});
  const refreshRef = useRef(refreshUser);
  refreshRef.current = refreshUser;
  useEffect(() => {
    let alive = true;
    const load = () =>
      api
        .get("/users")
        .then((res) => {
          const rows = res.data?.items || res.data;
          if (alive && Array.isArray(rows))
            setDirectory(
              Object.fromEntries(
                rows.flatMap((u) => [
                  [u.userId, u],
                  [u._id, u],
                ]),
              ),
            );
        })
        .catch(() => {});
    setDirectory({});
    if (!user?.userId) return;
    load();
    const timer = setInterval(load, 60000);
    window.addEventListener("focus", load);
    return () => {
      alive = false;
      clearInterval(timer);
      window.removeEventListener("focus", load);
    };
  }, [user?.userId]);
  useEffect(() => {
    const refresh = () => refreshRef.current();
    window.addEventListener("progress:refresh", refresh);
    return () => window.removeEventListener("progress:refresh", refresh);
  }, []);
  useEffect(() => {
    if (!socket) return;
    const update = (data) => {
      if (data?.userId)
        setDirectory((old) => ({
          ...old,
          [data.userId]: { ...old[data.userId], ...data },
        }));
      refreshRef.current();
    };
    const publicUpdate = (data) => {
      if (data?.userId)
        setDirectory((old) => ({
          ...old,
          [data.userId]: { ...old[data.userId], ...data },
        }));
    };
    socket.on("progress:updated", update);
    socket.on("progress:public", publicUpdate);
    return () => {
      socket.off("progress:updated", update);
      socket.off("progress:public", publicUpdate);
    };
  }, [socket]);
  return (
    <IdentityContext.Provider
      value={{
        ...directory,
        ...(user ? { [user.userId]: user, [user._id]: user } : {}),
      }}
    >
      {children}
    </IdentityContext.Provider>
  );
}
export function useIdentity(userId) {
  return useContext(IdentityContext)?.[userId];
}
