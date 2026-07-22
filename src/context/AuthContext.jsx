import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { authAPI } from "../components/services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = token;
    }
  }, [token]);

  const login = async (email, password, roleType) => {
    console.log("LOGIN DATA:", {
      email,
      password,
      roleType,
    });
    
    const response = await authAPI.login(
      {
        email,
        password,
        role: roleType,
      },
    );

    setToken(response.data.access_token);
    setRole(response.data.role);
    setUser({ id: response.data.user_id, email, role: response.data.role });

    localStorage.setItem("token", response.data.access_token);
    localStorage.setItem("role", response.data.role);

    return response.data;
  };

  // const registerStudent = async (studentData) => {
  //   console.log("REGISTER STUDENT PAYLOAD:", studentData);
  //   return await axios.post(
  //     "http://https://tutorappbackend.onrender.com/auth/register/student",
  //     studentData,
  //   );
  // };
  const registerStudent = async (studentData) => {
    return await authAPI.registerStudent(studentData);
  };

  // // const registerTeacher = async (teacherData) => {
  // //   return await axios.post(
  // //     "http://https://tutorappbackend.onrender.com/auth/register/teacher",
  // //     teacherData,
  // //     {
  // //       headers: {
  // //         "Content-Type": "multipart/form-data",
  // //       },
  // const registerTeacher = async (teacherData) => {
  // return await authAPI.registerTeacher(teacherData);
  //     },
  //     },
  //   );
  // };
const registerTeacher = async (teacherData) => {
  return await authAPI.registerTeacher(teacherData);
};
  const logout = () => {
    setUser(null);
    setToken(null);
    setRole(null);
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    axios.defaults.headers.common["Authorization"] = undefined;
  };

  const isAuthenticated = () => {
    return token && role;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role,
        login,
        registerStudent,
        registerTeacher,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
