import { Colors } from "@monorepo/common/util/Colors";

export type BadgeProps = {
    text: string,
    type: BadgeType,
    isSmall?: boolean
}

export const BadgeCollection = {
    "warning": Colors.WarningRed,
    "lila": Colors.Lila100,
    "yellow": Colors.Yellow300,
    "blue": Colors.Blue300,
    "green": Colors.Green300,
    "subtle": Colors.Grey100,
}

export type BadgeType = keyof typeof BadgeCollection;