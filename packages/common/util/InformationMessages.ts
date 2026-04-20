import i18next from '@monorepo/common/i18n/i18n'


const InfoMessageTypes = ['error', 'info'] as const;
export type InfoMessageType = typeof InfoMessageTypes[number];

export const InfoHeader = {
    'no-access': i18next.t("common.infoMessages.noAccessTitle") ?? "Please sign in to view content.",
    'waiting-email-confirmation':  i18next.t("common.infoMessages.waitingEmailConfirmationTitle") ?? 'Waiting for confirmation. Please check your email.',
    'waiting-gymgroup-confirmation': i18next.t("common.infoMessages.waitingGymgroupConfirmationTitle") ?? "Waiting for confirmation. Please check your email.",
    'something-went-wrong': i18next.t("common.infoMessages.somethingWentWrongTitle") ?? "Something went wrong..."
}

export const InfoMessages = {
    'no-access': i18next.t("common.infoMessages.noAccess") ?? "Access denied, You don't have permission to access this page.",
    'waiting-email-confirmation':  i18next.t("common.infoMessages.waitingEmailConfirmation") ?? 'Please check your e-mails! We are waiting for you to confirm your e-mail address.',
    'waiting-gymgroup-confirmation': i18next.t("common.infoMessages.waitingGymgroupConfirmation") ?? "Your Request to create a Gymgroup-profile was sent to the admin. You will receive an email as soon as your Gym was approved.",
    'something-went-wrong': i18next.t("common.infoMessages.somethingWentWrong") ?? "Something went wrong. Please refresh your page."
}

export type InfoMessagesText = keyof typeof InfoMessages;
export type InfoHeaderText = keyof typeof InfoHeader;