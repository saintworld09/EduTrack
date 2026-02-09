export default {
  async loginUser(email, password) {
    const response = await fetch(
      "https://kxvhxewgtgbrhqytmevr.supabase.co/auth/v1/token?grant_type=password",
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
      throw new Error(data.error_description || "Login failed");
    }

    // 🔐 store auth user id globally
    storeValue("authUserId", data.user.id);

    return data;
  }
};
