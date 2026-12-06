import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import DirectChats from "./DirectChats";
import { FaUserFriends } from "react-icons/fa";

import useFriendStore from "../../store/friendStore";
import useAuthStore from "../../store/authStore";

import classes from "./DirectChatSidebar.module.css";

interface DirectChatSidebarProps {
  onToggle: () => void;
}

const DirectChatSidebar = ({ onToggle }: DirectChatSidebarProps) => {
  const location = useLocation();

  const active = location.pathname === `/me`;

  const { userInfo } = useAuthStore();
  const { friendRequests } = useFriendStore();

  // 툴팁 위치
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  // 툴팁 표시 여부
  const [showTooltip, setShowTooltip] = useState<boolean>(false);

  // 현재 화면이 800px 이하인지 확인하고 상태로 관리
  const [isNarrowScreen, setIsNarrowScreen] = useState(
    window.matchMedia("(max-width: 800px)").matches
  );

  // 좁은 화면에서 큰 화면 변경 시 실행
  useEffect(() => {
    // 화면 너비가 800px 이하인지 확인하는 미디어 쿼리 객체 생성
    const mediaQuery = window.matchMedia("(max-width: 800px)");

    // 미디어 쿼리 조건이 변경될 때 실행
    const handleResize = (event: MediaQueryListEvent) => {
      setIsNarrowScreen(event.matches);

      if (!event.matches) {
        setShowTooltip(false);
      }
    };

    // 화면 크기가 변경되어 미디어 쿼리 조건이 바뀌면 handleResize 실행
    mediaQuery.addEventListener("change", handleResize);

    // 컴포넌트가 언마운트도리 때 이벤트 리스너 제거
    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  // 마우스를 올리면 제목 툴팁 표시
  const mouseEnterHandler = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isNarrowScreen) return;

    const rect = e.currentTarget.getBoundingClientRect();

    setTooltipPos({
      x: rect.right + 8,
      y: rect.top + rect.height / 2,
    });

    setShowTooltip(true);
  };

  // 마우스가 벗어나면 툴팁 숨김
  const mouseLeaveHandler = () => {
    setShowTooltip(false);
  };

  // 받은 친구 요청만 추출
  const receiverRequests = friendRequests.filter(
    (friendRequest) => friendRequest.receiver === userInfo?._id
  );

  const isElectron = Boolean(window.electronAPI?.isElectron);

  return (
    <div
      className={`${classes["sub-sidebar"]} ${
        isElectron ? classes.electron : ""
      }`}
    >
      <div className={classes["sub-sidebar-scroll"]}>
        <div
          className={`${classes.friend} ${active ? classes.active : ""}`}
          onClick={onToggle}
          onMouseEnter={mouseEnterHandler}
          onMouseLeave={mouseLeaveHandler}
        >
          <div className={classes["friend-left"]}>
            <div className={classes["friend-icon"]}>
              <FaUserFriends />
            </div>
            <span className={classes["friend-text"]}>친구</span>
          </div>

          {/* 마우스를 올리면 전체 제목 툴팁 표시 */}
          {showTooltip && (
            <div
              className={classes["tooltip-text"]}
              style={{
                position: "fixed",
                left: tooltipPos.x,
                top: tooltipPos.y,
                transform: "translateY(-50%)",
              }}
            >
              친구
            </div>
          )}

          {receiverRequests.length > 0 && (
            <div
              className={`${classes["friend-right"]} ${isNarrowScreen ? classes["friend-right-narrow"] : ""}`}
            >
              <span className={classes["friend-request-count"]}>
                {receiverRequests.length > 99 ? "99" : receiverRequests.length}
              </span>
            </div>
          )}
        </div>

        <div className={classes.underline}></div>

        <div className={classes["direct-chat-text"]}>다이렉트 채팅방</div>

        <DirectChats />
      </div>
    </div>
  );
};

export default DirectChatSidebar;
