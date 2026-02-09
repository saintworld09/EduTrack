export default {
  async resetPassword(newPassword) {
    try {
      // Step 1: Get session from Supabase after verify redirect
      const sessionRes = await fetch(
        "https://kxvhxewgtgbrhqytmevr.supabase.co/auth/v1/token?grant_type=recovery",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": config.SUPABASE_ANON_KEY
          }
        }
      );

      const sessionData = await sessionRes.json();

      if (!sessionRes.ok || !sessionData.access_token) {
        throw new Error("Recovery session not found. Please reopen the reset link.");
      }

      // Step 2: Update password
      const updateRes = await fetch(
        "https://kxvhxewgtgbrhqytmevr.supabase.co/auth/v1/user",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "apikey": config.SUPABASE_ANON_KEY,
            "Authorization": `Bearer ${sessionData.access_token}`
          },
          body: JSON.stringify({
            password: newPassword
          })
        }
      );

      const updateData = await updateRes.json();

      if (!updateRes.ok) {
        throw new Error(updateData.error_description || "Password reset failed");
      }
			
			console.log("PATH:", appsmith.URL.pathname);
console.log("QUERY:", appsmith.URL.queryParams);

      return updateData;

    } catch (e) {
      console.error(e);
      throw e;
    }
  }
};
