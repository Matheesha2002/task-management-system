import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";

function App() {
    return (
        <Routes>

            <Route
                path="/"
                element={<Login />}
            />

            <Route
                path="/dashboard"
                element={<Dashboard />}
            />

            <Route
                path="/tasks"
                element={<Tasks />}
            />

            <Route
                path="/create-task"
                element={<CreateTask />}
            />

            <Route
                path="/edit-task/:id"
                element={<EditTask />}
            />

        </Routes>
    );
}

export default App;