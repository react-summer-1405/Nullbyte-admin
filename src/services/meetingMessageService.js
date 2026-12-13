import { ID, Query } from "appwrite";
import { tablesDB, realtime } from "./appwriteClient";

const DATABASE_ID = "nullbyte-meetings-db";
const TABLE_ID = "meeting-messages";

// دریافت پیام‌های قبلی جلسه
export const getMeetingMessages = async (meetingId) => {
  if (!meetingId) return [];

  const response = await tablesDB.listRows({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    queries: [
      Query.equal("meetingId", [meetingId]),
      Query.orderAsc("createdAt"),
      Query.limit(500),
    ],
  });

  return response.rows || [];
};

// ذخیره پیام مدیر یا شرکت‌کننده
export const sendMeetingMessage = async ({
  meetingId,
  message,
  senderId = "admin",
  senderName = "مدیر جلسه",
  senderRole = "admin",
}) => {
  const cleanMessage = message?.trim();

  if (!meetingId) {
    throw new Error("شناسه جلسه مشخص نیست.");
  }

  if (!cleanMessage) {
    throw new Error("متن پیام نمی‌تواند خالی باشد.");
  }

  return tablesDB.createRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: ID.unique(),
    data: {
      meetingId,
      senderId,
      senderName,
      message: cleanMessage,
      createdAt: new Date().toISOString(),
      senderRole,
    },
  });
};

// دریافت زنده پیام‌های جدید
export const subscribeMeetingMessages = (
  meetingId,
  onMessage
) => {
  const channel = `databases.${DATABASE_ID}.tables.${TABLE_ID}.rows`;

  const unsubscribe = realtime.subscribe(
    channel,
    (response) => {
      const row = response.payload;

      const isCreateEvent = response.events?.some((event) =>
        event.endsWith(".create")
      );

      if (
        isCreateEvent &&
        row?.meetingId === meetingId
      ) {
        onMessage(row);
      }
    }
  );

  return unsubscribe;
};