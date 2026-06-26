export const KIT_FORM_UID = "b06dbd8bd1";
export const KIT_FORM_ID = "9608940";
export const KIT_FORM_ACTION = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`;
export const KIT_SCRIPT_SRC = `https://parvkasliwal.kit.com/${KIT_FORM_UID}/index.js`;

export const KIT_SUCCESS_MESSAGE =
  "You're in. Check your inbox to confirm your email and join the journey.";

export const KIT_FORM_OPTIONS = {
  settings: {
    after_subscribe: {
      action: "message",
      success_message: KIT_SUCCESS_MESSAGE,
      redirect_url: "",
    },
    powered_by: { show: false },
    recaptcha: { enabled: false },
  },
  version: "5",
} as const;
