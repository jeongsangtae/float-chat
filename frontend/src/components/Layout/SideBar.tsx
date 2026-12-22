import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BsFillChatSquareFill } from "react-icons/bs";
import { LuLogOut } from "react-icons/lu";
import { IoMdAddCircle, IoMdSettings } from "react-icons/io";

import useOutsideClick from "../Friends/hooks/useOutsideClick";

import useAuthStore from "../../store/authStore";
import useModalStore from "../../store/modalStore";
import useSocketStore from "../../store/socketStore";
import useFriendStore from "../../store/friendStore";

import GroupChats from "../GroupChats/GroupChats";
import GroupChatForm from "../GroupChats/GroupChatForm";
import UserSettings from "../Users/UserSettings";

import classes from "./SideBar.module.css";
import GroupChatConfirm from "../GroupChats/GroupChatConfirm";
import Avatar from "../Users/Avatar";

interface SideBarProps {
  onLeaveChatRoom: () => void;
}

const SideBar = ({ onLeaveChatRoom }: SideBarProps) => {
  const { isLoggedIn, userInfo, renewToken, refreshTokenExp, logout } =
    useAuthStore();
  const { activeModal, toggleModal } = useModalStore();
  const { disconnect } = useSocketStore();
  const { friendRequests } = useFriendStore();

  const navigate = useNavigate();
  const location = useLocation();

  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const active = location.pathname === "/me"; // 홈 버튼 기준 경로

  // 앱이 처음 로드될 때 로그인 상태 확인
  useEffect(() => {
    const renewTokens = async () => {
      if (isLoggedIn) {
        await refreshTokenExp();
        await renewToken();
      }
    };

    renewTokens();
  }, [isLoggedIn, renewToken, refreshTokenExp]);

  // 좁은 화면에서 큰 화면 변경 시 실행
  useEffect(() => {
    // 화면 너비가 960px 이하인지 확인하는 미디어 쿼리 객체 생성
    const mediaQuery = window.matchMedia("(max-width: 960px)");

    // 미디어 쿼리 조건이 변경될 때 실행
    const handleResize = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        setUserMenuOpen(false);
      }
    };

    // 화면 크기가 변경되어 미디어 쿼리 조건이 바뀌면 handleResize 실행
    mediaQuery.addEventListener("change", handleResize);

    // 컴포넌트가 언마운트도리 때 이벤트 리스너 제거
    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  // 사용자 정보 메뉴 외부 클릭 시 프로필 닫기
  // useEffect(() => {
  //   const outsideClickHandler = (event: MouseEvent) => {
  //     const userInfoMenuEl = document.querySelector(
  //       `.${classes["user-info-menu"]}`
  //     );

  //     if (!userInfoMenuEl) return;

  //     const target = event.target as HTMLElement;

  //     // 포털 내부 무시
  //     if (userInfoMenuEl.contains(target)) return;

  //     // 사용자 정보 메뉴 내부 무시
  //     if (target.closest(".user-info-menu-trigger")) return;

  //     setUserMenuOpen(false);
  //   };

  //   document.addEventListener("mousedown", outsideClickHandler);

  //   return () => {
  //     document.removeEventListener("mousedown", outsideClickHandler);
  //   };
  // }, []);

  useOutsideClick({
    onOutsideClick: () => setUserMenuOpen(false),
    contentSelector: `.${classes["user-info-menu"]}`,
    excludeSelector: ".user-info-menu-trigger",
  });

  // 사용자 설정 모달 열기
  const userSettingHandler = (): void => {
    toggleModal("userSettings", "PATCH", {
      _id: userInfo?._id,
      nickname: userInfo?.nickname,
      avatarColor: userInfo?.avatarColor,
      avatarImageUrl: userInfo?.avatarImageUrl,
    });
  };
  // 로그아웃 처리
  const logoutHandler = async (): Promise<void> => {
    await logout();
    disconnect();
    navigate("/login");
  };

  // 내가 받은 친구 요청만 추출
  const receiverRequests = friendRequests.filter(
    (friendRequest) => friendRequest.receiver === userInfo?._id
  );

  const isElectron = Boolean(window.electronAPI?.isElectron);

  // 좁은 화면 사용자 메뉴
  const userMenuHandler = () => {
    // 현재 화면이 960px 이하인지 확인
    const isNarrowScreen = window.matchMedia("(max-width: 960px)").matches;

    // 좁은 화면이 아니라면 메뉴를 열거나 닫지 않음
    if (!isNarrowScreen) return;

    setUserMenuOpen((prev) => !prev);
  };

  return (
    <div className={`${classes.sidebar} ${isElectron ? classes.electron : ""}`}>
      <div className={classes["sidebar-scroll"]}>
        <div className={classes["sidebar-top"]}>
          {isLoggedIn && (
            <>
              <button
                className={`${classes["home-button"]} ${active ? classes.active : ""}`}
                onClick={onLeaveChatRoom}
              >
                <span className={classes.indicator} />
                <BsFillChatSquareFill className={classes["chat-icon"]} />
                <div className={`${classes.eye} ${classes["left-eye"]}`}></div>
                <div className={`${classes.eye} ${classes["right-eye"]}`}></div>

                {receiverRequests.length > 0 && (
                  <div className={classes["friend-request-badge"]}>
                    <span className={classes["friend-request-count"]}>
                      {receiverRequests.length > 99
                        ? "99"
                        : receiverRequests.length}
                    </span>
                  </div>
                )}
              </button>

              <GroupChats />
            </>
          )}

          {/* 그룹 채팅방 생성 / 관리 */}
          {isLoggedIn && (
            <div>
              <button
                className={classes["group-chat-form-button"]}
                onClick={() => toggleModal("groupChatForm")}
              >
                <IoMdAddCircle />
              </button>

              {activeModal === "groupChatForm" && (
                <GroupChatForm onToggle={() => toggleModal("groupChatForm")} />
              )}

              {activeModal === "groupChatConfirm" && (
                <GroupChatConfirm
                  onToggle={() => toggleModal("groupChatConfirm")}
                />
              )}
            </div>
          )}
        </div>
      </div>

      {/* 로그인한 사용자 정보 */}
      {isLoggedIn && (
        <div className={`${classes["user-info"]} user-info-menu-trigger`}>
          <div className={classes["user-info-left"]}>
            <button
              className={classes["user-info-avatar-button"]}
              onClick={userMenuHandler}
            >
              <Avatar
                nickname={userInfo?.nickname ?? ""}
                avatarImageUrl={userInfo?.avatarImageUrl ?? null}
                avatarColor={userInfo?.avatarColor ?? null}
                onlineChecked={isLoggedIn}
                showOnlineDot={true}
              />
            </button>

            <p className={classes["user-info-nickname"]}>
              {userInfo?.nickname}
            </p>
          </div>
          <div className={classes["user-info-right"]}>
            <button
              className={classes["user-info-edit"]}
              onClick={userSettingHandler}
            >
              <IoMdSettings />
            </button>
            <button
              className={classes.logout}
              onClick={logoutHandler}
            >
              <LuLogOut />
            </button>
          </div>

          {userMenuOpen && (
            <div className={classes["user-info-menu"]}>
              <div className={classes["user-info-top"]}>
                <Avatar
                  nickname={userInfo?.nickname ?? ""}
                  avatarImageUrl={userInfo?.avatarImageUrl ?? null}
                  avatarColor={userInfo?.avatarColor ?? null}
                  onlineChecked={isLoggedIn}
                  showOnlineDot={true}
                />

                <p className={classes["user-info-menu-nickname"]}>
                  {userInfo?.nickname}
                </p>
              </div>

              <div className={classes.underline}></div>

              <div className={classes["user-info-bottom"]}>
                <button
                  className={classes["user-info-menu-edit"]}
                  onClick={userSettingHandler}
                >
                  <IoMdSettings />
                  <span>사용자 설정</span>
                </button>
                <button
                  className={classes["user-info-menu-logout"]}
                  onClick={logoutHandler}
                >
                  <LuLogOut />
                  <span>로그아웃</span>
                </button>
              </div>
            </div>
          )}

          {activeModal === "userSettings" && (
            <UserSettings onToggle={() => toggleModal("userSettings")} />
          )}
        </div>
      )}
    </div>
  );
};

export default SideBar;
