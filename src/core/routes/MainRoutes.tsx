import { Route } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { StudentLayout } from "../layouts/StudentLayout";
import { clientRoutes } from "../configs/client.routes";
import { ManagerStudents } from "@/features/students/pages/ManagerStudents";
import { UnitySterilization } from "@/features/students/pages/UnitySterilization";

// Alimentem com rotas principais, como dashboard, perfil, etc.
export function MainRoutes() {
  return (
    <>
      <Route path="/" element={<MainLayout />}>
        <Route
          path={clientRoutes.STUDENTS.MANAGE}
          element={<ManagerStudents />}
        />
      </Route>
      <Route
        path={clientRoutes.STUDENTS.STERILIZATION}
        element={<StudentLayout />}
      >
        <Route index element={<UnitySterilization />} />
      </Route>
    </>
  );
}
