import { useEffect, useRef } from "react";

interface UseOutsideClickProps {
  onOutsideClick: () => void;
  // eventType?: "mousedown" | "click";

  insideId?: string;
  insideSelector?: string;
  insideRef?: React.RefObject<HTMLElement | null>;

  ignoreSelector?: string;
  ignoreRef?: React.RefObject<HTMLElement | null>;

  // isActive?: boolean;
  // onContextMenu?: (event: MouseEvent) => void;
}

const useOutsideClick = ({
  onOutsideClick,
  // eventType = "mousedown",

  insideId,
  insideSelector,
  insideRef,

  ignoreSelector,
  ignoreRef,

  // isActive = true,
  // onContextMenu,
}: UseOutsideClickProps) => {
  // 최신 콜백을 보관하여 이벤트 리스너가 오래된 콜백을 참조하지 않도록 처리
  const callbackRef = useRef(onOutsideClick);
  // const contextMenuCallbackRef = useRef(onContextMenu);

  callbackRef.current = onOutsideClick;
  // contextMenuCallbackRef.current = onContextMenu;

  useEffect(() => {
    // if (!isActive) return;

    const outsideClickHandler = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      const insideEl =
        insideRef?.current ??
        (insideId
          ? document.getElementById(insideId)
          : insideSelector
            ? document.querySelector(insideSelector)
            : null);

      const ignoreEl =
        ignoreRef?.current ??
        (ignoreSelector ? document.querySelector(ignoreSelector) : null);

      // 내부 요소 클릭 무시
      if (insideEl?.contains(target)) return;

      // 제외 요소 클릭 무시
      if (ignoreEl?.contains(target)) return;

      callbackRef.current();
    };

    // const contextMenuHandler = (event: MouseEvent) => {
    //   contextMenuCallbackRef.current?.(event);
    // };

    document.addEventListener("mousedown", outsideClickHandler);

    // if (onContextMenu) {
    //   document.addEventListener("contextmenu", contextMenuHandler);
    // }

    return () => {
      document.removeEventListener("mousedown", outsideClickHandler);
      // document.removeEventListener("contextmenu", contextMenuHandler);
    };
  }, [insideId, insideSelector, insideRef, ignoreSelector, ignoreRef]);
};

export default useOutsideClick;

// const useOutsideClick = ({
//   onOutsideClick,
//   isActive = true,
// }: UseOutsideClickProps) => {
//   useEffect(() => {
//     if (!isActive) return;

//     const outsideClickHandler = (event: MouseEvent) => {
//       // 외부 클릭 감지 로직
//       onOutsideClick();
//     };

//     document.addEventListener("mousedown", outsideClickHandler);

//     return () => {
//       document.removeEventListener("mousedown", outsideClickHandler);
//     };
//   }, [onOutsideClick, isActive]);
// };
