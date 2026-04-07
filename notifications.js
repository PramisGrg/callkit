import notifee, {
  AndroidCategory,
  AndroidImportance,
} from "@notifee/react-native";

export async function showCallNotification(data) {
  const channelId = await notifee.createChannel({
    id: "incoming_call",
    name: "Incoming Calls",
    importance: AndroidImportance.HIGH,
    sound: "ringtone",
    vibration: true,
  });

  await notifee.displayNotification({
    title: "Incoming Call",
    body: data.callerName ?? "Someone is calling...",
    data,
    android: {
      channelId,
      category: AndroidCategory.CALL,
      importance: AndroidImportance.HIGH,
      ongoing: true,
      fullScreenAction: { id: "default" },
      actions: [
        {
          title: "✅ Accept",
          pressAction: { id: "accept", launchActivity: "default" },
        },
        {
          title: "❌ Decline",
          pressAction: { id: "decline" },
        },
      ],
    },
  });
}
