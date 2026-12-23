export const metadata = {
  title: "ሰብሊ ሀበሻ | Sebli Habesha",
  description: "የሀበሻ ቀሚስ፣ ነጠላ፣ ጋቢ እና የወንዶች ባህላዊ ልብሶች"
};

export default function RootLayout({ children }) {
  return (
    <html lang="am">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, -apple-system, sans-serif",
          backgroundColor: "#faf7f2",
          color: "#1f1a17"
        }}
      >
        {children}
      </body>
    </html>
  );
}
