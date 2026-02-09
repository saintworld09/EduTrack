export default {
  async onClick() {
    try {
      await forgotPasswordFlow.sendResetLink(
        login_email.text
      );
    } catch (e) {
      showAlert(e.message, "error");
      console.error(e);
    }
  }
};
