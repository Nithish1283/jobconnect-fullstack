import React, { createContext, useContext, useState, useEffect } from "react";
import storage from "../utils/storage";

const AuthContext = createContext();

const API_BASE_URL = "http://localhost:8080/api/auth";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Helper to map DB flat user structure to nested React profile structure
  const mapUserEntity = (dbUser) => {
    if (!dbUser) return null;
    const formattedId = "user-" + dbUser.id;

    if (dbUser.role === "candidate") {
      const skillsArray = dbUser.candSkills
        ? dbUser.candSkills.split(",").map((s) => s.trim()).filter((s) => s.length > 0)
        : [];

      return {
        id: formattedId,
        dbId: dbUser.id,
        name: dbUser.name,
        email: dbUser.email,
        role: dbUser.role,
        profile: {
          title: dbUser.candTitle || "",
          bio: dbUser.candBio || "",
          skills: skillsArray,
          experience: dbUser.candExperience || "",
          education: dbUser.candEducation || "",
          resumeLink: dbUser.candResumeLink || "",
        }
      };
    } else {
      return {
        id: formattedId,
        dbId: dbUser.id,
        name: dbUser.name,
        email: dbUser.email,
        role: dbUser.role,
        profile: {
          companyName: dbUser.empCompanyName || dbUser.name,
          logo: dbUser.empLogo || dbUser.name.charAt(0).toUpperCase(),
          bio: dbUser.empBio || "",
          website: dbUser.empWebsite || "",
          industry: dbUser.empIndustry || "",
          location: dbUser.empLocation || "",
          employees: dbUser.empCompanySize || "1-10",
        }
      };
    }
  };

  useEffect(() => {
    const storedUser = storage.get("jobconnect_current_user");
    const storedToken = storage.get("jobconnect_token");
    if (storedUser && storedToken) {
      setUser(storedUser);
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  const login = async (email, password, role) => {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const mappedUser = mapUserEntity(data.user);
        setUser(mappedUser);
        setToken(data.token);
        storage.set("jobconnect_current_user", mappedUser);
        storage.set("jobconnect_token", data.token);
        return { success: true, user: mappedUser };
      } else {
        return { success: false, message: data.message || "Login failed." };
      }
    } catch (error) {
      console.warn("Spring Boot offline. Falling back to local authentication.", error);
      
      const users = storage.get("jobconnect_users", []);
      const foundUser = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.role === role
      );

      if (foundUser) {
        setUser(foundUser);
        setToken("local-session-token");
        storage.set("jobconnect_current_user", foundUser);
        storage.set("jobconnect_token", "local-session-token");
        return { success: true, user: foundUser };
      }
      return { success: false, message: "Invalid email, password, or role selection (Offline Mode)." };
    }
  };

  const register = async (name, email, password, role) => {
    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const mappedUser = mapUserEntity(data.user);
        setUser(mappedUser);
        setToken(data.token);
        storage.set("jobconnect_current_user", mappedUser);
        storage.set("jobconnect_token", data.token);
        return { success: true, user: mappedUser };
      } else {
        return { success: false, message: data.message || "Registration failed." };
      }
    } catch (error) {
      console.warn("Spring Boot offline. Registering user locally.", error);
      
      const users = storage.get("jobconnect_users", []);
      const userExists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());

      if (userExists) {
        return { success: false, message: "A user with this email already exists." };
      }

      const newUser = {
        id: `user-${Date.now()}`,
        name,
        email,
        password,
        role,
        profile: role === "candidate" ? {
          title: "",
          bio: "",
          skills: [],
          experience: "",
          education: "",
          resumeLink: "",
        } : {
          companyName: name,
          logo: name.charAt(0).toUpperCase(),
          bio: "",
          website: "",
          industry: "",
          location: "",
          employees: "1-10",
        }
      };

      users.push(newUser);
      storage.set("jobconnect_users", users);
      
      setUser(newUser);
      setToken("local-session-token");
      storage.set("jobconnect_current_user", newUser);
      storage.set("jobconnect_token", "local-session-token");

      return { success: true, user: newUser };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    storage.remove("jobconnect_current_user");
    storage.remove("jobconnect_token");
  };

  const updateProfile = async (updatedProfileData) => {
    try {
      if (!token || token === "local-session-token") throw new Error("Offline Session");

      const response = await fetch(`${API_BASE_URL}/profile/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token,
        },
        body: JSON.stringify(updatedProfileData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const mappedUser = mapUserEntity(data.user);
        setUser(mappedUser);
        storage.set("jobconnect_current_user", mappedUser);
        return { success: true, user: mappedUser };
      } else {
        return { success: false, message: data.message || "Profile update failed." };
      }
    } catch (error) {
      console.warn("Spring Boot offline or local session. Updating profile locally.", error);
      
      if (!user) return { success: false, message: "No active user session found." };

      const updatedUser = {
        ...user,
        profile: {
          ...user.profile,
          ...updatedProfileData,
        },
        name: updatedProfileData.companyName || updatedProfileData.name || user.name
      };

      setUser(updatedUser);
      storage.set("jobconnect_current_user", updatedUser);

      const users = storage.get("jobconnect_users", []);
      const updatedUsers = users.map((u) => (u.id === user.id ? updatedUser : u));
      storage.set("jobconnect_users", updatedUsers);

      return { success: true, user: updatedUser };
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
