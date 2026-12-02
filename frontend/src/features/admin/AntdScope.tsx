import { StyleProvider } from "@ant-design/cssinjs";
import { App as AntApp, ConfigProvider, theme as antTheme } from "antd";
import arEG from "antd/locale/ar_EG";
import enUS from "antd/locale/en_US";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useTheme } from "@/context/ThemeContext";

/**
 * Ant Design lives only inside the admin UI. Every admin entry point wraps itself in this,
 * so visitors never download antd. Feeds it the current theme, language and text direction.
 */
export default function AntdScope({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  const { i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const dark = theme === "dark";

  return (
    // `layer` puts antd's CSS-in-JS into `@layer antd` so Tailwind utilities can override it (see index.css).
    <StyleProvider layer>
      <ConfigProvider
        direction={isAr ? "rtl" : "ltr"}
        locale={isAr ? arEG : enUS}
        theme={{
          algorithm: dark ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
          token: {
            colorPrimary: dark ? "#a9d7b7" : "#2c6945",
            colorBgBase: dark ? "#171e1a" : "#ffffff",
            borderRadius: 4,
            colorTextLightSolid: dark ? "#152119" : "#ffffff",
            fontFamily: "inherit",
          },
        }}
      >
        <AntApp component={false}>{children}</AntApp>
      </ConfigProvider>
    </StyleProvider>
  );
}
