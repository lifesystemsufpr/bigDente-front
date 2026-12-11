import { Avatar, Box, Dropdown, Typography } from "./ui";
import { ChevronDown, LogOut } from "lucide-react";

type User = {
  name: string;
  role: "ADMIN" | "MANAGER" | "STUDENT";
};

const user: User = {
  name: "John Doe",
  role: "MANAGER",
};

export function Header() {
  const handleLogout = () => {
    // TODO: Integrar com o serviço de autenticação.
    console.log("Logout");
  };

  return (
    <Box
      as="header"
      className="fixed inset-x-0 top-0 z-header h-header  gap-4 px-24 shadow-sm"
      display="flex"
      justify="space-between"
    >
      <div className="flex shrink-0 items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white ring-1 ring-white/80">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary"
            aria-hidden="true"
          >
            <path d="M10 20.75c-1.4-1.03-2-2.74-2-4.35v-3.5c0-1.62-.6-3.33-2-4.35A3.5 3.5 0 0 1 8.5 2h7a3.5 3.5 0 0 1 2.5 6.55c-1.4 1.02-2 2.73-2 4.35v3.5c0 1.62-.6 3.33-2 4.35" />
            <path d="M12 11v9" />
          </svg>
        </span>
        <Box>
          <Typography variant="h3" as="span" color="primary">
            ToothSystem
          </Typography>

          <Typography variant="body" className="text-sm text-muted-foreground">
            Sistema odontológico
          </Typography>
        </Box>
      </div>

      <Dropdown
        placement="bottom-end"
        elevation="md"
        className="items-center"
        menuClassName="min-w-[200px] z-50 mt-0"
        items={[
          {
            label: "Sair",
            Icon: LogOut,
            danger: true,
            onSelect: handleLogout,
          },
        ]}
        trigger={({ open, toggle }) => (
          <button
            type="button"
            onClick={toggle}
            aria-haspopup="menu"
            aria-expanded={open}
            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-muted"
          >
            <Avatar />

            <Box className="text-left">
              <Typography
                variant="body"
                className="font-medium"
                color="primary"
              >
                {user.name}
              </Typography>

              <Typography
                variant="caption"
                className="text-muted-foreground"
                color="accent"
              >
                {user.role}
              </Typography>
            </Box>

            <ChevronDown
              size={16}
              className={`text-muted-foreground transition-transform duration-150 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
        )}
      />
    </Box>
  );
}
