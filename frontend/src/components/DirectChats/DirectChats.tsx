import { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";

import { Coords } from "../../types";

import useOutsideClick from "../Friends/hooks/useOutsideClick";

import DirectChat from "./DirectChat";
import useAuthStore from "../../store/authStore";
import useGroupChatStore from "../../store/groupChatStore";
import useDirectChatStore from "../../store/directChatStore";
import useFriendStore from "../../store/friendStore";
import GroupChatInviteList from "../GroupChats/GroupChatInviteList";

import { MailPlus } from "lucide-react";

import classes from "./DirectChats.module.css";

const DirectChats = () => {
  const { isLoggedIn, userInfo } = useAuthStore();
  const { getGroupChatInvites, groupChatInvites } = useGroupChatStore();
  const { directChats, getDirectChat } = useDirectChatStore();
  const { onlineFriends, loadOnlineFriends } = useFriendStore();

  const [groupChatInviteOpen, setGroupChatInviteOpen] = useState(false);
  const [coords, setCoords] = useState<Coords | null>(null);

  // 로그인 시 그룹 채팅 초대, 다이렉트 채팅, 온라인 친구 목록 조회
  useEffect(() => {
    if (isLoggedIn) {
      getGroupChatInvites();
      getDirectChat();
      loadOnlineFriends();
    }
  }, [isLoggedIn, getGroupChatInvites, getDirectChat, loadOnlineFriends]);

  // 좁은 화면에서 큰 화면 변경 시 실행
  useEffect(() => {
    // 화면 너비가 800px 이하인지 확인하는 미디어 쿼리 객체 생성
    const mediaQuery = window.matchMedia("(max-width: 800px)");

    // 미디어 쿼리 조건이 변경될 때 실행
    const handleResize = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        setGroupChatInviteOpen(false);
      }
    };

    // 화면 크기가 변경되어 미디어 쿼리 조건이 바뀌면 handleResize 실행
    mediaQuery.addEventListener("change", handleResize);

    // 컴포넌트가 언마운트도리 때 이벤트 리스너 제거
    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  // 그룹 채팅 초대 목록 외부 클릭 시 프로필 닫기
  // useEffect(() => {
  //   const outsideClickHandler = (event: MouseEvent) => {
  //     const inviteMenuEl = document.getElementById(
  //       "group-chat-invite-list-portal"
  //     );

  //     if (!inviteMenuEl) return;

  //     const target = event.target as HTMLElement;

  //     // 포털 내부 무시
  //     if (inviteMenuEl.contains(target)) return;

  //     // 그룹 채팅 초대 목록 버튼 내부 무시
  //     if (target.closest(".group-chat-invite-trigger")) return;

  //     setGroupChatInviteOpen(false);
  //   };

  //   document.addEventListener("mousedown", outsideClickHandler);

  //   return () => {
  //     document.removeEventListener("mousedown", outsideClickHandler);
  //   };
  // }, []);

  useOutsideClick({
    onOutsideClick: () => setGroupChatInviteOpen(false),
    contentId: "group-chat-invite-list-portal",
    excludeSelector: ".group-chat-invite-trigger",
  });

  // 다이렉트 채팅 목록에 상대방 정보와 온라인 상태 추가
  const filteredDirectChats = useMemo(() => {
    // 온라인 상태인 친구들의 ID 목록 추출
    const onlineFriendIds = onlineFriends.map((friend) =>
      friend.requester.id === userInfo?._id
        ? friend.receiver.id
        : friend.requester.id
    );

    return directChats.map((directChat) => {
      // 현재 로그인한 사용자를 제외한 상대방 정보 추출
      const otherUser = directChat.participants.find(
        (participant) => participant._id !== userInfo?._id
      );

      // 상대방의 온라인 여부 확인
      const onlineChecked = onlineFriendIds.includes(otherUser?._id ?? "");

      return {
        ...directChat,
        otherUser,
        onlineChecked,
      };
    });
  }, [directChats, onlineFriends, userInfo?._id]);

  // 좁은 화면 사용자 메뉴
  const groupChatInviteHandler = (event: React.MouseEvent) => {
    // 현재 화면이 800px 이하인지 확인
    const isNarrowScreen = window.matchMedia("(max-width: 800px)").matches;

    // 좁은 화면이 아니라면 메뉴를 열거나 닫지 않음
    if (!isNarrowScreen) return;

    const userProfileHeight = 337;
    const viewportPadding = 10;

    const rect = event?.currentTarget.getBoundingClientRect();

    const top = Math.min(
      rect.top,
      window.innerHeight - userProfileHeight - viewportPadding
    );

    setCoords({ top, left: rect.right + 10 });
    setGroupChatInviteOpen((prev) => !prev);
  };

  return (
    <>
      <div>
        {/* 다이렉트 채팅 목록 */}
        {filteredDirectChats.map((filteredDirectChat) => (
          <DirectChat
            key={filteredDirectChat._id}
            _id={filteredDirectChat._id}
            otherUserId={filteredDirectChat.otherUser?._id ?? ""}
            otherUserNickname={
              filteredDirectChat.otherUser?.nickname ?? "알 수 없음"
            }
            otherUserAvatarColor={
              filteredDirectChat.otherUser?.avatarColor ?? "#ccc"
            }
            otherUserAvatarImageUrl={
              filteredDirectChat.otherUser?.avatarImageUrl ?? ""
            }
            onlineChecked={filteredDirectChat.onlineChecked}
          />
        ))}
      </div>

      {/* 그룹 채팅 초대 목록 */}
      {groupChatInvites.length > 0 && (
        <div className={classes["group-chat-invite-section"]}>
          <div className={classes["group-chat-invite-header"]}>그룹 초대</div>

          <div
            className={`${classes["group-chat-invite-icon"]} group-chat-invite-trigger`}
            onClick={groupChatInviteHandler}
          >
            <span className={classes["group-chat-invite-count"]}>
              {groupChatInvites.length > 99 ? "99" : groupChatInvites.length}
            </span>
            <MailPlus />
          </div>

          <ul className={classes["group-chat-invite-list"]}>
            {groupChatInvites.map((groupChatInvite) => (
              <GroupChatInviteList
                key={groupChatInvite._id}
                groupChatId={groupChatInvite.roomId}
                groupChatInviteId={groupChatInvite._id}
                requester={groupChatInvite.requester}
                requesterNickname={groupChatInvite.requesterNickname}
                roomTitle={groupChatInvite.roomTitle}
                status={groupChatInvite.status}
                kstDate={groupChatInvite.kstDate}
                participantCount={groupChatInvite.participantCount}
                avatarColor={groupChatInvite.avatarColor}
                avatarImageUrl={groupChatInvite.avatarImageUrl}
              />
            ))}
          </ul>

          {groupChatInviteOpen &&
            coords &&
            createPortal(
              <ul
                className={classes["group-chat-invite-menu-list"]}
                style={{
                  position: "fixed",
                  top: coords.top,
                  left: coords.left,
                }}
              >
                {groupChatInvites.map((groupChatInvite) => (
                  <GroupChatInviteList
                    key={groupChatInvite._id}
                    groupChatId={groupChatInvite.roomId}
                    groupChatInviteId={groupChatInvite._id}
                    requester={groupChatInvite.requester}
                    requesterNickname={groupChatInvite.requesterNickname}
                    roomTitle={groupChatInvite.roomTitle}
                    status={groupChatInvite.status}
                    kstDate={groupChatInvite.kstDate}
                    participantCount={groupChatInvite.participantCount}
                    avatarColor={groupChatInvite.avatarColor}
                    avatarImageUrl={groupChatInvite.avatarImageUrl}
                  />
                ))}
              </ul>,
              document.getElementById("group-chat-invite-list-portal")!
            )}
        </div>
      )}
    </>
  );
};

export default DirectChats;
