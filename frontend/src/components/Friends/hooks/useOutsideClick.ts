import { useEffect, useRef } from "react";

interface UseOutsideClickProps {
  onOutsideClick: () => void;

  contentId?: string;
  contentSelector?: string;
  contentRef?: React.RefObject<HTMLElement | null>;

  excludeSelector?: string;
  excludeRef?: React.RefObject<HTMLElement | null>;
}

const useOutsideClick = ({
  onOutsideClick,

  contentId,
  contentSelector,
  contentRef,

  excludeSelector,
  excludeRef,
}: UseOutsideClickProps) => {
  // 최신 콜백을 보관하여 이벤트 리스너가 오래된 콜백을 참조하지 않도록 처리
  const callbackRef = useRef(onOutsideClick);

  callbackRef.current = onOutsideClick;

  useEffect(() => {
    const outsideClickHandler = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      const contentEl =
        contentRef?.current ??
        (contentId
          ? document.getElementById(contentId)
          : contentSelector
            ? document.querySelector(contentSelector)
            : null);

      // 내부 콘텐츠가 없으면 처리 중단
      if (!contentEl) return;

      // 내부 요소 클릭 무시
      if (contentEl?.contains(target)) return;

      // 제외 대상 Ref 내부 클릭 무시
      if (excludeRef?.current?.contains(target)) return;

      // 제외 대상 Selector 내부 클릭 무시
      if (excludeSelector && target.closest(excludeSelector)) return;

      // 외부 클릭 처리
      callbackRef.current();
    };

    document.addEventListener("mousedown", outsideClickHandler);

    return () => {
      document.removeEventListener("mousedown", outsideClickHandler);
    };
  }, [contentId, contentSelector, contentRef, excludeSelector, excludeRef]);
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
