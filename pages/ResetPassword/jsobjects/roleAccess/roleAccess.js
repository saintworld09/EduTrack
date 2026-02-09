export default {
  checkRoleAccess: (allowedRoles = []) => {
    try {
      // 1. Get the logged-in user from Users table query
      const user = getUserByAuthId.data[0];

      if (!user) throw new Error("User not found");

      const userRole = (user.role || "").trim().toLowerCase();

      // 2. Check if userRole is in allowedRoles
      if (!allowedRoles.map(r => r.toLowerCase()).includes(userRole)) {
        // Not allowed → redirect to a safe page
        showAlert("You do not have access to this page", "error");
        navigateTo("Login"); // or another page
        return false;
      }

      // User is allowed
      return true;

    } catch (e) {
      showAlert(e.message, "error");
      navigateTo("Login");
      return false;
    }
  }
};
