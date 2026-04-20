export const ButtonSizes = {
  sm: {
    width: "auto",
    height: "34px",
  },
  md: {
    width: "326px",
    height: "51px",
  },
};

export type ButtonSize = keyof typeof ButtonSizes;

export const IconSizes = {
  xs: {
    width: "15px",
  },
  sm: {
    width: "20px",
  },
  md: {
    width: "25px",
  },
  base: {
    width: "30px",
  },
  lg: {
    width: "35px",
  },
  xl: {
    width: "40px",
  },
};
export type IconSize = keyof typeof IconSizes;

type IconButtonType = {
  width: string;
  height: string;
  iconSize: IconSize;
};

type IconButtonSizesType = {
  sm: IconButtonType;
  md: IconButtonType;
  base: IconButtonType;
};

export const IconButtonSizes: IconButtonSizesType = {
  sm: {
    width: "28px",
    height: "28px",
    iconSize: "xs",
  },
  md: {
    width: "32px",
    height: "32px",
    iconSize: "sm",
  },
  base: {
    width: "40px",
    height: "40px",
    iconSize: "sm",
  },
};

export type IconButtonSize = keyof typeof IconButtonSizes;

type InputFieldTypesWidths = {
  textArea: string;
  textField: string;
  dropDown: string;
  multipleValueCheckBox: string;
  popup: string;
};

export type InputWidths = {
  base: InputFieldTypesWidths,
  md: InputFieldTypesWidths,
  sm: InputFieldTypesWidths
}

export const InputFieldWidthDefinition: InputWidths = {
  base: {
    textArea: "420px",
    textField: "420px",
    dropDown: "420px",
    multipleValueCheckBox: "405px",
    popup: "420px"
  },
  md: {
    textArea: "400px",
    textField: "400px",
    dropDown: "385px",
    multipleValueCheckBox: "385px",
    popup: "460px"
  },
  sm: {
    textArea: "325px",
    textField: "325px",
    dropDown: "310px",
    multipleValueCheckBox: "310px",
    popup: "385px"
  }
}

export type InputSize = keyof typeof InputFieldWidthDefinition;
