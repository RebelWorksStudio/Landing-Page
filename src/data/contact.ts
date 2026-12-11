/**
 * How people reach Rebel Works. Used by the homepage contact block, the Rebel Pass page and the footer.
 *
 * DISCORD_USERNAME: your personal Discord username (Settings > My Account > Username), without "@".
 * People cannot DM a stranger on Discord, so the site shows the username with a Copy button and tells
 * them to add you as a friend first. Leave it empty to show email only.
 */
export const CONTACT_EMAIL = "rebelworkstudio@gmail.com";
export const DISCORD_USERNAME = "rebelworkstudio";

/**
 * DISCORD_USER_ID: Settings > Advanced > Developer Mode, then right-click your name > Copy User ID.
 * Opens your profile with an "Add Friend" button. It does not always open for strangers,
 * so the username stays on the page as the fallback.
 */
export const DISCORD_USER_ID = "1577025074391687221";

export const hasDiscord = DISCORD_USERNAME.trim().length > 0;
export const DISCORD_PROFILE_URL = DISCORD_USER_ID ? `https://discord.com/users/${DISCORD_USER_ID}` : "";
