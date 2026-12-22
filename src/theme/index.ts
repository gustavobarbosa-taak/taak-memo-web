import { getThemeByProfile } from "@global/styles/theme";
import type { Brand } from "@global/styles/semantics";

// Cores do app Memo: azul nos registros de horas, rosa no reembolso, verde na hora extra.
export const memoColors = {
  primary: "#1AA0F0",
  refund: "#D71969",
  extraHour: "#86CA47",
  food: "#E99125",
  transport: "#9A47C1",
  other: "#919191",
  ink: "#1D1D1D",
  loginBackground: "#181818",
} as const;

const memoBrand: Brand = {
  primary: {
    tint1: "#E3F2FA",
    tint2: "#B3DAF9",
    tint3: "#7CC6F5",
    coreContrast: "#0F86CF",
    core: memoColors.primary,
    shade1: "#0F86CF",
    shade2: "#005486",
    shade3: "#003A5E",
  },
  secondary: {
    tint1: "#FAE3ED",
    tint2: "#F3B6CF",
    tint3: "#E8709F",
    coreContrast: "#B5125A",
    core: memoColors.refund,
    shade1: "#B5125A",
    shade2: "#8A0E45",
    shade3: "#5E0930",
  },
  tertiary: {
    tint1: "#EEF7E4",
    tint2: "#D3ECBA",
    tint3: "#B0DC85",
    coreContrast: "#5E9A28",
    core: memoColors.extraHour,
    shade1: "#6BAA32",
    shade2: "#4E7F22",
    shade3: "#345617",
  },
  quaternary: {
    tint1: "#FCEFDD",
    tint2: "#F7D4A6",
    tint3: "#F0B565",
    coreContrast: "#B86A10",
    core: memoColors.food,
    shade1: "#C9771A",
    shade2: "#985911",
    shade3: "#663C0B",
  },
};

const memoFont = "var(--font-general-sans), system-ui, sans-serif";

// O kit traz a Inter gravada em cada estilo de texto; o Memo usa a General Sans.
function swapFont<T>(value: T): T {
  if (typeof value === "string") {
    return (value.startsWith('"Inter"') ? memoFont : value) as T;
  }
  if (Array.isArray(value)) return value.map(swapFont) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, swapFont(item)])) as T;
  }
  return value;
}

export const memoTheme = swapFont(getThemeByProfile("light", { brand: memoBrand }));
