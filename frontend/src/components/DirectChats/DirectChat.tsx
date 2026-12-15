import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { IoClose } from "react-icons/io5";

import useDirectChatStore from "../../store/directChatStore";
import useSocketStore from "../../store/socketStore";

import { DirectChatProps } from "../../types";
import classes from "./DirectChat.module.css";
import Avatar from "../Users/Avatar";

const DirectChat = ({
  _id,
  otherUserNickname,
  otherUserAvatarColor,
  otherUserAvatarImageUrl,
  onlineChecked,
}: DirectChatProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const active = location.pathname === `/me/${_id}`;

  const { getDirectChat, closeDirectChat } = useDirectChatStore();
  const { currentRoom } = useSocketStore();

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

  // 다이렉트 채팅방 닫기 처리
  const closeDirectChatHandler = async (): Promise<void> => {
    await closeDirectChat(_id);
    await getDirectChat();

    // 현재 채팅방에 있을 경우 홈으로 이동
    if (currentRoom === _id) {
      navigate("/");
    }
  };

  return (
    <div
      className={`${classes["direct-chat-wrapper"]} ${
        active ? classes.active : ""
      }`}
      onMouseEnter={mouseEnterHandler}
      onMouseLeave={mouseLeaveHandler}
    >
      <Link
        to={`${_id}`}
        className={classes["direct-chat"]}
      >
        <Avatar
          nickname={otherUserNickname}
          avatarImageUrl={otherUserAvatarImageUrl}
          avatarColor={otherUserAvatarColor}
          onlineChecked={onlineChecked}
          showOnlineDot={true}
        />

        <div className={classes["direct-chat-nickname"]}>
          {otherUserNickname}
        </div>
      </Link>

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
          {otherUserNickname}
        </div>
      )}

      <button
        // className={classes["direct-chat-close"]}
        className={`${classes["direct-chat-close"]} ${
          isNarrowScreen ? classes["direct-chat-close-narrow"] : ""
        }`}
        onClick={closeDirectChatHandler}
      >
        <IoClose
          className={classes["direct-chat-close-icon"]}
          // className={`${classes["direct-chat-close-icon"]} ${isNarrowScreen ? classes["direct-chat-close-icon-narrow"] : ""}`}
        />
      </button>
    </div>
  );
};

export default DirectChat;
