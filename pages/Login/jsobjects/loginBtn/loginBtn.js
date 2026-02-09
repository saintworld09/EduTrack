export default {
  async onClick() {
    try {
      // 1. Login
      await loginFlow.loginUser(
        login_email.text,
        login_password.text
      );

      // 2. Fetch user record
      await getUserByAuthId.run();

      const user = getUserByAuthId.data?.[0];

      if (!user) {
        throw new Error("User exists in Auth but not in Users table");
      }

      const role = (user.role || "").trim().toLowerCase();

      showAlert("Login successful", "success");

      if (role === "admin") {
        navigateTo("AdminDashboard");

      } else if (role === "teacher") {
        navigateTo("TeacherDashboard");

      } else if (role === "parent") {
        navigateTo("ParentDashboard");

      } else if (role === "student") {
        navigateTo("StudentDashboard");

      } else {
        throw new Error(`Unknown user role: ${user.role}`);
      }

    } catch (e) {
      showAlert(e.message, "error");
      console.error(e);
    }
  }
};
