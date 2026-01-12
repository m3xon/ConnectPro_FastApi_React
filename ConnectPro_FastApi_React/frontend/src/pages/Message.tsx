// import React from "react";
// import { useParams } from "react-router-dom";

// const MessagePage = () => {
//     const { clientId } = useParams();  // Access the clientId from the URL params

//     return (
//         <div>
//             <h1>Messaging with client: {clientId}</h1>
//             {/* Render the message UI */}
//         </div>
//     );
// };

// export default MessagePage;

import React, { useState, useEffect} from 'react';

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="relative text-gray-600 ">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search absolute left-3 top-3 h-4 w-4 text-muted-foreground">
        <circle cx="11" cy="11" r="8"></circle>
        <path d="m21 21-4.3-4.3"></path>
      </svg>
      <input
        className="flex h-10 w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-base pl-9 focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:outline-none"
        placeholder="Search conversations..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

interface MessageItemProps {
  conversation: {
    id: number;
    name: string;
    lastMessage: string;
    time: string;
    avatar: string;
    unread: number;
  };
}

const MessageItem: React.FC<MessageItemProps> = ({ conversation }) => {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors hover:bg-teal-50 ">
      <div className="relative">
        <img className="aspect-square h-12 w-12 bg-gray-200 rounded-full" src={conversation.avatar} alt={conversation.name} />
        {conversation.unread > 0 && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <p className="font-semibold truncate">{conversation.name}</p>
          <span className="text-xs text-muted-foreground">{conversation.time}</span>
        </div>
        <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
      </div>
      {conversation.unread > 0 && (
        <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
          {conversation.unread}
        </div>
      )}
    </div>
  );
};

type Conversation = {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  avatar: string;
  unread: number;
};

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [connections, setConnections] = useState([])

  useEffect(() => {
        const fetchData = async () => {
          try {
            // Fetch data from your backend API (replace with your actual API endpoint)
            const token = localStorage.getItem("token");
            let response = null;
            if (token) {
              if(!localStorage.getItem("friendId")){
                response = await fetch(`http://localhost:8000/message/`, {
                  method: "GET",
                  headers: {
                    "Authorization": `Bearer ${token}`,  // Add token in the Authorization header
                  },
                });
              }
              else{
                console.log("frienId exists!")
                response = await fetch(`http://localhost:8000/message/?friend_id=${localStorage.getItem("friendId")}`, {
                method: "GET",
                headers: {
                  "Authorization": `Bearer ${token}`,  // Add token in the Authorization header
                },
              });
              }
              
            
              if (!response.ok) {
                throw new Error("Failed to fetch profile data.");
              }        
              const data = await response.json();
              const profile =data.profile;
              console.log("data.connections----------->",data.connections)
              // Assuming the response has keys: clients, connections, userType, count
              setConnections(data.connections.data); console.log("connections----------->",data.connections.data)
            }
          }
          catch (error) {
            console.error('Error fetching data:', error);
          }
        };
  
      fetchData();
    }, []);


  const conversations: Conversation[] = [
    {
      id: 1,
      name: 'Alex Chen',
      lastMessage: "That sounds great! When can we start?",
      time: '2m ago',
      avatar: '/placeholder.svg',
      unread: 2,
    },
    {
      id: 2,
      name: 'Maria Garcia',
      lastMessage: "I'd love to discuss the project details",
      time: '1h ago',
      avatar: '/placeholder.svg',
      unread: 0,
    },
    // Add more conversations as necessary
  ];

  return (
    <div className="flex h-screen bg-background flex-col ">
      <div className="flex-1 flex overflow-hidden ">
        <div className="w-80 border-r flex flex-col bg-card border-r border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl font-bold mb-3">Messages</h2>
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          </div>

          <div className="flex-1 overflow-auto">
            <div className="space-y-4">
              {conversations
                .filter(convo =>
                  convo.name.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map((convo) => (
                  <MessageItem key={convo.id} conversation={convo} />
                ))}
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col ">
          {/* Chat box (right side) */}
          <div className="h-16 border-b border-gray-200 flex items-center justify-between px-6 bg-card">
            <div className="flex items-center gap-3">
              <img className="w-10 h-10 bg-gray-200 rounded-full" src={conversations[0].avatar} alt="User Avatar" />
              <div>
                <p className="font-semibold">{conversations[0].name}</p>
                <p className="text-xs text-muted-foreground">Active now</p>
              </div>
            </div>
          </div>

          <div className="relative flex-1 p-6 overflow-y-scroll">
            {/* Replace this with real messages */}
            <div className="space-y-4  mx-auto">
              <div className="flex justify-start">
                <div className="max-w-[70%] order-1">
                  <div className="rounded-2xl px-4 py-2 bg-teal-500 text-white">
                    <p>Hi! I saw your profile and I'm impressed with your work.</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 px-2">10:30 AM</p>
                </div>
              </div>

              <div className="flex justify-end">
                <div className="max-w-[70%] order-2">
                  <div className="rounded-2xl px-4 py-2 bg-teal-500 text-white">
                    <p>Thank you! I'd love to hear more about your project.</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 px-2">10:32 AM</p>
                </div>
              </div>

              {/* Add more message bubbles */}
            </div>
          </div>

          <div className="border-t p-4 bg-card border border-gray-300">
            <div className=" mx-auto flex items-center gap-2 pl-10 pr-10">
              <input
                className="flex h-10 w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-base focus:ring-offset-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Type a message..."
              />
              <button className="bg-teal-500 text-white rounded-xl hover:opacity-70 p-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send w-5 h-5">
                  <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path>
                  <path d="m21.854 2.147-10.94 10.939"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
