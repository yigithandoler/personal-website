import React from 'react';
import {
  Navbar,
  NavbarContent,
  NavbarItem,
  Link,
} from "@nextui-org/react";

const Navigation: React.FC = () => {
  return (
    <div className="w-full flex justify-center">
      <Navbar 
        className="max-w-[600px] bg-background/60 backdrop-blur-md rounded-2xl shadow-lg border border-white/20"
        style={{
          backdropFilter: 'blur(10px)',
          backgroundColor: '#8B5CF6',
        }}
      >
        <NavbarContent className="flex justify-center w-full">
          <div className="flex justify-center items-center gap-8 w-full">
            <NavbarItem>
              <Link 
                href="/home" 
                className="group relative p-4 hover:bg-[#FBF6E9]/20 rounded-lg"
              >
                <span className="relative inline-block transition-transform group-hover:scale-110">
                  <span className="relative group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:via-pink-500 group-hover:to-red-500 group-hover:text-transparent group-hover:bg-clip-text group-hover:animate-rainbow-text text-[#FBF6E9]">
                    Home
                  </span>
                </span>
              </Link>
            </NavbarItem>
            <NavbarItem>
              <Link 
                href="/projects" 
                className="group relative p-4 hover:bg-[#FBF6E9]/20 rounded-lg"
              >
                <span className="relative inline-block transition-transform group-hover:scale-110">
                  <span className="relative group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:via-pink-500 group-hover:to-red-500 group-hover:text-transparent group-hover:bg-clip-text group-hover:animate-rainbow-text text-[#FBF6E9]">
                    Projects
                  </span>
                </span>
              </Link>
            </NavbarItem>
            <NavbarItem>
              <Link 
                href="/contact" 
                className="group relative p-4 hover:bg-[#FBF6E9]/20 rounded-lg"
              >
                <span className="relative inline-block transition-transform group-hover:scale-110">
                  <span className="relative group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:via-pink-500 group-hover:to-red-500 group-hover:text-transparent group-hover:bg-clip-text group-hover:animate-rainbow-text text-[#FBF6E9]">
                    Contact
                  </span>
                </span>
              </Link>
            </NavbarItem>
          </div>
        </NavbarContent>
      </Navbar>
    </div>
  );
};

export default Navigation;

