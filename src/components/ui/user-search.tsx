import { useState, useRef, useEffect } from 'react';
import { Search, X, User } from 'lucide-react';

interface UserSearchProps {
  selectedUsers: string[];
  onChange: (users: string[]) => void;
  placeholder?: string;
}

// Mock user data - in production, this would come from a database
const mockUsers = [
  { id: 'user1', username: 'kelvin.maganigani', name: 'Kelvin Maganigani', email: 'kelvin@example.com' },
  { id: 'user2', username: 'yadunia.donge', name: 'Yadunia Donge', email: 'yadunia@example.com' },
  { id: 'user3', username: 'juma.abdalah', name: 'Juma Abdalah', email: 'juma@example.com' },
  { id: 'user4', username: 'amini.khamis', name: 'Amini Khamis', email: 'amini@example.com' },
  { id: 'user5', username: 'fatuma.mwinyi', name: 'Fatuma Mwinyi', email: 'fatuma@example.com' },
  { id: 'user6', username: 'ibrahim.said', name: 'Ibrahim Said', email: 'ibrahim@example.com' },
  { id: 'user7', username: 'neema.juma', name: 'Neema Juma', email: 'neema@example.com' },
  { id: 'user8', username: 'samwel.ali', name: 'Samwel Ali', email: 'samwel@example.com' }
]

export function UserSearch({ selectedUsers, onChange, placeholder = 'Search users...' }: UserSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const filteredUsers = mockUsers.filter(user =>
    !selectedUsers.includes(user.username) &&
    (user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
     user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
     user.email.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const addUser = (username: string) => {
    onChange([...selectedUsers, username]);
    setSearchQuery('');
    setIsOpen(false);
  };

  const removeUser = (username: string) => {
    onChange(selectedUsers.filter(u => u !== username));
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm 
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Dropdown */}
      {isOpen && searchQuery && filteredUsers.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
          {filteredUsers.map(user => (
            <button
              key={user.id}
              type="button"
              onClick={() => addUser(user.username)}
              className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                  <p className="text-xs text-gray-500 truncate">@{user.username}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Selected Users */}
      {selectedUsers.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {selectedUsers.map(username => {
            const user = mockUsers.find(u => u.username === username);
            return (
              <div
                key={username}
                className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1.5 rounded-md text-sm"
              >
                <User className="w-3 h-3" />
                <span>{user?.name || username}</span>
                <button
                  type="button"
                  onClick={() => removeUser(username)}
                  className="hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      <p className="mt-2 text-xs text-gray-500">
        Users are pulled from the database. Start typing to search.
      </p>
    </div>
  );
}
