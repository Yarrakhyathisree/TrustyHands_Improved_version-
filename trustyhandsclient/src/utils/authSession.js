export const saveUserSession = (user) => {
  const safeUser = {
    id: user.id || user._id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone || "",
    role: user.role,
    profilePhoto: user.profilePhoto || "",
    isTrialActive: Boolean(user.isTrialActive),
    trialEndsAt: user.trialEndsAt || null,
  };

  localStorage.setItem("th_user", JSON.stringify(safeUser));
  localStorage.setItem("th_logged_in", "true");
  window.dispatchEvent(new Event("auth-changed"));
  return safeUser;
};

export const clearUserSession = () => {
  localStorage.removeItem("th_user");
  localStorage.removeItem("th_logged_in");
  localStorage.removeItem("signupData");
  window.dispatchEvent(new Event("auth-changed"));
};

export const normalizeEmail = (email) => email.trim().toLowerCase();

export const normalizePhone = (phone) => {
  const digits = (phone || "").replace(/\D/g, "");
  if (digits.length <= 10) return digits;
  return digits.slice(-10);
};
