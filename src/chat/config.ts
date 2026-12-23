// Microsoft Bookings: the owner's public "30 minutes meeting" page. Microsoft does not allow
// this page inside an iframe, so the site links to it with a button.
export const BOOKING_URL =
  "https://bookings.cloud.microsoft/bookwithme/user/f37dfc07bb7b41098c7c70e73712b226@redfoxx.be/meetingtype/uoAH8RhRM0y5uNN8mQ91zw2?anonymous&ismsaljsauthenabled&ep=mlink";
export const WHATSAPP_NUMBER = "32456369848";
export const CHAT_ENDPOINT = "/api/chat.php";

/**
 * Rollout switch: true = the chat button is visible for every visitor.
 * Set to false to hide it again (pages keep working; ?chat=1 still previews it).
 */
export const CHAT_PUBLIC = true;

export const MAX_USER_MESSAGES = 20;
export const MAX_CHARS = 1000;
