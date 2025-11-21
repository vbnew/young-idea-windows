// import { ipcRenderer } from 'electron';
import { useNavigate } from 'react-router-dom';
import useIpc from '../../hooks/useIpc';
import { useState } from 'react';

export default function PdfToWordPage() {
  const navigate = useNavigate();
  const [originFile, setOriginFile] = useState<File | null>(null);
  const { sendMessage, status } = useIpc();
  const goBack = () => {
    navigate(-1);
  };

  const handleButtonClick = () => {
    sendMessage('pdf-to-word', 'example.pdf');
    // 发送异步消息到主进程
    // ipcRenderer.send('pdf-to-word', 'example.pdf');
    // 发送带有回调的消息，等待主进程的响应
    // ipcRenderer.once('conversion-result', (event, result) => {
    //   console.log('Conversion Result:', result);
    // });
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">PDF to Word Converter</h1>
      <div> content:{status}</div>
      <p className="mb-2">
        Upload your PDF file to convert it to a Word document.
      </p>
      <input
        type="file"
        accept=".pdf"
        className="mb-4"
        onChange={(e) => {
          console.log(e);
          setOriginFile(e.target.files ? e.target.files[0] : null);
        }}
      />
      <button
        className="bg-primary text-white px-4 py-2 rounded"
        onClick={handleButtonClick}
      >
        Convert to Word
      </button>
      <button onClick={goBack}>返回</button>
    </div>
  );
}
