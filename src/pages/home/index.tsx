export default function Home() {
  const menuConfig = [
    { title: 'PDF to Word', path: '/pdfToWord' },
    { title: 'Format SVG', path: '/formatSvg' },
  ];
  return (
    <div>
      <h1>Home Page</h1>
      <main>
        <div className="flex justify-center">
          {menuConfig.map((item) => (
            <div
              key={item.path}
              className="m-4 w-40 h-20 border flex items-center justify-center rounded border-primary border-1 border-solid hover:shadow-lg"
            >
              <a href={item.path}>{item.title}</a>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
