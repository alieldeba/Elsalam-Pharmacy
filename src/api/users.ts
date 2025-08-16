export const getLoggedUser = async (token: any) => {
  if (!token) return false;

  const res = await fetch(`${process.env.API_URL}/users/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  return data;
};
