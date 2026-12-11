// ---------------------------------------------------------------------------
// services/authService.js
// ---------------------------------------------------------------------------
// Everything related to USER ACCOUNTS (sign up, log in, log out ...).
//
// Design idea: React components never talk to Appwrite directly. They only call
// the methods of `authService`. If you ever move from Appwrite to Firebase or
// your own Node.js backend, you only rewrite THIS file - not your components.
// ---------------------------------------------------------------------------

import { Client, Account, ID } from "appwrite";
import env from "../config/env.js";

class AuthService {
  constructor() {
    // The Client knows WHERE the Appwrite server is and WHICH project we use.
    this.client = new Client()
      .setEndpoint(env.appwriteUrl)
      .setProject(env.appwriteProjectId);

    // `Account` is the Appwrite API for users and sessions.
    this.account = new Account(this.client);
  }

  // ------------------------- Core flows used by the UI ----------------------

  /** Register a new user, then log them in straight away. */
  async createAccount({ email, password, name }) {
    await this.account.create({
      userId: ID.unique(), // let Appwrite generate a unique user id
      email,
      password,
      name,
    });
    // A new account has no session yet, so create one (auto-login after signup).
    return this.login({ email, password });
  }

  /** Log in with email + password. Creates a session cookie in the browser. */
  async login({ email, password }) {
    return this.account.createEmailPasswordSession({ email, password });
  }

  /** Log out of the current device only. */
  async logout() {
    return this.account.deleteSession({ sessionId: "current" });
  }

  /**
   * Returns the logged-in user, or `null` if nobody is logged in.
   * Appwrite throws a 401 error for guests; we turn that into `null` so the
   * caller can simply check `if (user)`.
   */
  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch {
      return null;
    }
  }

  // ------------------- Extra helpers (not used by the UI yet) ---------------
  // They are ready for when you add "profile", "forgot password", etc.

  /** True if someone is logged in. */
  async isAuthenticated() {
    return (await this.getCurrentUser()) !== null;
  }

  /** Log out of every device. */
  async logoutAllSessions() {
    return this.account.deleteSessions();
  }

  /** List every active session (device) of the user. */
  async getSessions() {
    return this.account.listSessions();
  }

  /** Log out of one specific session. */
  async deleteSession({ sessionId }) {
    return this.account.deleteSession({ sessionId });
  }

  async updateName({ name }) {
    return this.account.updateName({ name });
  }

  async updateEmail({ email, password }) {
    return this.account.updateEmail({ email, password });
  }

  async updatePassword({ password, oldPassword }) {
    return this.account.updatePassword({ password, oldPassword });
  }

  /** Step 1 of "forgot password": e-mail a recovery link that points to `url`. */
  async sendPasswordRecovery({ email, url }) {
    return this.account.createRecovery({ email, url });
  }

  /** Step 2 of "forgot password": called from the page the e-mail link opens. */
  async completePasswordRecovery({ userId, secret, password }) {
    return this.account.updateRecovery({ userId, secret, password });
  }

  /** Step 1 of e-mail verification: send the verification e-mail. */
  async sendEmailVerification({ url }) {
    return this.account.createVerification({ url });
  }

  /** Step 2 of e-mail verification: confirm using the link's userId + secret. */
  async completeEmailVerification({ userId, secret }) {
    return this.account.updateVerification({ userId, secret });
  }

  async getPreferences() {
    return this.account.getPrefs();
  }

  async updatePreferences({ prefs }) {
    return this.account.updatePrefs({ prefs });
  }
}

// One shared instance for the whole app (a "singleton").
const authService = new AuthService();

export default authService;
