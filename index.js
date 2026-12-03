var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.js
var index_exports = {};
__export(index_exports, {
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);
var import_common = require("@vendetta/metro/common");
var import_metro = require("@vendetta/metro");
var MESSAGE = "\u0645\u0631\u062D\u0628\u0627 \u0643\u064A\u0641 \u064A\u0645\u0643\u0646\u0646\u064A \u0645\u0633\u0627\u0639\u062F\u062A\u0643";
var SENT_CHATS = /* @__PURE__ */ new Set();
var lastChannelId = null;
var lock = false;
var SelectedChannelStore = (0, import_metro.findByProps)("getChannelId", "getVoiceChannelId");
function sendGreeting(channelId) {
  if (!channelId || lock || SENT_CHATS.has(channelId)) return;
  lock = true;
  SENT_CHATS.add(channelId);
  try {
    if (import_common.MessageActions?.sendMessage) {
      import_common.MessageActions.sendMessage(channelId, { content: MESSAGE }, void 0, {});
    }
  } catch (_) {
  }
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
var index_default = {
  onLoad() {
    import_common.FluxDispatcher.subscribe("CHANNEL_SELECT", onChannelSelect);
  },
  onUnload() {
    import_common.FluxDispatcher.unsubscribe("CHANNEL_SELECT", onChannelSelect);
  }
};
