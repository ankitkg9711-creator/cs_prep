// Inline script that applies the saved theme before first paint,
// preventing a light-to-dark flash on load. Static-export safe.
export function ThemeScript() {
  const code = `
    (function() {
      try {
        var k = 'dsssb-cs:theme';
        var s = localStorage.getItem(k);
        var m = window.matchMedia('(prefers-color-scheme: dark)').matches;
        var t = s || (m ? 'dark' : 'light');
        if (t === 'dark') document.documentElement.classList.add('dark');
      } catch (e) {}
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
