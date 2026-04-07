import App from "./App";
import { registerRootComponent } from "expo";
import { getApp } from "@react-native-firebase/app";
import {
  getMessaging,
  getToken,
  setBackgroundMessageHandler,
} from "@react-native-firebase/messaging";
import notifee, { EventType } from "@notifee/react-native";
import { showCallNotification } from "./notifications";

notifee.onBackgroundEvent(async ({ type, detail }) => {
  if (type === EventType.ACTION_PRESS) {
    const actionId = detail.pressAction?.id;

    if (actionId === "decline") {
      await notifee.cancelNotification(detail.notification.id);
    }
  }
});

const messaging = getMessaging(getApp());

setBackgroundMessageHandler(messaging, async (remoteMessage) => {
  if (remoteMessage.data?.type === "incoming_call") {
    await showCallNotification(remoteMessage.data);
  }
  if (remoteMessage.data?.type === "call_ended") {
    await notifee.cancelAllNotifications();
  }
});

async function registerDevice() {
  try {
    const token = await getToken(messaging);
    console.log("FCM Token:", token);
  } catch (error) {
    console.error("Failed to get FCM token:", error);
  }
}

registerDevice();
registerRootComponent(App);
