export default {
  async sendResetLink(email) {
    if (!email) {
      showAlert("Enter your email", "warning");
      return;
    }

    const response = await fetch(
      "https://kxvhxewgtgbrhqytmevr.supabase.co/auth/v1/recover",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: config.SUPABASE_ANON_KEY,
        },
        body: JSON.stringify({
          email,
          redirect_to: "http://localhost:8080/app/edutrack/resetpassword"
        })
      }
    );

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error_description || "Reset failed");
    }

    showAlert("Password reset email sent", "success");
  }
};
