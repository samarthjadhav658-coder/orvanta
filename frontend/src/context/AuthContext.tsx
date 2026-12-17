
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

import {
  api,
  clearToken,
  getToken,
  setToken,
  type Student,
  ApiError,
} from '@/services/api';

type User = {
  id: number;
  email: string;
  name: string;
};

type SignUpPayload = {
  fullName: string;
  email: string;
  password: string;
  college: string;
  branch: string;
  graduationYear: number;
};

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (payload: SignUpPayload) => Promise<void>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function mapStudent(student: Student): User {
  return {
    id: student.id,
    email: student.email,
    name: student.full_name,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      const token = getToken();

      if (!token) {
        if (active) setLoading(false);
        return;
      }

      try {
        const student = await api.auth.me();

        if (active) {
          setUser(mapStudent(student));
        }
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          clearToken();
        }

        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      active = false;
    };
  }, []);

  async function signIn(email: string, password: string) {
    const data = await api.auth.login({
      email,
      password,
    });

    setToken(data.access_token);

    try {
      const student = await api.auth.me();
      setUser(mapStudent(student));
    } catch (error) {
      clearToken();
      setUser(null);
      throw error;
    }
  }

  async function signUp(payload: SignUpPayload) {
    // 1. Create the student account.
    await api.auth.register({
      full_name: payload.fullName,
      email: payload.email,
      password: payload.password,
    });

    // 2. Login and obtain JWT.
    await signIn(payload.email, payload.password);

    // 3. Save additional student details in PostgreSQL.
    const updatedStudent = await api.profile.update({
      college: payload.college,
      branch: payload.branch,
      graduation_year: payload.graduationYear,
    });

    // 4. Refresh the frontend user state.
    setUser(mapStudent(updatedStudent));
  }

  function signOut() {
    clearToken();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return ctx;
}
