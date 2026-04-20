import { Colors } from "./Colors";

export enum Textformats {
  Heading,
  SubHeading1,
  SubHeading2,
  Display,
  Body,
}

export type TypographyType = {
  type: Textformats;
  fontsize?: string;
  fontsizeWeb?: string;
  fontweight?: string;
  lineheight?: string;
  texttransform?: string;
  letterspacing?: string;
  color?: string;
  opacity?: string;
  textDecoration?: string;
  marginBlock?: number;
};

export type TypographiesType = {
  buttonTypo: TypographyType,
  smallRegular: TypographyType,
  smallBold: TypographyType,
  body1Regular: TypographyType,
  body1Light: TypographyType,
  body1Bold: TypographyType,
  body2Regular: TypographyType,
  body2Light: TypographyType,
  subheading1Regular: TypographyType,
  subheading1Light: TypographyType,
  subheading2Regular: TypographyType,
  subheading2Light: TypographyType,
  title: TypographyType,
  headline: TypographyType,
  display1: TypographyType,
  display2: TypographyType,
  display3: TypographyType,
  badgeTypo: TypographyType,
  inputLabel: TypographyType,
  inputText: TypographyType,
  linkText: TypographyType,
  fullName: TypographyType
}

export const Typography: TypographiesType = {
  buttonTypo: {
    type: Textformats.Body,
    fontsize: "15px",
    fontweight: "500",
    lineheight: "26px",
    texttransform: "uppercase",
    letterspacing: "0.04em",
  },

  smallRegular: {
    type: Textformats.Body,
    fontweight: "400",
    fontsize: "12px",
    lineheight: "18px",
    color: Colors.Grey500,
  },

  smallBold: {
    type: Textformats.Body,
    fontweight: "700",
    fontsize: "12px",
    lineheight: "26px",
    color: Colors.Grey500,
  },

  body1Regular: {
    type: Textformats.Body,
    fontweight: "400",
    fontsize: "12px",
    lineheight: "26px",
    color: Colors.Grey500,
  },

  body1Light: {
    type: Textformats.Body,
    fontweight: "300",
    fontsize: "16px",
    lineheight: "26px",
    color: Colors.Grey500,
  },

  body1Bold: {
    type: Textformats.Body,
    fontweight: "700",
    fontsize: "16px",
    lineheight: "32px",
    color: Colors.Grey500,
  },

  body2Regular: {
    type: Textformats.Body,
    fontweight: "400",
    fontsize: "18px",
    fontsizeWeb: "24px",
    lineheight: "28px",
    color: Colors.Grey500,
  },

  body2Light: {
    type: Textformats.Body,
    fontweight: "300",
    fontsize: "16px",
    lineheight: "28px",
    color: Colors.Grey500,
  },
  subheading1Regular: {
    type: Textformats.SubHeading1,
    fontweight: "400",
    fontsize: "20px",
    lineheight: "28px",
    color: Colors.Grey500,
    letterspacing: "-0.01em",
  },

  subheading1Light: {
    type: Textformats.SubHeading1,
    fontweight: "300",
    fontsize: "16px",
    lineheight: "28px",
    color: Colors.Grey500,
    letterspacing: "-0.01em",
  },

  subheading2Regular: {
    type: Textformats.SubHeading2,
    fontweight: "400",
    fontsize: "24px",
    fontsizeWeb: "34px",
    lineheight: "36px",
    color: Colors.Grey500,
    letterspacing: "-0.02em",
  },

  subheading2Light: {
    type: Textformats.SubHeading2,
    fontweight: "300",
    fontsize: "24px",
    lineheight: "36px",
    color: Colors.Grey500,
    letterspacing: "-0.02em",
  },

  title: {
    type: Textformats.Heading,
    fontweight: "300",
    fontsize: "24px",
    lineheight: "44px",
    color: Colors.Grey500,
    letterspacing: "-0.01em",
  },

  headline: {
    type: Textformats.Heading,
    fontweight: "400",
    fontsize: "40px",
    lineheight: "56px",
    color: Colors.Grey500,
    letterspacing: "-0.02em",
  },

  display1: {
    type: Textformats.Display,
    fontweight: "400",
    fontsize: "56px",
    lineheight: "64px",
    color: Colors.Grey500,
    letterspacing: "-0.02em",
  },

  display2: {
    type: Textformats.Display,
    fontweight: "400",
    fontsize: "80px",
    lineheight: "92px",
    color: Colors.Grey500,
    letterspacing: "-0.02em",
  },

  display3: {
    type: Textformats.Display,
    fontweight: "400",
    fontsize: "86px",
    lineheight: "96px",
    color: Colors.Grey500,
    letterspacing: "-0.02em",
    opacity: "0.2",
  },
  badgeTypo: {
    type: Textformats.Body,
    fontweight: "600",
    fontsize: "12px",
  },
  inputLabel: {
    type: Textformats.Body,
    fontweight: "400",
    fontsize: "14px",
  },
  inputText: {
    type: Textformats.Body,
    fontweight: "400",
    fontsize: "16px",
  },
  linkText: {
    type: Textformats.Body,
    fontweight: "400",
    fontsize: "12px",
    textDecoration: "underline"
  },
  fullName: {
    type: Textformats.Body,
    fontweight: "400",
    fontsize: "10px",
  }
};

export type TypographyTypes = keyof typeof Typography;
