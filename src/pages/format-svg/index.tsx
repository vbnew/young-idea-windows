import { useNavigate } from 'react-router-dom';

export default function FormatSvg() {
  const nav = useNavigate();
  return (
    <div>
      <h1>Format SVG Page</h1>
      <button onClick={() => nav(-1)}>返回</button>
    </div>
  );
}
