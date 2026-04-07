import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { getApp } from "@react-native-firebase/app";
import { getMessaging, onMessage } from "@react-native-firebase/messaging";
import notifee, { AuthorizationStatus, EventType } from "@notifee/react-native";
import { showCallNotification } from "./notifications";

export default function App() {
  useEffect(() => {
    const ensureNotificationPermission = async () => {
      const settings = await notifee.requestPermission();

      if (settings.authorizationStatus < AuthorizationStatus.AUTHORIZED) {
        console.warn("Notification permission was not granted.");
      }
    };

    ensureNotificationPermission();

    const messaging = getMessaging(getApp());

    const unsubFCM = onMessage(messaging, async (remoteMessage) => {
      if (remoteMessage.data?.type === "incoming_call") {
        await showCallNotification(remoteMessage.data);
      }
      if (remoteMessage.data?.type === "call_ended") {
        await notifee.cancelAllNotifications();
      }
    });
    const unsubNotifee = notifee.onForegroundEvent(({ type, detail }) => {
      if (type === EventType.ACTION_PRESS) {
        if (detail.pressAction?.id === "accept") {
          console.log("Call accpeted");
        }
        if (detail.pressAction?.id === "decline") {
          notifee.cancelNotification(detail.notification.id);
        }
      }
    });

    return () => {
      unsubFCM();
      unsubNotifee();
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
