import { useState, useEffect, useRef, RefObject } from 'react';
import { useTheme } from '../context/ThemeContext';

interface GestureOptions {
  swipeThreshold?: number;
  longPressDelay?: number;
  doubleTapDelay?: number;
  preventDefaultTouchEvents?: boolean;
}

interface GestureHandlers {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  onTap?: () => void;
  onDoubleTap?: () => void;
  onLongPress?: () => void;
  onPinchIn?: () => void;
  onPinchOut?: () => void;
  onRotate?: (angle: number) => void;
}

interface GestureState {
  isSwiping: boolean;
  isLongPressing: boolean;
  startX: number;
  startY: number;
  lastTap: number;
  pinchDistance: number | null;
  rotationAngle: number | null;
}

/**
 * Custom hook for handling touch gestures in a mobile-first application
 */
export const useGestureControls = <T extends HTMLElement>(
  ref: RefObject<T>,
  handlers: GestureHandlers = {},
  options: GestureOptions = {}
) => {
  const { animations } = useTheme();
  
  // Default options
  const {
    swipeThreshold = 50,
    longPressDelay = 500,
    doubleTapDelay = 300,
    preventDefaultTouchEvents = true
  } = options;
  
  // Skip gesture handling if animations are disabled
  const enableGestures = animations !== 'none';
  
  // Gesture state
  const [gestureState, setGestureState] = useState<GestureState>({
    isSwiping: false,
    isLongPressing: false,
    startX: 0,
    startY: 0,
    lastTap: 0,
    pinchDistance: null,
    rotationAngle: null
  });
  
  // Refs for timers
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);
  
  // Calculate distance between two touch points
  const getDistance = (touches: TouchList): number => {
    if (touches.length < 2) return 0;
    
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };
  
  // Calculate rotation angle between two touch points
  const getRotationAngle = (touches: TouchList, startAngle: number | null): number => {
    if (touches.length < 2) return 0;
    
    const angle = Math.atan2(
      touches[1].clientY - touches[0].clientY,
      touches[1].clientX - touches[0].clientX
    ) * 180 / Math.PI;
    
    if (startAngle === null) return angle;
    
    let rotation = angle - startAngle;
    
    // Normalize rotation to -180 to 180 degrees
    if (rotation > 180) rotation -= 360;
    if (rotation < -180) rotation += 360;
    
    return rotation;
  };
  
  // Handle touch start
  const handleTouchStart = (e: TouchEvent) => {
    if (!enableGestures) return;
    
    if (preventDefaultTouchEvents) {
      e.preventDefault();
    }
    
    const touch = e.touches[0];
    
    // Start long press timer
    if (handlers.onLongPress) {
      longPressTimer.current = setTimeout(() => {
        setGestureState(prev => ({ ...prev, isLongPressing: true }));
        handlers.onLongPress?.();
      }, longPressDelay);
    }
    
    // Handle multi-touch for pinch and rotation
    if (e.touches.length === 2) {
      const initialDistance = getDistance(e.touches);
      const initialAngle = getRotationAngle(e.touches, null);
      
      setGestureState(prev => ({
        ...prev,
        pinchDistance: initialDistance,
        rotationAngle: initialAngle
      }));
    } else {
      // Single touch handling
      setGestureState(prev => ({
        ...prev,
        isSwiping: true,
        startX: touch.clientX,
        startY: touch.clientY,
        pinchDistance: null,
        rotationAngle: null
      }));
    }
  };
  
  // Handle touch move
  const handleTouchMove = (e: TouchEvent) => {
    if (!enableGestures || !gestureState.isSwiping) return;
    
    if (preventDefaultTouchEvents) {
      e.preventDefault();
    }
    
    // Clear long press timer if user moves finger
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
    
    // Handle multi-touch gestures
    if (e.touches.length === 2 && gestureState.pinchDistance !== null) {
      // Handle pinch
      const currentDistance = getDistance(e.touches);
      const pinchDelta = currentDistance - gestureState.pinchDistance;
      
      if (Math.abs(pinchDelta) > swipeThreshold) {
        if (pinchDelta > 0 && handlers.onPinchOut) {
          handlers.onPinchOut();
          setGestureState(prev => ({ ...prev, pinchDistance: currentDistance }));
        } else if (pinchDelta < 0 && handlers.onPinchIn) {
          handlers.onPinchIn();
          setGestureState(prev => ({ ...prev, pinchDistance: currentDistance }));
        }
      }
      
      // Handle rotation
      if (gestureState.rotationAngle !== null && handlers.onRotate) {
        const rotation = getRotationAngle(e.touches, gestureState.rotationAngle);
        handlers.onRotate(rotation);
      }
    }
  };
  
  // Handle touch end
  const handleTouchEnd = (e: TouchEvent) => {
    if (!enableGestures) return;
    
    if (preventDefaultTouchEvents) {
      e.preventDefault();
    }
    
    // Clear long press timer
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
    
    // Handle tap and double tap
    if (!gestureState.isLongPressing && 
        Math.abs(e.changedTouches[0].clientX - gestureState.startX) < 10 && 
        Math.abs(e.changedTouches[0].clientY - gestureState.startY) < 10) {
      
      const now = Date.now();
      const timeSinceLastTap = now - gestureState.lastTap;
      
      if (timeSinceLastTap < doubleTapDelay && handlers.onDoubleTap) {
        handlers.onDoubleTap();
        setGestureState(prev => ({ ...prev, lastTap: 0 })); // Reset last tap
      } else {
        if (handlers.onTap) {
          handlers.onTap();
        }
        setGestureState(prev => ({ ...prev, lastTap: now }));
      }
    }
    // Handle swipe gestures
    else if (gestureState.isSwiping) {
      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - gestureState.startX;
      const deltaY = touch.clientY - gestureState.startY;
      
      // Determine swipe direction if threshold is met
      if (Math.abs(deltaX) > swipeThreshold || Math.abs(deltaY) > swipeThreshold) {
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
          // Horizontal swipe
          if (deltaX > 0 && handlers.onSwipeRight) {
            handlers.onSwipeRight();
          } else if (deltaX < 0 && handlers.onSwipeLeft) {
            handlers.onSwipeLeft();
          }
        } else {
          // Vertical swipe
          if (deltaY > 0 && handlers.onSwipeDown) {
            handlers.onSwipeDown();
          } else if (deltaY < 0 && handlers.onSwipeUp) {
            handlers.onSwipeUp();
          }
        }
      }
    }
    
    // Reset gesture state
    setGestureState({
      isSwiping: false,
      isLongPressing: false,
      startX: 0,
      startY: 0,
      lastTap: gestureState.lastTap, // Preserve for double tap detection
      pinchDistance: null,
      rotationAngle: null
    });
  };
  
  // Handle touch cancel
  const handleTouchCancel = () => {
    if (!enableGestures) return;
    
    // Clear long press timer
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
    
    // Reset gesture state
    setGestureState({
      isSwiping: false,
      isLongPressing: false,
      startX: 0,
      startY: 0,
      lastTap: gestureState.lastTap, // Preserve for double tap detection
      pinchDistance: null,
      rotationAngle: null
    });
  };
  
  // Set up event listeners
  useEffect(() => {
    if (!enableGestures || !ref.current) return;
    
    const element = ref.current;
    
    element.addEventListener('touchstart', handleTouchStart, { passive: !preventDefaultTouchEvents });
    element.addEventListener('touchmove', handleTouchMove, { passive: !preventDefaultTouchEvents });
    element.addEventListener('touchend', handleTouchEnd, { passive: !preventDefaultTouchEvents });
    element.addEventListener('touchcancel', handleTouchCancel, { passive: true });
    
    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchmove', handleTouchMove);
      element.removeEventListener('touchend', handleTouchEnd);
      element.removeEventListener('touchcancel', handleTouchCancel);
      
      // Clear any pending timers
      if (longPressTimer.current) {
        clearTimeout(longPressTimer.current);
      }
    };
  }, [
    ref, 
    enableGestures, 
    preventDefaultTouchEvents,
    handlers.onSwipeLeft,
    handlers.onSwipeRight,
    handlers.onSwipeUp,
    handlers.onSwipeDown,
    handlers.onTap,
    handlers.onDoubleTap,
    handlers.onLongPress,
    handlers.onPinchIn,
    handlers.onPinchOut,
    handlers.onRotate
  ]);
  
  return {
    isGestureEnabled: enableGestures
  };
};

export default useGestureControls;
