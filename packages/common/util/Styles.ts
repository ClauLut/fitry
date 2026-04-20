import { Colors } from "./Colors";
import { Typography } from "./Typography";

export const BORDER_RADIUS_CONTAINER = "20px";

export const BORDER_THIN_STYLES = {
  borderRadius: BORDER_RADIUS_CONTAINER,
  border: `1px solid ${Colors.Grey200}`,
  padding: "12px",
};

export const BORDER_THIN_STYLES_INVERSE = {
  borderRadius: BORDER_RADIUS_CONTAINER,
  border: `1px solid ${Colors.Grey200}`,
  padding: "-12px",
};

export const CARD_STYLES = {
  height: "92px",
  maxWidth: "420px",
  borderRadius: BORDER_THIN_STYLES.borderRadius,
  border: BORDER_THIN_STYLES.border,
};

export const INPUT_STYLES = {
  borderRadius: "30px",
  border: `1px solid ${Colors.Grey300}`,
  backgroundColor: Colors.White,
  paddingLeft: "30px",
  paddingRight: "30px",
  fontFamily: "'inter', sans serif",
  fontSize: Typography.inputText.fontsize,
  fontWeight: Typography.inputText.fontweight,
};

export const TEXT_INPUT_STYLES = {
  height: "50px",
  ...INPUT_STYLES,
};

export const NUMBER_INPUT_STYLES = {
  height: "3rem",
  width: "3rem",
  borderRadius: "30px",
  border: `1px solid ${Colors.Grey300}`,
  backgroundColor: Colors.White,
  paddingLeft: "1rem",
  paddingRight: "1rem",
  fontFamily: "'inter', sans serif",
  fontSize: Typography.inputText.fontsize,
  fontWeight: Typography.inputText.fontweight,
};

export const TEXT_AREA_STYLES = {
  height: "100px",
  paddingTop: "15px",
  ...INPUT_STYLES,
};

export const DROPDOWN_STYLES = {
  minHeight: "48px",
  border: `1px solid ${Colors.Grey300}`,
  backgroundColor: Colors.White,
  paddingLeft: "30px",
  paddingRight: "45px",
  paddingTop: "12px",
  paddingBottom: "12px",
  fontFamily: "'inter', sans serif",
  fontSize: Typography.inputText.fontsize,
  fontWeight: Typography.inputText.fontweight,
  borderRadius: "30px 30px 0px 0px",
};

export const DROPDOWN_POPUP_STYLES = {
  zIndex: 5,
  borderRadius: "0px 0px 30px 30px",
  border: `1px solid ${Colors.Grey300}`,
  backgroundColor: Colors.White,
};

export const TRAINING_OVERVIEW_CONTAINER = {
  maxWidth: "440px",
};

export const TRAINING_CREATE_CONTAINER = {
  maxWidth: "512px",
};

export const BUTTONS_CONTAINER = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
  gap: "0.5rem",
};
