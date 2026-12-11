import { Outlet } from "react-router-dom";
import { Header } from "../components/Header";
import { Box } from "../components/ui";

export function StudentLayout() {
  return (
    <Box
      type="screen"
      display="flex"
      direction="column"
      className="bg-background"
    >
      <Header />
      <Box
        display="flex"
        direction="column"
        className="min-h-0 flex-1 pt-header"
      >
        <Outlet />
      </Box>
    </Box>
  );
}
