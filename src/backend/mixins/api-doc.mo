mixin () {
  public query func getApiDoc() : async Text {
    "# Eston Roman Backend API\n" #
    "\n" #
    "## Purpose\n" #
    "\n" #
    "The Eston Roman backend is the data layer for the dark-luxury spirits website. It\n" #
    "persists two kinds of visitor-submitted data:\n" #
    "\n" #
    "- **Contact inquiries** submitted through the contact/inquiry form, each tagged\n" #
    "  with a category (Distributor, Retail, Media, or General).\n" #
    "- **Newsletter subscribers** — email addresses collected through the newsletter\n" #
    "  signup.\n" #
    "\n" #
    "It also exposes the platform's role-based authorization surface and makes the\n" #
    "persisted inquiry and subscriber data queryable through the Caffeine Object\n" #
    "Query Layer (OQL).\n" #
    "\n" #
    "## Public methods\n" #
    "\n" #
    "### Contact & Newsletter\n" #
    "\n" #
    "- `submitInquiry(category : ContactCategory, name : Text, email : Text, message : Text) : async Contact`\n" #
    "  Saves a contact inquiry and returns the stored `Contact` record.\n" #
    "- `subscribeNewsletter(email : Text) : async Subscriber`\n" #
    "  Saves a newsletter subscriber and returns the stored `Subscriber` record.\n" #
    "\n" #
    "### Authorization\n" #
    "\n" #
    "- `_initialize_access_control() : async ()`\n" #
    "  Registers the caller. The first signed-in caller to call this becomes `#admin`;\n" #
    "  every later signed-in caller becomes `#user`. Anonymous callers are ignored.\n" #
    "- `getCallerUserRole() : async UserRole`\n" #
    "  Returns the caller's role (`#admin`, `#user`, or `#guest`).\n" #
    "- `assignCallerUserRole(user : Principal, role : UserRole) : async ()`\n" #
    "  Assigns a role to another principal. Admin-only.\n" #
    "- `isCallerAdmin() : async Bool`\n" #
    "  Returns whether the caller is an admin.\n" #
    "- `_internet_identity_sign_in_start() : async Blob`\n" #
    "  Starts an Internet Identity sign-in challenge; returns a challenge blob.\n" #
    "- `_internet_identity_sign_in_finish() : async Result<(), Error>`\n" #
    "  Completes the sign-in challenge and registers the caller.\n" #
    "\n" #
    "### OQL\n" #
    "\n" #
    "- `schema() : async Text`\n" #
    "  Returns the OQL schema describing the queryable entities.\n" #
    "- `execute(query : Text) : async Text`\n" #
    "  Executes an OQL JSON query against the queryable entities.\n" #
    "\n" #
    "## Authentication and authorization\n" #
    "\n" #
    "The app uses Internet Identity with role-based access control. Anonymous\n" #
    "principals are treated as `#guest`.\n" #
    "\n" #
    "- **Registration prerequisite:** a caller is only registered after signing in\n" #
    "  through the app's own frontend, which calls `_initialize_access_control` (or\n" #
    "  completes the sign-in flow) once. A principal that never signed in through the\n" #
    "  frontend is unregistered even if it belongs to the app's owner. A signed-in\n" #
    "  caller derived against a different origin is a different principal than the\n" #
    "  one the frontend registered.\n" #
    "- **First initializer:** the first signed-in caller to register becomes `#admin`.\n" #
    "  Every subsequent caller becomes `#user`.\n" #
    "- **Unregistered / anonymous callers:**\n" #
    "  - `getCallerUserRole` returns `#guest` for anonymous callers; for a\n" #
    "    signed-in but unregistered caller it traps with 'User is not registered'.\n" #
    "  - `isCallerAdmin` traps with 'User is not registered' for a signed-in but\n" #
    "    unregistered caller (it resolves the caller's role internally).\n" #
    "  - `assignCallerUserRole` traps with 'Unauthorized: Only admins can assign\n" #
    "    user roles' when the caller is not an admin.\n" #
    "- **`submitInquiry` and `subscribeNewsletter` require no authentication** — any\n" #
    "  caller, including anonymous visitors, may submit an inquiry or subscribe.\n" #
    "\n" #
    "### Identity derivation\n" #
    "\n" #
    "The frontend pins an Internet Identity derivation origin, published at\n" #
    "`/.well-known/ii-derivation-origin` when available. An agent already holding the\n" #
    "user's Internet Identity authorization derives the correct per-app principal\n" #
    "against that origin (for example `icp identity link web <name> --app <host>`).\n" #
    "Such a delegation acts with the user's full authority in this app until it\n" #
    "expires.\n" #
    "\n" #
    "## Units and encodings\n" #
    "\n" #
    "- **Identifiers:** `Contact.id` and `Subscriber.id` are `Nat` values, assigned\n" #
    "  sequentially starting at `0` and monotonically increasing.\n" #
    "- **Timestamps:** `Contact.createdAt` and `Subscriber.createdAt` are `Int`\n" #
    "  values in **nanoseconds since the Unix epoch** (`Time.now()`).\n" #
    "- **Category:** `Contact.category` is a variant `ContactCategory` with tags\n" #
    "  `#Distributor`, `#Retail`, `#Media`, `#General`. In OQL it is encoded as the\n" #
    "  text tag name ('Distributor', 'Retail', 'Media', 'General').\n" #
    "- **OQL:** `schema()` and `execute()` exchange JSON text. `execute` takes a JSON\n" #
    "  query string and returns a JSON text result.\n" #
    "\n" #
    "## Lifecycle and polling\n" #
    "\n" #
    "- Inquiries and subscribers are appended on write; there is no update or delete\n" #
    "  endpoint, so records are immutable once created.\n" #
    "- OQL `execute()` is a query and can be polled freely; it does not mutate state.\n" #
    "- There is no long-running job or async completion to poll.\n" #
    "\n" #
    "## Mutation retry safety\n" #
    "\n" #
    "- `submitInquiry` and `subscribeNewsletter` are **not idempotent**: each call\n" #
    "  appends a new record with a fresh sequential id and timestamp. Retrying a\n" #
    "  failed or uncertain call creates a duplicate row. There is no deduplication\n" #
    "  key, so callers should avoid blind retries and instead treat the returned\n" #
    "  record as the success signal.\n" #
    "- `assignCallerUserRole` is idempotent — assigning the same role repeatedly is\n" #
    "  harmless.\n" #
    "\n" #
    "## Errors, traps, limits, and gotchas\n" #
    "\n" #
    "- **Traps:** `getCallerUserRole` and `isCallerAdmin` trap with 'User is not\n" #
    "  registered' for a signed-in but unregistered caller; `assignCallerUserRole`\n" #
    "  traps with 'Unauthorized: Only admins can assign user roles' for non-admin\n" #
    "  callers. A trap rolls back the whole message and surfaces as an opaque reject.\n" #
    "- **OQL authorization:** both queryable entities (`contact` and `subscriber`)\n" #
    "  are `controllerOnly` — only the platform controller (including the Data\n" #
    "  Intelligence agent) can read them; end users cannot query them through OQL.\n" #
    "- **Email notifications are disabled:** submitting an inquiry or subscribing\n" #
    "  does not send any email.\n" #
    "- **No rate limiting or duplicate detection** is applied to submissions.\n"
  };
};
