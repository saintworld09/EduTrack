export default {
  signup: async ({ email, password }) => {
    const response = await fetch(
      `https://kxvhxewgtgbrhqytmevr.supabase.co/auth/v1/signup`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": config.SUPABASE_ANON_KEY
        },
        body: JSON.stringify({
          email,
          password
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      // throw to be caught by our signup flow
      throw new Error(data.error_description || "Signup failed");
    }

    return data;
  }
};
