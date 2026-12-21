import { IPlatformFlags } from "@daap/integration/core/i-platform-flags";

export const platformFlags: IPlatformFlags = {
  hasAccountUI: true,
  hasLibraryMedia: true,
  hasLibraryVideoMedia: import.meta.env.VITE_ENABLE_VIDEO_LIBRARY === "true",
  hasAiTextAssistant: true,
  hasLayoutsButton: true,
  hasHomeLinkInSearch: true,
  hasWpSaveButton: false,
  hasWpHomePage: false,
  hasWpContainerClass: false,
  requiresAuth: true,
  hasUserAccount: true,
  hasPendingTemplateRedirect: true,
};
