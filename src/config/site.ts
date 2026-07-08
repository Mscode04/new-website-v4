export const siteConfig = {
  // Set to true to display the "Join Waitlist" modal on click.
  // Set to false to directly redirect to the Railway app URL.
  useWaitlist: false,

  authUrls: {
    login: "https://ai.zlaqa.com/accounts/login/",
    register: "https://ai.zlaqa.com/register/",
    doctorRegister: "https://ai.zlaqa.com/doctor/register/",
    privacyPolicy: "https://ai.zlaqa.com/privacy-policy/",
    termsAndConditions: "https://ai.zlaqa.com/terms-and-conditions/",
    base: "https://ai.zlaqa.com/",
  },

  whatsapp: {
    number: "918089124307",
    getLink: (name: string, phone: string, designation: string) => {
      const text = `Hello ZLAQA Team,\n\nI would like to join the ZLAQA waitlist.\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Designation:* ${designation}`;
      return `https://wa.me/918089124307?text=${encodeURIComponent(text)}`;
    }
  },

  // Heatmaps and Session Recordings (100% Free solution)
  clarity: {
    projectId: "", // Insert Microsoft Clarity Project ID here to activate
  }
};

/**
 * Handles action redirection based on config toggle.
 * If waitlist is active, dispatches a custom event to open the waitlist modal.
 * If inactive, redirects the user to the configured railway authentication page.
 */
export function handleAuthAction(
  e: React.MouseEvent | React.TouchEvent, 
  type: "login" | "register" | "doctorRegister" | "base" = "register"
) {
  e.preventDefault();
  if (siteConfig.useWaitlist) {
    window.dispatchEvent(new CustomEvent("open-waitlist-modal"));
  } else {
    window.location.href = siteConfig.authUrls[type];
  }
}
