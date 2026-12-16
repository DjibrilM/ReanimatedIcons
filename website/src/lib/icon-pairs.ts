export type PairTransitionStyle =
  | "heart-burst"
  | "star-burst"
  | "ribbon-drop"
  | "slash"
  | "shackle"
  | "horizon"
  | "battery-charge"
  | "badge-ping"
  | "slide-x"
  | "slide-y"
  | "flip-y"
  | "flip-x"
  | "stamp"
  | "morph-scale"
  | "rotate-morph"
  | "mood"
  | "twist-45";

export type PairCategory =
  | "Reactions"
  | "Security"
  | "Media"
  | "Controls"
  | "Files & Alerts"
  | "People & Places";

export interface IconPairEntry {
  id: string;
  name: string;
  category: PairCategory;
  /**
   * "two-icon" (default): morphs between two distinct icons (e.g. Locked ↔ Unlocked).
   * "outline-to-fill": transitions an icon from its Outline off-state to its Solid on-state (e.g. Unliked ↔ Loved, Unstarred ↔ Starred).
   */
  mode?: "two-icon" | "outline-to-fill";
  from: {
    codeName: string;
    label: string;
  };
  to: {
    codeName: string;
    label: string;
  };
  transition: PairTransitionStyle;
}

export const ICON_PAIRS: IconPairEntry[] = [
  // ── Reactions, Love & Achievements ──────────────────────────────────────────
  {
    id: "love-heart",
    name: "Love / Favorite",
    category: "Reactions",
    mode: "outline-to-fill",
    from: { codeName: "LikeSupport5", label: "Unliked" },
    to: { codeName: "LikeSupport5", label: "Loved" },
    transition: "heart-burst",
  },
  {
    id: "love-glossy",
    name: "Heart Reaction",
    category: "Reactions",
    mode: "outline-to-fill",
    from: { codeName: "LikeSupport6", label: "Off" },
    to: { codeName: "LikeSupport6", label: "Adored" },
    transition: "heart-burst",
  },
  {
    id: "love-chat",
    name: "Love Message",
    category: "Reactions",
    mode: "outline-to-fill",
    from: { codeName: "LikeSupport8", label: "Reply" },
    to: { codeName: "LikeSupport8", label: "Loved" },
    transition: "heart-burst",
  },
  {
    id: "star-favorite",
    name: "Star Rating",
    category: "Reactions",
    mode: "outline-to-fill",
    from: { codeName: "LikeSupport3", label: "Unstarred" },
    to: { codeName: "LikeSupport3", label: "Starred" },
    transition: "star-burst",
  },
  {
    id: "bookmark-save",
    name: "Bookmark",
    category: "Reactions",
    mode: "outline-to-fill",
    from: { codeName: "Essential20", label: "Unsaved" },
    to: { codeName: "Essential20", label: "Saved" },
    transition: "ribbon-drop",
  },
  {
    id: "bookmark-tag",
    name: "Reading List",
    category: "Reactions",
    mode: "outline-to-fill",
    from: { codeName: "Essential21", label: "Save" },
    to: { codeName: "Essential21", label: "Bookmarked" },
    transition: "ribbon-drop",
  },
  {
    id: "happy-sad",
    name: "Sentiment",
    category: "Reactions",
    from: { codeName: "LikeSupport12", label: "Happy" },
    to: { codeName: "LikeSupport13", label: "Sad" },
    transition: "mood",
  },
  {
    id: "love-neutral",
    name: "Expression",
    category: "Reactions",
    from: { codeName: "LikeSupport11", label: "Adore" },
    to: { codeName: "LikeSupport14", label: "Neutral" },
    transition: "mood",
  },
  {
    id: "thumb-vote",
    name: "Feedback Vote",
    category: "Reactions",
    from: { codeName: "LikeSupport1", label: "Like" },
    to: { codeName: "LikeSupport2", label: "Dislike" },
    transition: "flip-y",
  },
  {
    id: "medal-unlock",
    name: "Medal Award",
    category: "Reactions",
    from: { codeName: "Essential90", label: "Standard" },
    to: { codeName: "Essential89", label: "Featured" },
    transition: "star-burst",
  },
  {
    id: "ribbon-unlock",
    name: "Ribbon Badge",
    category: "Reactions",
    from: { codeName: "Essential91", label: "Earned" },
    to: { codeName: "Essential92", label: "Top Rated" },
    transition: "star-burst",
  },
  {
    id: "trophy-champion",
    name: "Trophy Tier",
    category: "Reactions",
    from: { codeName: "Essential102", label: "Finalist" },
    to: { codeName: "Essential103", label: "Champion" },
    transition: "star-burst",
  },

  // ── Security & Privacy ──────────────────────────────────────────────────────
  {
    id: "visibility",
    name: "Visibility",
    category: "Security",
    from: { codeName: "Security34", label: "Visible" },
    to: { codeName: "Security35", label: "Hidden" },
    transition: "slash",
  },
  {
    id: "padlock-round",
    name: "Padlock (Round)",
    category: "Security",
    from: { codeName: "Security7", label: "Locked" },
    to: { codeName: "Security8", label: "Unlocked" },
    transition: "shackle",
  },
  {
    id: "padlock-slot",
    name: "Padlock (Slot)",
    category: "Security",
    from: { codeName: "Security9", label: "Locked" },
    to: { codeName: "Security10", label: "Unlocked" },
    transition: "shackle",
  },
  {
    id: "padlock-keyhole",
    name: "Padlock (Classic)",
    category: "Security",
    from: { codeName: "Security11", label: "Locked" },
    to: { codeName: "Security12", label: "Unlocked" },
    transition: "shackle",
  },
  {
    id: "face-id-result",
    name: "Face ID",
    category: "Security",
    from: { codeName: "Security29", label: "Verified" },
    to: { codeName: "Security30", label: "Rejected" },
    transition: "mood",
  },
  {
    id: "shield-protect",
    name: "Shield Protection",
    category: "Security",
    from: { codeName: "Security13", label: "Idle" },
    to: { codeName: "Security17", label: "Protected" },
    transition: "stamp",
  },
  {
    id: "shield-status",
    name: "Shield Verdict",
    category: "Security",
    from: { codeName: "Security17", label: "Approved" },
    to: { codeName: "Security16", label: "Blocked" },
    transition: "stamp",
  },
  {
    id: "shield-lock",
    name: "Vault Shield",
    category: "Security",
    from: { codeName: "Security13", label: "Open" },
    to: { codeName: "Security18", label: "Secured" },
    transition: "stamp",
  },

  // ── Media & Playback ────────────────────────────────────────────────────────
  {
    id: "play-pause-circle",
    name: "Play / Pause (Circle)",
    category: "Media",
    from: { codeName: "Multimedia14", label: "Play" },
    to: { codeName: "Multimedia25", label: "Pause" },
    transition: "rotate-morph",
  },
  {
    id: "play-pause-hex",
    name: "Play / Pause (Hex)",
    category: "Media",
    from: { codeName: "Multimedia23", label: "Play" },
    to: { codeName: "Multimedia24", label: "Pause" },
    transition: "rotate-morph",
  },
  {
    id: "mic-mute",
    name: "Microphone",
    category: "Media",
    from: { codeName: "Multimedia53", label: "Live" },
    to: { codeName: "Multimedia55", label: "Muted" },
    transition: "slash",
  },
  {
    id: "video-toggle",
    name: "Video Camera",
    category: "Media",
    from: { codeName: "Multimedia8", label: "Camera On" },
    to: { codeName: "Multimedia9", label: "Camera Off" },
    transition: "slash",
  },
  {
    id: "photo-toggle",
    name: "Photo Capture",
    category: "Media",
    from: { codeName: "Multimedia30", label: "Enabled" },
    to: { codeName: "Multimedia32", label: "Disabled" },
    transition: "slash",
  },
  {
    id: "volume-high-mute",
    name: "Audio Output",
    category: "Media",
    from: { codeName: "Multimedia59", label: "Sound On" },
    to: { codeName: "Multimedia64", label: "Muted" },
    transition: "slash",
  },
  {
    id: "volume-low-mute",
    name: "Speaker Toggle",
    category: "Media",
    from: { codeName: "Multimedia60", label: "Active" },
    to: { codeName: "Multimedia65", label: "Silent" },
    transition: "slash",
  },
  {
    id: "volume-level",
    name: "Volume Level",
    category: "Media",
    from: { codeName: "Multimedia59", label: "High" },
    to: { codeName: "Multimedia60", label: "Low" },
    transition: "morph-scale",
  },
  {
    id: "volume-step",
    name: "Volume Step",
    category: "Media",
    from: { codeName: "Multimedia62", label: "Louder" },
    to: { codeName: "Multimedia61", label: "Quieter" },
    transition: "stamp",
  },
  {
    id: "volume-off-cross",
    name: "Speaker Block",
    category: "Media",
    from: { codeName: "Multimedia59", label: "Active" },
    to: { codeName: "Multimedia63", label: "Blocked" },
    transition: "stamp",
  },
  {
    id: "scrub-direction",
    name: "Scrub Media",
    category: "Media",
    from: { codeName: "Multimedia16", label: "Forward" },
    to: { codeName: "Multimedia17", label: "Rewind" },
    transition: "slide-x",
  },
  {
    id: "track-skip",
    name: "Track Switch",
    category: "Media",
    from: { codeName: "Multimedia19", label: "Next" },
    to: { codeName: "Multimedia18", label: "Previous" },
    transition: "slide-x",
  },
  {
    id: "seek-5s",
    name: "Seek 5 Seconds",
    category: "Media",
    from: { codeName: "Multimedia39", label: "Back 5s" },
    to: { codeName: "Multimedia40", label: "Ahead 5s" },
    transition: "flip-x",
  },
  {
    id: "seek-10s",
    name: "Seek 10 Seconds",
    category: "Media",
    from: { codeName: "Multimedia41", label: "Back 10s" },
    to: { codeName: "Multimedia42", label: "Ahead 10s" },
    transition: "flip-x",
  },
  {
    id: "repeat-mode",
    name: "Repeat Mode",
    category: "Media",
    from: { codeName: "Multimedia44", label: "Repeat All" },
    to: { codeName: "Multimedia43", label: "Repeat One" },
    transition: "morph-scale",
  },
  {
    id: "repeat-shuffle",
    name: "Playback Order",
    category: "Media",
    from: { codeName: "Multimedia47", label: "Loop" },
    to: { codeName: "Multimedia48", label: "Shuffle" },
    transition: "morph-scale",
  },
  {
    id: "music-playlist",
    name: "Track / Queue",
    category: "Media",
    from: { codeName: "Multimedia34", label: "Single" },
    to: { codeName: "Multimedia35", label: "Playlist" },
    transition: "morph-scale",
  },

  // ── Controls, Theme, Battery & Navigation ───────────────────────────────────
  {
    id: "day-night",
    name: "Appearance Theme",
    category: "Controls",
    from: { codeName: "Essential93", label: "Light" },
    to: { codeName: "Essential95", label: "Dark" },
    transition: "horizon",
  },
  {
    id: "sun-sunset",
    name: "Sun Position",
    category: "Controls",
    from: { codeName: "Essential93", label: "Midday" },
    to: { codeName: "Essential94", label: "Sunset" },
    transition: "horizon",
  },
  {
    id: "battery-level",
    name: "Battery Level",
    category: "Controls",
    from: { codeName: "Essential36", label: "Low" },
    to: { codeName: "Essential34", label: "Full" },
    transition: "battery-charge",
  },
  {
    id: "battery-charging",
    name: "Charging State",
    category: "Controls",
    from: { codeName: "Essential36", label: "Unplugged" },
    to: { codeName: "Essential37", label: "Charging" },
    transition: "battery-charge",
  },
  {
    id: "zoom-in-out",
    name: "Magnifier Zoom",
    category: "Controls",
    from: { codeName: "Essential17", label: "Zoom In" },
    to: { codeName: "Essential18", label: "Zoom Out" },
    transition: "stamp",
  },
  {
    id: "add-close",
    name: "Action Sheet",
    category: "Controls",
    from: { codeName: "Essential48", label: "Create" },
    to: { codeName: "Essential47", label: "Close" },
    transition: "twist-45",
  },
  {
    id: "plus-minus-circle",
    name: "Counter (Circle)",
    category: "Controls",
    from: { codeName: "Essential51", label: "Add" },
    to: { codeName: "Essential52", label: "Subtract" },
    transition: "morph-scale",
  },
  {
    id: "plus-minus-square",
    name: "Counter (Square)",
    category: "Controls",
    from: { codeName: "Essential48", label: "Increase" },
    to: { codeName: "Essential49", label: "Decrease" },
    transition: "morph-scale",
  },
  {
    id: "plus-minus-minimal",
    name: "Stepper",
    category: "Controls",
    from: { codeName: "Essential82", label: "Plus" },
    to: { codeName: "Essential81", label: "Minus" },
    transition: "morph-scale",
  },
  {
    id: "check-cross-square",
    name: "Checkbox Verdict",
    category: "Controls",
    from: { codeName: "Essential38", label: "Confirm" },
    to: { codeName: "Essential47", label: "Reject" },
    transition: "stamp",
  },
  {
    id: "check-cross-circle",
    name: "Status Badge",
    category: "Controls",
    from: { codeName: "Essential39", label: "Success" },
    to: { codeName: "Essential50", label: "Failed" },
    transition: "stamp",
  },
  {
    id: "menu-cross",
    name: "Menu Toggle",
    category: "Controls",
    from: { codeName: "Menu1", label: "Menu" },
    to: { codeName: "Menu1", label: "Close" },
    transition: "twist-45",
  },
  {
    id: "sidebar-collapse",
    name: "Menu Drawer",
    category: "Controls",
    from: { codeName: "Menu1", label: "Expanded" },
    to: { codeName: "Menu3", label: "Compact" },
    transition: "morph-scale",
  },
  {
    id: "text-align-lr",
    name: "Text Alignment",
    category: "Controls",
    from: { codeName: "TextEditor4", label: "Align Left" },
    to: { codeName: "TextEditor5", label: "Align Right" },
    transition: "slide-x",
  },
  {
    id: "text-center-justify",
    name: "Paragraph Flow",
    category: "Controls",
    from: { codeName: "TextEditor6", label: "Centered" },
    to: { codeName: "TextEditor7", label: "Justified" },
    transition: "morph-scale",
  },
  {
    id: "chevron-toggle",
    name: "Accordion Chevron",
    category: "Controls",
    from: { codeName: "Arrows25", label: "Expand" },
    to: { codeName: "Arrows26", label: "Collapse" },
    transition: "flip-y",
  },
  {
    id: "arrow-vertical",
    name: "Sort Order",
    category: "Controls",
    from: { codeName: "Arrows6", label: "Ascending" },
    to: { codeName: "Arrows5", label: "Descending" },
    transition: "slide-y",
  },
  {
    id: "arrow-horizontal",
    name: "Panel Direction",
    category: "Controls",
    from: { codeName: "Arrows8", label: "Forward" },
    to: { codeName: "Arrows7", label: "Back" },
    transition: "slide-x",
  },
  {
    id: "download-upload",
    name: "Cloud Sync",
    category: "Controls",
    from: { codeName: "Arrows3", label: "Download" },
    to: { codeName: "Arrows4", label: "Upload" },
    transition: "slide-y",
  },
  {
    id: "undo-redo",
    name: "Edit History",
    category: "Controls",
    from: { codeName: "Arrows39", label: "Undo" },
    to: { codeName: "Arrows40", label: "Redo" },
    transition: "flip-x",
  },
  {
    id: "login-logout",
    name: "Session",
    category: "Controls",
    from: { codeName: "Arrows33", label: "Sign In" },
    to: { codeName: "Arrows34", label: "Sign Out" },
    transition: "slide-x",
  },
  {
    id: "coffee-steam",
    name: "Brew Status",
    category: "Controls",
    from: { codeName: "Essential83", label: "Idle" },
    to: { codeName: "Essential84", label: "Steaming" },
    transition: "slide-y",
  },

  // ── Files, Alerts & Communications ──────────────────────────────────────────
  {
    id: "bell-unread",
    name: "Bell Notification",
    category: "Files & Alerts",
    from: { codeName: "Essential12", label: "Caught Up" },
    to: { codeName: "Essential13", label: "New Alert" },
    transition: "badge-ping",
  },
  {
    id: "bell-mute",
    name: "Alert Sound",
    category: "Files & Alerts",
    from: { codeName: "Essential12", label: "Alerts On" },
    to: { codeName: "Essential15", label: "Silenced" },
    transition: "mood",
  },
  {
    id: "chat-unread",
    name: "Chat Inbox",
    category: "Files & Alerts",
    from: { codeName: "Messages1", label: "Read" },
    to: { codeName: "Messages2", label: "Unread" },
    transition: "badge-ping",
  },
  {
    id: "mail-unread",
    name: "Email Inbox",
    category: "Files & Alerts",
    from: { codeName: "Messages33", label: "Opened" },
    to: { codeName: "Messages35", label: "New Mail" },
    transition: "badge-ping",
  },
  {
    id: "call-ringing",
    name: "Incoming Call",
    category: "Files & Alerts",
    from: { codeName: "Call1", label: "Standby" },
    to: { codeName: "Call2", label: "Ringing" },
    transition: "badge-ping",
  },
  {
    id: "call-mute",
    name: "Voice Call Mute",
    category: "Files & Alerts",
    from: { codeName: "Call1", label: "Connected" },
    to: { codeName: "Call5", label: "Muted" },
    transition: "slash",
  },
  {
    id: "call-decline",
    name: "Call Verdict",
    category: "Files & Alerts",
    from: { codeName: "Call1", label: "Active" },
    to: { codeName: "Call4", label: "Declined" },
    transition: "stamp",
  },
  {
    id: "file-transfer",
    name: "File Transfer",
    category: "Files & Alerts",
    from: { codeName: "FilesContent45", label: "Download" },
    to: { codeName: "FilesContent46", label: "Upload" },
    transition: "slide-y",
  },
  {
    id: "file-add-remove",
    name: "Document Action",
    category: "Files & Alerts",
    from: { codeName: "FilesContent43", label: "Add File" },
    to: { codeName: "FilesContent42", label: "Remove" },
    transition: "stamp",
  },
  {
    id: "folder-add-delete",
    name: "Folder Action",
    category: "Files & Alerts",
    from: { codeName: "FilesContent74", label: "New Folder" },
    to: { codeName: "FilesContent73", label: "Delete" },
    transition: "stamp",
  },
  {
    id: "ticket-redeem",
    name: "Ticket Pass",
    category: "Files & Alerts",
    from: { codeName: "Money1", label: "Valid" },
    to: { codeName: "Money4", label: "Redeemed" },
    transition: "morph-scale",
  },
  {
    id: "calendar-schedule",
    name: "Calendar View",
    category: "Files & Alerts",
    from: { codeName: "Time3", label: "Compact" },
    to: { codeName: "Time4", label: "Scheduled" },
    transition: "morph-scale",
  },

  // ── People & Places ─────────────────────────────────────────────────────────
  {
    id: "solo-team",
    name: "Workspace Size",
    category: "People & Places",
    from: { codeName: "Users1", label: "Personal" },
    to: { codeName: "Users9", label: "Team" },
    transition: "morph-scale",
  },
  {
    id: "team-org",
    name: "Group Access",
    category: "People & Places",
    from: { codeName: "Users9", label: "Small Team" },
    to: { codeName: "Users11", label: "Everyone" },
    transition: "morph-scale",
  },
  {
    id: "user-add-remove",
    name: "Member Access",
    category: "People & Places",
    from: { codeName: "Users2", label: "Add Member" },
    to: { codeName: "Users3", label: "Remove" },
    transition: "stamp",
  },
  {
    id: "user-verify-block",
    name: "User Verification",
    category: "People & Places",
    from: { codeName: "Users8", label: "Verified" },
    to: { codeName: "Users7", label: "Blocked" },
    transition: "stamp",
  },
  {
    id: "pin-add-remove",
    name: "Map Pin Action",
    category: "People & Places",
    from: { codeName: "Location5", label: "Add Pin" },
    to: { codeName: "Location4", label: "Remove Pin" },
    transition: "stamp",
  },
  {
    id: "pin-verify-cancel",
    name: "Location Status",
    category: "People & Places",
    from: { codeName: "Location3", label: "Confirmed" },
    to: { codeName: "Location2", label: "Unavailable" },
    transition: "stamp",
  },
];

export const PAIR_CATEGORIES = [
  "All",
  "Reactions",
  "Security",
  "Media",
  "Controls",
  "Files & Alerts",
  "People & Places",
] as const;
