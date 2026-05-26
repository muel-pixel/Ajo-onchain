// Mock data for the EsusuChain demo
// All "blockchain" interactions are simulated for presentation purposes

export type MemberStatus =
  | "paid"
  | "due"
  | "pending"
  | "slashed"
  | "staked"
  | "joined"
  | "invited"
  | "you";

export interface Member {
  id: string;
  initials: string;
  name: string;
  status: MemberStatus;
  isYou?: boolean;
  payoutMonth: number;
}

export interface Circle {
  id: string;
  name: string;
  perRound: number;
  totalMembers: number;
  totalRounds: number;
  currentRound: number;
  frequency: "Monthly" | "Bi-weekly" | "Weekly";
  members: Member[];
  status: "pending" | "active" | "completed";
  startsAt?: string;
  payoutDate?: string;
}

export const USER = {
  initials: "AD",
  name: "Adaeze",
  address: "0x7a4f…3e21",
  fullAddress: "0x7a4f12a3b9c8d4e5f67890123456789abcdef3e21",
  balance: 0,
  reputation: 92,
};

// The featured family circle — Adaeze's main demo circle
export const FAMILY_CIRCLE: Circle = {
  id: "AUNTY-BLESSING-6",
  name: "Aunty Blessing's Family Pot",
  perRound: 150,
  totalMembers: 6,
  totalRounds: 6,
  currentRound: 3,
  frequency: "Monthly",
  status: "active",
  payoutDate: "Dec 1, 00:00 GMT",
  members: [
    { id: "AB", initials: "AB", name: "Aunty Blessing", status: "paid", payoutMonth: 1 },
    { id: "UC", initials: "UC", name: "Uncle Chidi", status: "paid", payoutMonth: 2 },
    { id: "AD", initials: "AD", name: "You", status: "due", isYou: true, payoutMonth: 3 },
    { id: "NK", initials: "NK", name: "Nkechi", status: "paid", payoutMonth: 4 },
    { id: "EM", initials: "EM", name: "Emeka", status: "paid", payoutMonth: 5 },
    { id: "TI", initials: "TI", name: "Tobi", status: "pending", payoutMonth: 6 },
  ],
};

// Pre-onboarding pending circle for the invite screen
export const PENDING_CIRCLE: Circle = {
  id: "AUNTY-BLESSING-6",
  name: "Aunty Blessing's Family Pot",
  perRound: 150,
  totalMembers: 6,
  totalRounds: 6,
  currentRound: 0,
  frequency: "Monthly",
  status: "pending",
  members: [
    { id: "AB", initials: "AB", name: "Aunty Blessing", status: "staked", payoutMonth: 1 },
    { id: "UC", initials: "UC", name: "Uncle Chidi", status: "staked", payoutMonth: 2 },
    { id: "AD", initials: "AD", name: "You", status: "staked", isYou: true, payoutMonth: 3 },
    { id: "NK", initials: "NK", name: "Nkechi", status: "joined", payoutMonth: 4 },
    { id: "EM", initials: "EM", name: "Emeka", status: "invited", payoutMonth: 5 },
    { id: "TI", initials: "TI", name: "Tobi", status: "invited", payoutMonth: 6 },
  ],
};

// Default-scenario circle (Tobi missed)
export const DEFAULT_CIRCLE: Circle = {
  ...FAMILY_CIRCLE,
  members: [
    { id: "AB", initials: "AB", name: "Aunty Blessing", status: "paid", payoutMonth: 1 },
    { id: "UC", initials: "UC", name: "Uncle Chidi", status: "paid", payoutMonth: 2 },
    { id: "NK", initials: "NK", name: "Nkechi", status: "paid", payoutMonth: 4 },
    { id: "EM", initials: "EM", name: "Emeka", status: "paid", payoutMonth: 5 },
    { id: "AD", initials: "AD", name: "You", status: "paid", isYou: true, payoutMonth: 3 },
    { id: "TI", initials: "TI", name: "Tobi", status: "slashed", payoutMonth: 6 },
  ],
};

// History circles
export const HISTORY_CIRCLES = [
  {
    id: "AUNTY-BLESSING-6",
    avatar: "AB",
    name: "Aunty Blessing's Family Pot",
    members: 6,
    rounds: "6 / 6",
    amount: 900,
    status: "completed" as const,
  },
  {
    id: "DESIGN-COLLECTIVE",
    avatar: "DC",
    name: "Design Collective Save",
    members: 8,
    rounds: "5 / 8",
    amount: 1200,
    status: "active" as const,
  },
  {
    id: "LAGOS-FREELANCERS",
    avatar: "LF",
    name: "Lagos Freelancers Pool",
    members: 12,
    rounds: "2 / 12",
    amount: 3000,
    status: "active" as const,
  },
];

export const TRANSACTION_INFO = {
  contractAddress: "0xC1Rc…8FaA",
  fullContractAddress: "0xC1Rc7d8e9f0a1b2c3d4e5f6789abcdef8FaA",
  txHash: "0xa84b…d2f1",
  fullTxHash: "0xa84b3c4d5e6f7890abcdef1234567890abcdefd2f1",
  block: "#74,920,184",
  network: "Base",
  gasFee: 0.02,
};
