interface viewportPositionProps {
  height: number;
  padding?: number;
}

const useViewportPosition = (
  element: HTMLElement,
  { height, padding = 10 }: viewportPositionProps
) => {
  const rect = element.getBoundingClientRect();

  const top = Math.min(rect.top, window.innerHeight - height - padding);

  return { top, rect };
};

export default useViewportPosition;
