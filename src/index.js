import { FluxDispatcher, MessageActions } from "@vendetta/metro/common";
import { findByProps } from "@vendetta/metro";

const MESSAGE = "مرحبا كيف يمكنني مساعدتك";
const SENT_CHATS = new Set();
let lastChannelId = null;
let lock = false;

const SelectedChannelStore = findByProps("getChannelId", "getVoiceChannelId");

function sendGreeting(channelId) {
  if (!channelId || lock || SENT_CHATS.has(channelId)) return;

  lock = true;
  SENT_CHATS.add(channelId);

  try {
    if (MessageActions?.sendMessage) {
      MessageActions.sendMessage(channelId, { content: MESSAGE }, undefined, {});
    }
  } catch (_) {}

  setTimeout(() => {
    lock = false;
  }, 250);
}

function onChannelSelect(payload) {
  const channelId = payload?.channelId || SelectedChannelStore?.getChannelId?.();
  if (!channelId || channelId === lastChannelId) return;

  lastChannelId = channelId;
  sendGreeting(channelId);
}

export default {
  onLoad() {
    FluxDispatcher.subscribe("CHANNEL_SELECT", onChannelSelect);
  },
  onUnload() {
    FluxDispatcher.unsubscribe("CHANNEL_SELECT", onChannelSelect);
  }
};
