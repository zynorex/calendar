import './globals.css';

export const metadata = {
  title: 'Wall Calendar — Interactive Day Range Selector',
  description: 'A beautiful, interactive wall calendar component with day range selection, integrated notes, and seasonal hero images. Built with Next.js.',
  keywords: ['calendar', 'wall calendar', 'date range', 'interactive', 'notes'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
