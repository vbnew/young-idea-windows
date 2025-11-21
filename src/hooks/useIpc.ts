// src/hooks/useIpc.ts
import { useEffect, useState } from 'react';


const useIpc = () => {
  const [status, setStatus] = useState<string>('');

  const sendMessage = <T>(channel: string, data: T) => {
    console.log('Sending message:', channel);
    window.ipcRenderer.send(channel, data);
  };

  const receiveMessage = (channel: string) => {
    console.log('Receiving message:', channel);
    window.ipcRenderer.on(channel, (event, data) => { setStatus(data); console.log('Received data:', data); });
  };

  useEffect(() => {
    receiveMessage('conversion-result');
  }, []);

  return { sendMessage, status };
};

export default useIpc;
