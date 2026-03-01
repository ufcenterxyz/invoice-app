'use client';

import { signOut, useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  DropdownSection,
} from "@heroui/dropdown";
import { Avatar } from "@heroui/avatar";
import { User } from "@heroui/user";
import { FiSun, FiMoon, FiMonitor } from "react-icons/fi";

export function UserMenu() {
  const { data: session } = useSession();
  const { theme, setTheme } = useTheme();

  if (!session?.user) return null;

  return (
    <Dropdown placement="bottom-end">
      <DropdownTrigger>
        <Avatar
          isBordered
          as="button"
          className="transition-transform"
          src={session.user.image || undefined}
          name={session.user.name || undefined}
          size="sm"
        />
      </DropdownTrigger>
      <DropdownMenu aria-label="User Actions" variant="flat">
        <DropdownSection showDivider>
          <DropdownItem key="profile" className="h-14 gap-2" textValue="Profile">
            <User
              name={session.user.name}
              description={session.user.email}
              classNames={{
                name: "text-default-600",
                description: "text-default-500",
              }}
              avatarProps={{
                size: "sm",
                src: session.user.image || undefined,
              }}
            />
          </DropdownItem>
        </DropdownSection>
        <DropdownSection title="Theme" showDivider>
          <DropdownItem
            key="light"
            startContent={<FiSun />}
            onPress={() => setTheme("light")}
            className={theme === "light" ? "text-violet-600" : ""}
          >
            Light
          </DropdownItem>
          <DropdownItem
            key="dark"
            startContent={<FiMoon />}
            onPress={() => setTheme("dark")}
            className={theme === "dark" ? "text-violet-600" : ""}
          >
            Dark
          </DropdownItem>
          <DropdownItem
            key="system"
            startContent={<FiMonitor />}
            onPress={() => setTheme("system")}
            className={theme === "system" ? "text-violet-600" : ""}
          >
            System
          </DropdownItem>
        </DropdownSection>
        <DropdownSection>
          <DropdownItem
            key="signout"
            color="danger"
            onPress={() => signOut({ callbackUrl: "/" })}
          >
            Sign Out
          </DropdownItem>
        </DropdownSection>
      </DropdownMenu>
    </Dropdown>
  );
}
