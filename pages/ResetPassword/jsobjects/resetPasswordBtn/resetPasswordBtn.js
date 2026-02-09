export default {
  async onClick() {
    try {
      const newPassword = new_password.text;
      const confirmPassword = confirm_password.text;

      if (!newPassword || !confirmPassword) {
        throw new Error("All fields are required");
      }

      if (newPassword !== confirmPassword) {
        throw new Error("Passwords do not match");
      }

      if (newPassword.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }

      await resetPasswordFlow.resetPassword(newPassword);

      showAlert("Password reset successful. Please login.", "success");

      new_password.setValue("");
      confirm_password.setValue("");

      navigateTo("Login");

    } catch (e) {
      showAlert(e.message, "error");
      console.error(e);
    }
  }
};
