export default {
  signupUser: async () => {
    try {
      // 1️⃣ Call Supabase Auth signup
      const signupResult = await supabaseAuth.signup({
        email: signup_email.text,
        password: signup_password.text
      });

      if (!signupResult.user) {
        throw new Error("Signup failed. No user returned from Supabase.");
      }

      // 2️⃣ Store the returned auth_user_id in Appsmith store
      storeValue("newAuthUserId", signupResult.user.id);

      // 3️⃣ Insert the user into Users table
      await insertUser.run();

      // 4️⃣ Success alert
      showAlert("Signup successful! Wait for admin approval.", "success");

      // Optional: Reset form after success
      SignupForm.clear();

    } catch (error) {
      showAlert("Signup failed: " + error.message, "error");
    }
  }
};
