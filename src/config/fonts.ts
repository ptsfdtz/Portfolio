import localFont from "next/font/local";

export const fontUbuntu = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/ubuntu/files/ubuntu-latin-400-normal.woff2",
      weight: "400",
    },
    {
      path: "../../node_modules/@fontsource/ubuntu/files/ubuntu-latin-500-normal.woff2",
      weight: "500",
    },
    {
      path: "../../node_modules/@fontsource/ubuntu/files/ubuntu-latin-700-normal.woff2",
      weight: "700",
    },
  ],
});

export const fontOleoScript = localFont({
  src: "../../node_modules/@fontsource/oleo-script/files/oleo-script-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-oleo",
});
