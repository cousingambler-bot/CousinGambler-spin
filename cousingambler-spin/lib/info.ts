export type Info = { title: string; intro: string; items: [string, string, string?][] };

export const INFO: Record<string, Info> = {
  clips: {
    title: "Clipping program",
    intro: "Cut the best moments from the stream and earn points every week.",
    items: [
      ["How it works", "Post your clip, submit the link and the best ones share the weekly points pool."],
      ["Rules", "Original clips only, no reposts, no misleading titles. Keep it fun and safe for chat."],
      ["Rewards", "Weekly pool amount is a placeholder. Set the real number in lib/info.ts."],
    ],
  },
  vip: {
    title: "VIP club",
    intro: "Stay active and unlock perks as you climb the tiers.",
    items: [
      ["Bronze · 1,000 pts", "VIP badge in chat and early access to hunts."],
      ["Silver · 10,000 pts", "Extra daily bonus and a monthly mystery gift."],
      ["Gold · 50,000 pts", "Priority in giveaways and a custom emote vote."],
      ["Platinum · 200,000 pts", "Private community events and shoutouts on stream."],
    ],
  },
  raffle: {
    title: "Monthly raffle",
    intro: "Tickets come from being active in the community. The draw happens live.",
    items: [
      ["How to enter", "Earn tickets by chatting, spinning the wheel and joining hunts."],
      ["Draw", "Winners are picked live on stream at the end of each month."],
      ["Prizes", "Prize list is a placeholder. Add your real prizes and rules here."],
    ],
  },
  milestones: {
    title: "Milestones",
    intro: "Reach lifetime point goals and claim a reward for each one.",
    items: [
      ["1,000 points", "Bonus spin token."],
      ["10,000 points", "Free Bronze case."],
      ["50,000 points", "Store discount for one month."],
      ["100,000 points", "Special profile badge."],
    ],
  },
  offers: {
    title: "Partner offers",
    intro: "Our partners. 18+ only. Paid partnership: we may earn a commission if you sign up through our link.",
    items: [
      ["Castle.com", "Sign up through our link so your activity is tracked to the community. Check the site's own terms, bonus rules and whether it is available in your country before you join.", "https://www.castle.com/r/Prudent"],
      ["Play responsibly", "Only play with money you can afford to lose. Gambling is not a way to make money. If it stops being fun, stop."],
    ],
  },
  news: {
    title: "News",
    intro: "Updates from the community.",
    items: [
      ["Dec 14, 2026 · Site is live", "The new CousinGambler site is open with the daily wheel, cases and store."],
      ["Dec 20, 2026 · Bonus hunt", "A new hunt opens this weekend. Guess the final balance."],
      ["Jan 1, 2027 · New Year Race", "The New Year race starts at midnight."],
    ],
  },
  providers: {
    title: "Providers",
    intro: "Game providers you will see on stream.",
    items: [
      ["Pragmatic Play", "Slots and live games."],
      ["Hacksaw Gaming", "High volatility slots."],
      ["Nolimit City", "Feature-heavy slots."],
      ["Relax Gaming", "Slots and the Money Train series."],
      ["Push Gaming", "Slots with unique mechanics."],
      ["Play'n GO", "Classic and modern slots."],
    ],
  },
  contact: {
    title: "Contact us",
    intro: "Questions, clips or partnership ideas? Reach out.",
    items: [
      ["Email", "Message us on Kick: kick.com/cousingambler"],
      ["Community", "The fastest answer is in Discord."],
    ],
  },
  privacy: {
    title: "Privacy",
    intro: "This demo keeps things simple.",
    items: [
      ["What is stored", "Your points and spin time are saved only in this browser (local storage)."],
      ["Accounts", "No login yet. When you add Kick login, describe what data you keep here."],
      ["Cash value", "Points have no cash value in this demo."],
    ],
  },
};

export const BOARDS: Record<string, { title: string; pool: string; unit: string; rows: [string, number][] }> = {
  stake: {
    title: "New Year Race",
    pool: "Demo pool",
    unit: "pts",
    rows: [["Ki******er", 412380], ["mo****gz", 298114], ["Re******ck", 201993], ["cl****is", 182300], ["eg****ve", 120550], ["fe****ht", 88020], ["jo****ny", 61200], ["an****ar", 40110], ["ta****rs", 22980], ["ni****ko", 11040]],
  },
  chicken: {
    title: "Weekly Points Race",
    pool: "Demo pool",
    unit: "pts",
    rows: [["ta****rs", 18230], ["Ki******er", 15500], ["an****ar", 12020], ["mo****gz", 9800], ["eg****ve", 7740], ["cl****is", 6100], ["fe****ht", 4400], ["jo****ny", 3200], ["ni****ko", 2100], ["Re******ck", 1500]],
  },
};
