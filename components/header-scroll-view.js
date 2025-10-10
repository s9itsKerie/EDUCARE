import { StyleSheet } from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue
} from "react-native-reanimated";

import { ThemedView } from "@/components/themed-view";

export default function HeaderScrollView({
  children,
  headerImage,
  headerBackgroundColor,
}) {
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  return (
    <ThemedView style={styles.container}>
      <Animated.ScrollView onScroll={scrollHandler} scrollEventThrottle={16}>
        <Animated.View
          style={[
            styles.header,
            {
              backgroundColor: headerBackgroundColor.light,
              pointerEvents: "none",
            },
            // Removed headerAnimatedStyle - image now scrolls normally with content
          ]}
        >
          {headerImage}
        </Animated.View>
        <ThemedView style={styles.content}>{children}</ThemedView>
      </Animated.ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 610, // ← THIS is your image background height!
    overflow: "hidden",
  },
  content: {
    flex: 1,
    padding: 32,
    gap: 16,
    overflow: "hidden",
    marginTop: 50, // Push the content background down to show more image
    borderTopLeftRadius: 20, // Optional: add rounded corners for better design
    borderTopRightRadius: 20,
  },
});
