import React, { useState, useEffect, Profiler } from 'react';
import { useNavigate } from "react-router-dom";
import { UserIcon, ShoppingBagIcon } from "@heroicons/react/24/outline"; // Importing Heroicons
import type { UUID } from 'crypto';
// Example ProfileCard component
const ProfileCard = ({ name, title, location, skills, onConnect, onViewProfile, profileImage }: any) => {
    return (
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow mr-6 mb-4 border-gray-300">
            <div className="p-6">
                <div className="flex gap-4">
                    <img src={profileImage} alt={name} className="w-16 h-16 rounded-full" />
                    <div className="flex-1">
                        <h3 className="font-semibold text-lg">{name}</h3>
                        <p className="text-muted-foreground">{title}</p>
                        <p className="text-sm text-muted-foreground mb-3">{location}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {skills.split(",").map((skill) => (
                              <span
                                key={skill}
                                className="px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-sm"
                              >
                                {skill.trim()}
                              </span>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <button className="p-1 bg-teal-500 text-white hover:opacity-70 rounded-md px-3 hover:cursor-pointer" onClick={onConnect}>Connect</button>
                            <button className="p-1 border-gray-300 border px-3 rounded-md text-gray-900 hover:cursor-pointer hover:bg-teal-100 hover:text-teal-500" onClick={onViewProfile}>View Profile</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
interface UserCardProps {
  name: string;
  title: string;
  onMessage: (clientId: number) => void; // assuming it takes a message (string)
  profileImage: string; // assuming it's a URL or file path
} 

const UserCard : React.FC<UserCardProps> = ({name, title, onMessage, profileImage}) => {
  return (
    <div className="flex flex-row items-center gap-3 m-3 justify-between">
      <div className='flex flex-row'>
        <span className="relative mr-3 flex shrink-0 overflow-hidden rounded-full w-10 h-10">
          <img src={profileImage} alt={name} className="w-16 h-16 rounded-full" />
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm truncate">{name}</p>
          <p className="text-xs text-muted-foreground truncate">{title}</p>
        </div>
      </div>
      <button onClick={onMessage} className="hover:cursor-pointer hover:bg-teal-50 hover:text-teal-500 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-9 rounded-lg px-3">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square w-4 h-4">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </button>
    </div>
  );
}


// Example Skills Filter component
const SkillsFilter = () => {
    const skills = ["React", "Node.js", "Python", "AWS", "Typescript", "Docker"];
    return (
        <div className="flex flex-wrap gap-2">
            {skills.map(skill => (
                <span key={skill} className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold cursor-pointer hover:bg-teal-500 text-white bg-orange-500 transition-colors">{skill}</span>
            ))}
        </div>
    );
};

// Main DiscoverPage component
const DiscoverPage = () => {
    const navigate = useNavigate();
    const [count, setCount] = useState(0);
    const [clients, setClients] = useState([]);
    const [connections, setConnections] = useState([]);
    const [userType, setUserType] = useState('client'); // Assuming 'client' for now, 'developer' can also be an option

    useEffect(() => {
      const fetchData = async () => {
        try {
          // Fetch data from your backend API (replace with your actual API endpoint)
          const token = localStorage.getItem("token");
          if (token) {
            const response = await fetch(`http://localhost:8000/discover`, {
              method: "GET",
              headers: {
                "Authorization": `Bearer ${token}`,  // Add token in the Authorization header
              },
            });
          
            if (!response.ok) {
              throw new Error("Failed to fetch profile data.");
            }        
            const data = await response.json();
            console.log("data----------->",data)
            const profile =data.profile;

            // Assuming the response has keys: clients, connections, userType, count
            setClients(data.friends.data); console.log("clients----------->",data.friends.data)
            setConnections(data.connections.data); console.log("connections----------->",connections)
            setUserType(data.profile.data.user_type);
            setCount(data.count);
          }
        }
        catch (error) {
          console.error('Error fetching data:', error);
        }
      };

    fetchData();
  }, []);

    const handleConnect = async (clientId: UUID) => {
        const token = localStorage.getItem("token");
        try {
          const response = await fetch(`http://localhost:8000/message/connect/?friend_id=${clientId}`, {
              method: "GET",
              headers: {
                "Authorization": `Bearer ${token}`,  // Add token in the Authorization header
              },
            });
        console.log("----------", clientId, response)
        if(response.ok)
            setConnections(prevConnections => [...prevConnections, clients.find(client => client.id === clientId)]);
            setCount(count => count + 1)
        } 
        catch(error) {
          console.error("Unexpected error", error);
        }
        
    };

    const handleMessage = (clientId: number) => {
        // Logic for adding a client to connections
        localStorage.setItem("friendId", clientId.toString());
        navigate("/message")
    };

    const handleViewProfile = (clientId: number) => {
        // Logic to view the profile page
        console.log('Viewing profile for client:', clientId);
    };

    const onViewAll = () => {

    }

    return (
        <div className="min-h-screen">
            <div className="rounded-lg m-6 border shadow-sm mb-6 bg-teal-50 border-teal-100">
              <div className="p-6 pt-6"><div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">Daily Connection Limit</h3>
                  <p className="text-sm text-gray-500">You have 3 out of 5 connections remaining today</p>
                  </div>
                  <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 border border-gray-200 bg-white hover:bg-teal-50 hover:text-teal-300 h-10 px-4 py-2">Upgrade Plan</button>
                </div>
              </div>
            </div>
           
            <div className="m-6 py-8">
                <div className = "flex flex-row">
                  {/* Discover Clients Section */}
                  <div className="space-y-6 w-full">
                      
                      <div className="rounded-lg border border-gray-200 text-gray-400 shadow-sm mr-6">
                        <div className="p-6 pt-6">
                          <div className="relative">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search absolute left-3 top-3 h-5 w-5 text-gray-600">
                              <circle cx="11" cy="11" r="8"></circle>
                              <path d="m21 21-4.3-4.3"></path>
                            </svg>
                            <input className="flex h-10 w-full rounded-md border border-gray-200 px-3 py-2 text-gray-800  placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 disabled:opacity-50 md:text-sm pl-10" placeholder="Search by name, skills, or location..." ></input>
                          </div>
                        </div>
                      </div>
                      <div className='flex flex-row'>
                        <h2 className="text-2xl font-bold">Discover Clients</h2>
                      </div>
                      <div className="w-full">
                          {clients.map(client => (
                              <ProfileCard
                                  key={client.id}
                                  name={client.full_name}
                                  title={client.about}
                                  location={client.address}
                                  skills={client.skills}
                                  profileImage={client.image}
                                  onConnect={() => handleConnect(client.id)}
                                  onViewProfile={() => handleViewProfile(client.id)}
                              />
                          ))}
                      </div>
                  </div>
                  <div className = "w-2/5">
                    {/* My Connections Section */}
                    <div className="space-y-6  border-gray-300 border rounded-lg p-5">
                        
                        <div className='flex flex-row '>
                          <UserIcon className="h-6 w-6 mr-2 text-black" />
                          <h2 className="text-xl font-bold">My Connections({count})</h2>
                        </div>
                        <div className="flex flex-col w-full">
                            {connections.length === 0 ? (
                                <p>No connections yet. Start connecting!</p>
                            ) : (
                                connections.map(connection => (
                                    <UserCard
                                        key={connection.id}
                                        name={connection.full_name}
                                        title={connection.about}
                                        profileImage= {connection.image}
                                        onMessage={() => handleMessage(connection.id)}
                                    />
                                ))
                            )}
                        </div>
                        <button className="border-gray-300 border px-3 rounded-md text-gray-900 hover:cursor-pointer hover:bg-teal-100 hover:text-teal-500 w-full p-1" onClick={onViewAll}>View All</button>
                    </div>

                    {/* Skills Filter Section */}
                    <div className="space-y-6 mt-8 border border-gray-300 p-6 rounded-lg">
                      <div className='flex flex-row'>
                        <ShoppingBagIcon className="h-6 w-6 text-black mr-2" />
                        <h2 className="text-xl font-bold">Popular Skills</h2>
                      </div>
                        
                        <SkillsFilter />
                    </div>
                  </div>
                </div>
            </div>
        </div>
    );
};

export default DiscoverPage;
