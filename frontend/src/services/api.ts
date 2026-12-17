
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1';

const TOKEN_KEY = 'orvanta_token';

export interface Student {
  id: number;
  full_name: string;
  email: string;
  college: string | null;
  branch: string | null;
  cgpa: number | null;
  graduation_year: number | null;
}

export interface StudentSkill {
  id: number;
  name: string;
  proficiency: 'Beginner' | 'Intermediate' | 'Advanced';
  student_id: number;
}

export interface DashboardSummary {
  student: {
    full_name: string;
    college: string | null;
    branch: string | null;
    graduation_year: number | null;
    cgpa: number | null;
  };
  profile_completion: number;
  total_skills: number;
  completed_profile_fields: number;
  total_profile_fields: number;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  auth?: boolean;
};

export async function apiFetch<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', body, auth = true } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (auth) {
    const token = getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  let res: Response;

  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(
      'Unable to reach the server. Check your connection and try again.',
      0
    );
  }

  if (!res.ok) {
    let message = `Request failed (${res.status})`;

    try {
      const data = await res.json();
      if (data && typeof data.detail === 'string') {
        message = data.detail;
      }
    } catch {
      // Keep default message.
    }

    throw new ApiError(message, res.status);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return (await res.json()) as T;
}


export const api = {
  auth: {
    register: (payload: {
      full_name: string;
      email: string;
      password: string;
    }) =>
      apiFetch<Student>('/auth/register', {
        method: 'POST',
        body: payload,
        auth: false,
      }),

    login: (payload: { email: string; password: string }) =>
      apiFetch<TokenResponse>('/auth/login', {
        method: 'POST',
        body: payload,
        auth: false,
      }),

    me: () => apiFetch<Student>('/auth/me'),
  },

  profile: {
    get: () => apiFetch<Student>('/profile/'),

    update: (payload: Partial<Student>) =>
      apiFetch<Student>('/profile/', {
        method: 'PATCH',
        body: payload,
      }),
  },

  skills: {
    list: () => apiFetch<StudentSkill[]>('/skills/'),

    create: (payload: {
      name: string;
      proficiency: StudentSkill['proficiency'];
    }) =>
      apiFetch<StudentSkill>('/skills/', {
        method: 'POST',
        body: payload,
      }),

    update: (
      id: number,
      payload: {
        name?: string;
        proficiency?: StudentSkill['proficiency'];
      }
    ) =>
      apiFetch<StudentSkill>(`/skills/${id}`, {
        method: 'PATCH',
        body: payload,
      }),

    remove: (id: number) =>
      apiFetch<void>(`/skills/${id}`, {
        method: 'DELETE',
      }),
  },

  dashboard: {
    getSummary: () =>
      apiFetch<DashboardSummary>('/dashboard/summary'),
  },
};
