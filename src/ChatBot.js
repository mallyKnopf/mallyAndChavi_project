import { useEffect } from 'react';
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

export const ChatBot = () => {
	useEffect(() => {
       
		createChat({
			webhookUrl: 'https://n8n.srv1251456.hstgr.cloud/webhook/ea40bc18-3d52-49e1-b3b3-0ec9e8d2fb41/chat'
		});
	}, []);

	return (<div> <p style={{color:"red"}}>ask metushelach</p></div>);
};
export default ChatBot;