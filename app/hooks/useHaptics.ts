import * as Haptics from "expo-haptics";
import { useCallback } from "react";

export const useHaptics = () => {
  return useCallback(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium), []);
};
