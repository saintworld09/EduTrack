export default {
  signupUser: async () => {
    try {
      // 1️⃣ Signup with Supabase Auth
      const result = await supabaseAuth.signup({
        email: signup_email.text,
        password: signup_password.text
      });

      if (!result.user) {
        throw new Error("Signup did not return user");
      }

      // 2️⃣ Store returned user.id
      storeValue("newAuthUserId", result.user.id);

      // 3️⃣ Insert into Users table
      await insertUser.run();

      showAlert("Signup successful! Await admin approval.", "success");

      resetWidget("SignupForm", true);


    } catch (err) {
      showAlert("Signup failed: " + err.message, "error");
    }
  }
}
