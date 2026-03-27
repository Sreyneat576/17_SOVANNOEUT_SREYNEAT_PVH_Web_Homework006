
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

export function UserProfile() {
  return (
    <DropdownMenuContent align="end" className="w-56">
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
          </DropdownMenuContent> 
  )
}
