export const Colors = {
  LilaText: "#663DAD",
  Lila500: "#663DAD",
  Lila300: "#B892FC",
  Lila100: "#E2D1FF",
  YellowText: "#9C6E00",
  Yellow500: "#FFBF22",
  Yellow300: "#FDD371",
  Yellow100: "#FFECBD",
  BlueText: "#007CC2",
  Blue500: "#7ACFFF",
  Blue300: "#ADE1FF",
  Blue100: "#D4EEFF",
  GreenText: "#097D56",
  Green500: "#8ED764",
  Green300: "#B0F18B",
  Green100: "#C9FFAB",
  Grey500: "#454545",
  Grey400: "#787777",
  Grey300: "#CBD5E1",
  Grey200: "#CBD5E1",
  Grey100: "#F5F5F5",
  White: "#FFFFFF",
  Black: "#000000",
  ErrorRed: "#D32F2F",
  WarningRed: "#FF866B",
  WarningOrange: "#ED6C02",
};

export const darkColors = [Colors.Lila500, Colors.Blue500, Colors.Yellow500, Colors.Green500];


export type ColorCollectionType = {
  _text: string;
  _background: string;
};

type ColorCollectionsType = {
  lila: ColorCollectionType;
  yellow: ColorCollectionType;
  blue: ColorCollectionType;
  green: ColorCollectionType;
};

export const ColorCollections: ColorCollectionsType = {
  lila: {
    _text: Colors.LilaText,
    _background: Colors.Lila100,
  },
  yellow: {
    _text: Colors.YellowText,
    _background: Colors.Yellow100,
  },
  blue: {
    _text: Colors.BlueText,
    _background: Colors.Blue100,
  },
  green: {
    _text: Colors.GreenText,
    _background: Colors.Green100,
  },
};

export const DarkMode = {
  Text: Colors.Grey100,
};

export const LightMode = {
  Text: Colors.Grey500,
};

export const Theme: ThemesType = {
  lila: {
    primary: {
      bgColor: Colors.Lila500,
      borderColor: Colors.Lila500,
      textColor: Colors.White,
    },
    secondary: {
      bgColor: Colors.White,
      borderColor: Colors.Lila500,
      textColor: Colors.Lila500,
    },
    disabled: {
      bgColor: Colors.Lila100,
      borderColor: Colors.Lila100,
      textColor: Colors.White,
    },
    warning: {
      bgColor: Colors.WarningOrange,
      borderColor: Colors.WarningOrange,
      textColor: Colors.White,
    },
  },
  blue: {
    primary: {
      bgColor: Colors.Blue500,
      borderColor: Colors.Blue500,
      textColor: Colors.Grey500,
    },
    secondary: {
      bgColor: Colors.White,
      borderColor: Colors.Blue500,
      textColor: Colors.Blue500,
    },
    disabled: {
      bgColor: Colors.Blue100,
      borderColor: Colors.Blue100,
      textColor: Colors.White,
    },
    warning: {
      bgColor: Colors.WarningOrange,
      borderColor: Colors.WarningOrange,
      textColor: Colors.White,
    },
  },
  green: {
    primary: {
      bgColor: Colors.Green500,
      borderColor: Colors.Green500,
      textColor: Colors.Grey500,
    },
    secondary: {
      bgColor: Colors.White,
      borderColor: Colors.Green500,
      textColor: Colors.Green500,
    },
    disabled: {
      bgColor: Colors.Green100,
      borderColor: Colors.Green100,
      textColor: Colors.White,
    },
    warning: {
      bgColor: Colors.WarningOrange,
      borderColor: Colors.WarningOrange,
      textColor: Colors.White,
    },
  },
  yellow: {
    primary: {
      bgColor: Colors.Yellow500,
      borderColor: Colors.Yellow500,
      textColor: Colors.Grey500,
    },
    secondary: {
      bgColor: Colors.White,
      borderColor: Colors.Yellow500,
      textColor: Colors.Yellow500,
    },
    disabled: {
      bgColor: Colors.Yellow100,
      borderColor: Colors.Yellow100,
      textColor: Colors.White,
    },
    warning: {
      bgColor: Colors.WarningOrange,
      borderColor: Colors.WarningOrange,
      textColor: Colors.White,
    },
  },
};

type ThemesType = {
  lila: ThemeType;
  blue: ThemeType;
  green: ThemeType;
  yellow: ThemeType;
};

type ThemeType = {
  primary: ThemeTypeStyles;
  secondary: ThemeTypeStyles;
  disabled: ThemeTypeStyles;
  warning: ThemeTypeStyles;
};

type ThemeTypeStyles = {
  bgColor: string;
  borderColor: string;
  textColor: string;
};


export type Themes = keyof typeof Theme;
export type ColorType = keyof typeof Colors;


export const getRandomColorByIndex = (index: number) => {
  let colorTheme = "Lila";
  let modulo = index % 4;
  const brightness = randomBrightness();
  
  switch(modulo) {
    case 0: 
      colorTheme = brightness == "500" ? Colors.Lila500 : (brightness == "300" ? Colors.Lila300 : Colors.Lila100);
      break;
    case 1: 
    colorTheme = brightness == "500" ? Colors.Green500 : (brightness == "300" ? Colors.Green300 : Colors.Green100);
      break;
    case 2: 
      colorTheme = brightness == "500" ? Colors.Blue500 : (brightness == "300" ? Colors.Blue300 : Colors.Blue100);
      break;
    case 3: 
      colorTheme = brightness == "500" ? Colors.Yellow500 : (brightness == "300" ? Colors.Yellow300 : Colors.Yellow100);
      break;
    default: 
      colorTheme = brightness == "500" ? Colors.Lila500 : (brightness == "300" ? Colors.Lila300 : Colors.Lila100);
      break;
  }

  return colorTheme;
}

export const randomBrightness = (): string => {
  const rnd = Math.floor(Math.random()*3);
  if(rnd === 0) {
    return "500";
  } else if(rnd === 1) {
    return "300"
  } else if(rnd ===21) {
    return "500"
  } else {
    return "100"
  }
};