import { useRef, useState } from 'react';
import { PanResponder, View } from 'react-native';

const THUMB = 16;
const KEYBOARD_STEP = 0.05;

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

export default function Slider({
  value,
  label,
  valueText,
  disabled = false,
  onSlidingStart,
  onValueChange,
  onSlidingComplete,
}) {
  const [width, setWidth] = useState(0);
  const trackWidth = useRef(0);
  const startX = useRef(0);
  const latest = useRef(value);
  const callbacks = useRef({});
  callbacks.current = { onSlidingStart, onValueChange, onSlidingComplete, disabled };

  function toValue(x) {
    const usable = trackWidth.current - THUMB;
    if (usable <= 0) return 0;
    return clamp((x - THUMB / 2) / usable);
  }

  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !callbacks.current.disabled,
      onMoveShouldSetPanResponder: () => !callbacks.current.disabled,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (event) => {
        startX.current = event.nativeEvent.locationX;
        latest.current = toValue(startX.current);
        callbacks.current.onSlidingStart?.(latest.current);
        callbacks.current.onValueChange?.(latest.current);
      },
      onPanResponderMove: (_event, gesture) => {
        latest.current = toValue(startX.current + gesture.dx);
        callbacks.current.onValueChange?.(latest.current);
      },
      onPanResponderRelease: () => {
        callbacks.current.onSlidingComplete?.(latest.current);
      },
      onPanResponderTerminate: () => {
        callbacks.current.onSlidingComplete?.(latest.current);
      },
    })
  ).current;

  function handleAccessibilityAction(event) {
    const direction = event.nativeEvent.actionName === 'increment' ? 1 : -1;
    const next = clamp(value + direction * KEYBOARD_STEP);
    onValueChange?.(next);
    onSlidingComplete?.(next);
  }

  const progress = clamp(value);
  const thumbLeft = progress * Math.max(width - THUMB, 0);

  return (
    <View
      {...responder.panHandlers}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{
        min: 0,
        max: 100,
        now: Math.round(progress * 100),
        text: valueText,
      }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={handleAccessibilityAction}
      onLayout={(event) => {
        trackWidth.current = event.nativeEvent.layout.width;
        setWidth(event.nativeEvent.layout.width);
      }}
      className={`h-9 justify-center ${disabled ? 'opacity-40' : ''}`}
    >
      <View className="pointer-events-none h-1.5 rounded-full bg-line">
        <View
          className="h-1.5 rounded-full bg-accent"
          style={{ width: thumbLeft + THUMB / 2 }}
        />
      </View>
      <View
        className="pointer-events-none absolute h-4 w-4 rounded-full bg-accent"
        style={{ left: thumbLeft }}
      />
    </View>
  );
}
