
import {
  Bell,
  ShoppingCart,
  User,
  LogOut,
  Settings,
  CreditCard,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { UserProfile } from "./UserProfile";

export function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <button className="text-gray-600 hover:text-gray-900">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-6">
        <button className="text-gray-600 hover:text-gray-900 relative">
          <Bell className="w-5 h-5" />
        </button>

        <button className="text-gray-600 hover:text-gray-900 relative">
          <ShoppingCart className="w-5 h-5" />
          <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            1
          </span>
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 pl-4 border-l border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
                alt="Admin User"
                className="w-8 h-8 rounded-full"
              />
              <div className="flex flex-col text-left">
                <span className="text-sm font-medium text-gray-900">
                  Admin User
                </span>
                <span className="text-xs text-gray-500">admin@hrdshop.com</span>
              </div>
            </button>
          </DropdownMenuTrigger>

          <UserProfile/>
          {/* <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="flex flex-col gap-1">
              <span className="text-sm font-semibold text-gray-900">
                Admin User
              </span>
              <span className="text-xs text-gray-500 font-normal">
                admin@hrdshop.com
              </span>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem className="cursor-pointer flex items-center gap-3">
              <User className="w-4 h-4 text-gray-600" />
              <span>My Profile</span>
            </DropdownMenuItem>

            <DropdownMenuItem className="cursor-pointer flex items-center gap-3">
              <CreditCard className="w-4 h-4 text-gray-600" />
              <span>Billing</span>
            </DropdownMenuItem>

            <DropdownMenuItem className="cursor-pointer flex items-center gap-3">
              <Settings className="w-4 h-4 text-gray-600" />
              <span>Settings</span>
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem className="cursor-pointer flex items-center gap-3 text-red-600 focus:text-red-600 focus:bg-red-50">
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </DropdownMenuItem>
          </DropdownMenuContent> */}
        </DropdownMenu>
      </div>
    </nav>
  );
}
