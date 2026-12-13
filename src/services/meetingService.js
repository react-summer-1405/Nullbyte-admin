
import { ID, Query } from "appwrite";
import { tablesDB } from "./appwriteClient";

const DATABASE_ID = "nullbyte-meetings-db";
const TABLE_ID = "meetings";

// ========================================
// دریافت جلسات
// ========================================

export const getMeetings = async () => {
  const response = await tablesDB.listRows({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    queries: [Query.orderAsc("startAt")],
  });

  return response.rows;
};

// ========================================
// ایجاد جلسه
// ========================================

export const createMeeting = async (meetingData) => {
  return await tablesDB.createRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: ID.unique(),
    data: {
      ...meetingData,
      isStarted: false,
      isEnded: false,
    },
  });
};

// ========================================
// شروع جلسه
// بدون محدودیت زمانی
// ========================================

export const startMeeting = async (meetingId) => {
  if (!meetingId) {
    throw new Error("شناسه جلسه معتبر نیست");
  }

  // بررسی وضعیت فعلی جلسه
  const meeting = await tablesDB.getRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: meetingId,
  });

  if (meeting.isEnded === true) {
    throw new Error("این جلسه قبلاً پایان یافته است");
  }

  // مدیر هر زمانی بخواهد می‌تواند شروع کند
  return await tablesDB.updateRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: meetingId,
    data: {
      isStarted: true,
      isEnded: false,
    },
  });
};

// ========================================
// پایان جلسه
// ========================================

export const endMeeting = async (meetingId) => {
  if (!meetingId) {
    throw new Error("شناسه جلسه معتبر نیست");
  }

  const meeting = await tablesDB.getRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: meetingId,
  });

  if (meeting.isStarted !== true) {
    throw new Error("این جلسه هنوز شروع نشده است");
  }

  if (meeting.isEnded === true) {
    throw new Error("این جلسه قبلاً پایان یافته است");
  }

  return await tablesDB.updateRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: meetingId,
    data: {
      isEnded: true,
    },
  });
};

// ========================================
// حذف جلسه
// ========================================

export const deleteMeeting = async (meetingId) => {
  if (!meetingId) {
    throw new Error("شناسه جلسه معتبر نیست");
  }

  return await tablesDB.deleteRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: meetingId,
  });
};

// ========================================
// تست اتصال
// ========================================

export const testMeetingsConnection = async () => {
  try {
    const response = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
      queries: [Query.limit(1)],
    });

    console.log(
      "MEETINGS CONNECTION SUCCESS:",
      response.rows
    );

    return true;
  } catch (error) {
    console.error("MEETINGS CONNECTION ERROR:", error);
    return false;
  }
};
