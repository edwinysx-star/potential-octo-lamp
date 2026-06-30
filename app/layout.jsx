import "./globals.css";

export const metadata = {
  title: "绒光宠物洗护 | 温柔、干净、可预约的宠物护理店",
  description: "绒光宠物洗护提供猫狗洗护、造型修剪、SPA护理、除臭护理与上门接送预约服务。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
