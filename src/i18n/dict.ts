// SPDX-License-Identifier: BUSL-1.1
// Copyright (c) 2026 Andrei Baranov (84softworks). Licensed under the Business Source License 1.1 - see LICENSE.
//
// Console copy in English and Russian - the single source of every display string. Language-invariant tokens
// (the wordmark, role abbreviations, numbers, hosts, e-mail) live in the components.
import type {
  CallMode,
  CallOutcome,
  ConsoleRole,
  DashboardRange,
  PushDeliveryKind,
  PushDeliveryOutcome,
  RegistrationEventKind,
  ServerEventCategory,
  ServiceCallerAuth,
  ServiceCallOperation,
  SipAccountKind,
} from '@/api/types';

export type Lang = 'en' | 'ru';

/** Locale for numbers and for sorting text in the language on screen. */
export function localeOf(lang: Lang): string {
  return lang === 'ru' ? 'ru-RU' : 'en-US';
}

export interface PageCopy {
  /** Browser tab and page heading. */
  title: string;
  /** Orange one-liner above the heading - what the page is for. */
  kicker: string;
}

export interface Copy {
  /** Suffix of every browser tab title. */
  consoleName: string;
  /** Under the wordmark in the header. */
  byline: string;
  nav: {
    dashboard: string;
    events: string;
    sipAccounts: string;
    consoleUsers: string;
    audit: string;
    integration: string;
    about: string;
    menu: string;
  };
  pages: {
    login: PageCopy;
    dashboard: PageCopy;
    events: PageCopy;
    sipAccounts: PageCopy;
    /** Card of one number: the title names the browser tab, the kicker sits above the number. */
    sipAccount: PageCopy;
    consoleUsers: PageCopy;
    consoleUser: PageCopy;
    audit: PageCopy;
    integration: PageCopy;
    about: PageCopy;
    notFound: PageCopy;
  };
  header: {
    logOut: string;
    language: string;
    lightScheme: string;
    darkScheme: string;
  };
  footer: {
    /** Before the website link: "© 2026" + 84softworks.com. */
    copyright: string;
    server: string;
    console: string;
  };
  common: {
    cancel: string;
    create: string;
    save: string;
    done: string;
    copy: string;
    copied: string;
    copyValue: (label: string) => string;
    block: string;
    unblock: string;
    delete: string;
    newPassword: string;
    replacePassword: string;
    typePasswordByHand: string;
    password: string;
    /** The menu of a record's changes in its card. */
    actions: string;
    back: string;
    toList: string;
    retry: string;
    refresh: string;
    none: string;
  };
  table: {
    /** Before the count under a table. */
    found: string;
    pageSize: string;
    sortDescending: string;
    sortAscending: string;
    sortReset: string;
    columnWidth: (title: string) => string;
    resizeHint: string;
    columnsHidden: (count: number) => string;
    columns: string;
    columnsHint: string;
    moveColumn: (title: string) => string;
    notFitted: string;
    resetColumns: string;
    resetWidths: string;
    loadError: string;
    nothingFound: string;
    resetFilters: string;
    /** Next to the search: clears the search and the filters. */
    reset: string;
  };
  search: {
    label: string;
    clear: string;
    tooShort: string;
    tooLong: string;
  };
  roles: {
    titles: Record<ConsoleRole, string>;
    legend: string;
    makeRole: (title: string) => string;
  };
  login: {
    login: string;
    password: string;
    submit: string;
  };
  dashboard: {
    /** Metric labels, also the series names of the charts. */
    counters: {
      subscribers: string;
      panels: string;
      total: string;
      online: string;
      offline: string;
      pushes: string;
      registrations: string;
      calls: string;
    };
    ranges: Record<DashboardRange, string>;
    fleet: string;
    fleetLede: string;
    presence: string;
    presenceLede: string;
    activity: string;
    activityLede: string;
    /** Prefix of the SIP address under the title: "<sipAddress> sip.example.com:5060". */
    sipAddress: string;
  };
  sipAccounts: {
    kinds: Record<SipAccountKind, string>;
    newNumber: string;
    filterAll: string;
    filterPanels: string;
    filterClients: string;
    searchPlaceholder: string;
    columns: {
      number: string;
      name: string;
      externalId: string;
      kind: string;
      status: string;
      device: string;
    };
    status: { online: string; offline: string; blocked: string };
    noNumbersYet: string;
    neverRegistered: string;
    /** Prefix of the time an offline number was last online. */
    lastOnline: string;
    /** Prefix of the time an online number came up. */
    since: string;
    devices: (count: number) => string;
    actions: { editDetails: string };
    issuedCreated: string;
    issuedPasswordReplaced: string;
    blockTitle: (number: string) => string;
    blockBody: string;
    deleteTitle: (number: string) => string;
    deleteBody: string;
    credentials: { number: string; domain: string; password: string };
    create: {
      title: string;
      name: string;
      nameHint: string;
      externalId: string;
      externalIdHint: Record<SipAccountKind, string>;
      typeNumberByHand: string;
      number: string;
      numberHint: string;
      generatedNumberHint: Record<SipAccountKind, string>;
      passwordHint: string;
      generatedPasswordHint: string;
    };
    edit: {
      title: (number: string) => string;
      nameHint: string;
      externalIdChangeNote: string;
    };
    rotate: {
      title: (number: string) => string;
      body: string;
    };
  };
  sipAccountCard: {
    notFoundTitle: string;
    notFoundBody: string;
    numberSection: string;
    registrationSection: string;
    access: string;
    accessOpen: string;
    created: string;
    passwordRotated: string;
    devicesNow: string;
    userAgent: string;
    received: string;
    contact: string;
    onlineSince: string;
    lastOnline: string;
    lastOffline: string;
    neverRegistered: string;
    /** Link to the event log searched by the number. */
    eventsLink: string;
  };
  consoleUsers: {
    newUser: string;
    searchPlaceholder: string;
    nothingYet: string;
    columns: {
      login: string;
      role: string;
      status: string;
      created: string;
      passwordChanged: string;
    };
    /** Flag on the operator's own record. */
    you: string;
    status: { active: string; blocked: string };
    environmentManaged: string;
    /** Flag on the record the server environment defines; the tooltip is environmentManaged. */
    environmentFlag: string;
    issuedCreated: string;
    issuedPasswordReplaced: string;
    credentials: { login: string; password: string };
    create: {
      title: string;
      login: string;
      loginHint: string;
      role: string;
      passwordHint: string;
      generatedPasswordHint: string;
    };
    reset: {
      title: (login: string) => string;
      body: (login: string) => string;
      passwordHint: string;
    };
  };
  consoleUserCard: {
    notFoundTitle: string;
    notFoundBody: string;
    accountSection: string;
    source: string;
    sourceConsole: string;
  };
  events: {
    filterAll: string;
    /** The category filter: the journals of the log. */
    categories: Record<ServerEventCategory, string>;
    problemsOnly: string;
    /** Next to the refresh button on the first page: the log follows the server by itself. */
    live: string;
    columns: { time: string; event: string; parties: string; outcome: string; details: string };
    searchPlaceholder: string;
    nothingYet: string;
    /** What a line is; also the title of its card. */
    titles: {
      online: string;
      offline: string;
      call: string;
      pushLive: string;
      pushTest: string;
      serviceCall: string;
    };
    /** In a card: show the log searched by the number, the call, the backend. */
    related: { number: string; call: string; backend: string };
    registration: {
      states: Record<RegistrationEventKind, string>;
      number: string;
      account: string;
      noAccount: string;
      userAgent: string;
      received: string;
      contact: string;
    };
    call: {
      from: string;
      to: string;
      mode: string;
      modes: Record<CallMode, string>;
      outcomes: Record<CallOutcome, string>;
      started: string;
      answered: string;
      ended: string;
      /** From the answer to the end. */
      talk: string;
      /** WAKE calls: when the callee came online after the push. */
      calleeRegistered: string;
      wokeAfter: (seconds: number) => string;
      notWokenYet: string;
      notWoken: string;
      notWokenNote: string;
      endReason: string;
      endReasons: Record<string, string>;
      sipCallId: string;
    };
    push: {
      from: string;
      to: string;
      kinds: Record<PushDeliveryKind, string>;
      outcomes: Record<PushDeliveryOutcome, string>;
      httpStatus: string;
      attempts: string;
      callId: string;
      sipCallId: string;
      url: string;
      response: string;
      error: string;
    };
    serviceCall: {
      backend: string;
      /** How the caller identified itself, for calls without a live token. */
      callers: Record<Exclude<ServiceCallerAuth, 'TOKEN'>, string>;
      tokenPrefix: string;
      operations: Record<ServiceCallOperation, string>;
      request: string;
      endpoint: string;
      number: string;
      httpStatus: string;
      /** Short meaning of a status class next to the code. */
      statuses: { ok: string; refused: string; forbidden: string; notFound: string; badRequest: string; serverError: string };
      remoteAddress: string;
      error: string;
    };
    duration: string;
    durationMs: (ms: number) => string;
    openNumber: string;
  };
  audit: {
    columns: { time: string; who: string; action: string; details: string };
    searchPlaceholder: string;
    nothingYet: string;
    actions: Record<string, string>;
  };
  auditCard: {
    target: string;
    targetTypes: Record<string, string>;
    actorTypes: Record<string, string>;
  };
  integration: {
    tokens: {
      title: string;
      lede: string;
      newToken: string;
      columns: { name: string; prefix: string; created: string; lastUsed: string; status: string };
      status: { active: string; revoked: string };
      neverUsed: string;
      searchPlaceholder: string;
      createdBy: string;
      revokedAt: string;
      cardNote: string;
      /** Link to the event log: the calls made with this token. */
      callsLink: string;
      revoke: string;
      revokeTitle: (name: string) => string;
      revokeBody: string;
      issuedTitle: string;
      issuedWarning: string;
      valueLabel: string;
      nothingYet: string;
      create: { title: string; name: string; nameHint: string };
    };
    endpoints: {
      title: string;
      lede: string;
      apiBaseUrl: string;
      apiBaseUrlUnknown: string;
      sipDomain: string;
      kinds: string;
      items: { ensure: string; read: string; rotate: string; disable: string; registration: string };
      example: string;
      openApi: string;
    };
    push: {
      title: string;
      lede: string;
      enabled: string;
      url: string;
      urlHint: string;
      headerName: string;
      headerValue: string;
      headerValueHint: string;
      headerValueSet: (hint: string | null) => string;
      headerValueNotSet: string;
      replaceValue: string;
      clearValue: string;
      connectTimeout: string;
      readTimeout: string;
      savedBy: (login: string, when: string) => string;
      readOnlyNote: string;
      contractTitle: string;
      contractNote: string;
      test: string;
      testModal: {
        title: string;
        body: string;
        caller: string;
        callee: string;
        send: string;
        noUrl: string;
        result: string;
        status: string;
        duration: (ms: number) => string;
        response: string;
        error: string;
        sentBody: string;
      };
    };
  };
  credentialsModal: {
    generatedPasswordWarning: string;
  };
  notFound: {
    body: string;
    back: string;
  };
  about: {
    intro: string;
    versions: string;
    console: string;
    server: string;
    serverUnknown: string;
    sip: string;
    sipDomain: string;
    sipPort: string;
    sipAddress: string;
    legal: string;
    product: string;
    productValue: string;
    licensor: string;
    /** Rendered as "<authorName> (<handle>) · 84softworks". */
    authorName: string;
    website: string;
    source: string;
    contact: string;
    license: string;
    licenseValue: string;
    licenseTerms: string;
    thirdParty: string;
    copyright: string;
  };
  api: {
    unknownError: string;
    unreachable: string;
    requestFailed: (status: string) => string;
    emptyResponse: string;
  };
}

const en: Copy = {
  consoleName: 'ThunderVox Console',
  byline: 'by 84softworks',
  nav: {
    dashboard: 'Dashboard',
    events: 'Events',
    sipAccounts: 'SIP numbers',
    consoleUsers: 'Console users',
    audit: 'Audit',
    integration: 'Integration',
    about: 'About',
    menu: 'Menu',
  },
  pages: {
    login: { title: 'Log in', kicker: 'Operator console' },
    dashboard: { title: 'Dashboard', kicker: 'Presence and activity at a glance' },
    sipAccounts: { title: 'SIP numbers', kicker: 'Intercom panels and subscribers' },
    sipAccount: { title: 'SIP number', kicker: 'SIP number' },
    consoleUsers: { title: 'Console users', kicker: 'Who may log in here' },
    consoleUser: { title: 'Console user', kicker: 'Console user' },
    audit: { title: 'Audit', kicker: 'Who changed what, newest first' },
    events: { title: 'Event log', kicker: 'What happens on the server, newest first' },
    integration: { title: 'Integration', kicker: 'The seam with the operator backend' },
    about: { title: 'ThunderVox Console', kicker: 'About and legal' },
    notFound: { title: 'Page not found', kicker: 'Nothing at this address' },
  },
  header: {
    logOut: 'Log out',
    language: 'Language',
    lightScheme: 'Switch to the light theme',
    darkScheme: 'Switch to the dark theme',
  },
  footer: {
    copyright: '© 2026',
    server: 'Server',
    console: 'Console',
  },
  common: {
    cancel: 'Cancel',
    create: 'Create',
    save: 'Save',
    done: 'Done',
    copy: 'Copy',
    copied: 'Copied',
    copyValue: (label) => `Copy ${label}`,
    block: 'Block',
    unblock: 'Unblock',
    delete: 'Delete',
    newPassword: 'New password',
    replacePassword: 'Replace password',
    typePasswordByHand: 'Type the password by hand',
    password: 'Password',
    actions: 'Actions',
    back: 'Back',
    toList: 'To the list',
    retry: 'Retry',
    refresh: 'Refresh',
    none: '–',
  },
  table: {
    found: 'Found:',
    pageSize: 'Rows per page',
    sortDescending: 'Sort descending',
    sortAscending: 'Sort ascending',
    sortReset: 'Back to the default order',
    columnWidth: (title) => (title ? `Width of the column "${title}"` : 'Column width'),
    resizeHint: 'Drag to change the width. Double click - the default width',
    columnsHidden: (count) => `Columns that did not fit: ${count}`,
    columns: 'Columns',
    columnsHint: 'Tick the columns you need and drag them into your order',
    moveColumn: (title) => `Move the column "${title}" with the up and down arrows`,
    notFitted: 'The dimmed ones did not fit: tick one to show it instead of others',
    resetColumns: 'Reset the columns',
    resetWidths: 'Reset the widths',
    loadError: 'Failed to load',
    nothingFound: 'Nothing found for the search and filters',
    resetFilters: 'Reset the filters',
    reset: 'Reset',
  },
  search: {
    label: 'Search',
    clear: 'Clear the search',
    tooShort: 'Type at least 3 characters to search',
    tooLong: 'The query is longer than 100 characters',
  },
  roles: {
    titles: {
      READER: 'Reader',
      ADMINISTRATOR: 'Administrator',
      SUPER_ADMINISTRATOR: 'Super administrator',
    },
    legend: 'Roles',
    makeRole: (title) => `Make ${title.toLowerCase()}`,
  },
  login: {
    login: 'Login',
    password: 'Password',
    submit: 'Log in',
  },
  dashboard: {
    counters: {
      subscribers: 'subscribers',
      panels: 'panels',
      total: 'total',
      online: 'online',
      offline: 'offline',
      pushes: 'pushes',
      registrations: 'panel registrations',
      calls: 'calls',
    },
    ranges: { '1h': '1 h', '6h': '6 h', '1d': '1 d', '1w': '1 w', '1m': '1 mo' },
    fleet: 'Numbers',
    fleetLede:
      'Subscribers and panels in service over the period, sampled every half-minute; together they make the total - the load on the server and the ceiling of the chart below.',
    presence: 'Presence',
    presenceLede: 'Who is registered: numbers online and offline add up to the same total.',
    activity: 'Activity',
    activityLede: 'Wake pushes sent, panels coming online and calls started, per bucket of the period.',
    sipAddress: 'Devices register to',
  },
  sipAccounts: {
    kinds: { PANEL: 'Panel', CLIENT: 'Subscriber' },
    newNumber: 'New number',
    filterAll: 'All',
    filterPanels: 'Panels',
    filterClients: 'Subscribers',
    searchPlaceholder: 'Number, name, external id, device - partial works',
    columns: {
      number: 'Number',
      name: 'Name',
      externalId: 'External id',
      kind: 'Kind',
      status: 'Status',
      device: 'Device',
    },
    status: { online: 'Online', offline: 'Offline', blocked: 'Blocked' },
    noNumbersYet: 'No numbers yet.',
    neverRegistered: 'never registered',
    lastOnline: 'last online',
    since: 'since',
    devices: (count) => `${count} devices`,
    actions: { editDetails: 'Edit name and external id' },
    issuedCreated: 'Number created',
    issuedPasswordReplaced: 'Password replaced',
    blockTitle: (number) => `Block ${number}`,
    blockBody:
      'The number stops authenticating at once: new registrations and calls from it are refused. Its current registration lasts until it expires, so it can still be called for a few minutes. Unblocking restores it with the same password.',
    deleteTitle: (number) => `Delete ${number}`,
    deleteBody:
      'The number and its password are removed for good. A generated number is never handed out again; to take a device out of service for a while, block it instead.',
    credentials: {
      number: 'Number (username and authentication username)',
      domain: 'SIP domain (also the realm / outbound proxy)',
      password: 'Password',
    },
    create: {
      title: 'New SIP number',
      name: 'Name',
      nameHint: 'Any text, Russian or Latin - shown in the console and later as the caller name. A label, not a key.',
      externalId: 'External id',
      externalIdHint: {
        PANEL:
          "Device id in the operator backend - for Modus the panel's ip:port, which selects the video shown when it calls. Optional for a test number.",
        CLIENT:
          'Subscriber account in the operator backend - whom to wake with a push when this number is called. Optional for a test number.',
      },
      typeNumberByHand: 'Type the number by hand',
      number: 'Number',
      numberHint: 'Digits only, 2 to 16',
      generatedNumberHint: {
        PANEL: 'The server picks the next free panel number (2xxxxxxx).',
        CLIENT: 'The server picks the next free subscriber number (1xxxxxxx).',
      },
      passwordHint: '8 to 64 characters: latin letters, digits and symbols, no spaces',
      generatedPasswordHint: 'The server generates a 16-character password and shows it once.',
    },
    edit: {
      title: (number) => `Edit ${number}`,
      nameHint: 'A label for the console and pushes, not a key',
      externalIdChangeNote: 'Changing it re-keys the number for the operator backend.',
    },
    rotate: {
      title: (number) => `New password for ${number}`,
      body: "The old password stops working at the device's next registration. Until it gets the new password, the device cannot register or call.",
    },
  },
  sipAccountCard: {
    notFoundTitle: 'No such number',
    notFoundBody: 'There is no SIP number with this id. It may have been deleted: a deleted number does not come back, and a generated number is never handed out again.',
    numberSection: 'Number',
    registrationSection: 'Registration',
    access: 'Access',
    accessOpen: 'Registers and calls',
    created: 'Created',
    passwordRotated: 'Password replaced',
    devicesNow: 'Devices now',
    userAgent: 'Device (User-Agent)',
    received: 'Seen from',
    contact: 'Contact',
    onlineSince: 'Online since',
    lastOnline: 'Last online',
    lastOffline: 'Went offline',
    neverRegistered: 'The number has never registered: no device has logged in with it yet.',
    eventsLink: 'Events of the number',
  },
  consoleUsers: {
    newUser: 'New user',
    searchPlaceholder: 'Login, role',
    nothingYet: 'No users yet.',
    columns: {
      login: 'Login',
      role: 'Role',
      status: 'Status',
      created: 'Created',
      passwordChanged: 'Password changed',
    },
    you: 'you',
    status: { active: 'Active', blocked: 'Blocked' },
    environmentManaged: 'Defined by the server environment (TVX_SUPERADMIN_*)',
    environmentFlag: 'environment',
    issuedCreated: 'User created',
    issuedPasswordReplaced: 'Password replaced',
    credentials: { login: 'Login', password: 'Password' },
    create: {
      title: 'New console user',
      login: 'Login',
      loginHint: "3 to 64 characters: latin letters, digits, '.', '_' or '-'",
      role: 'Role',
      passwordHint: 'At least 10 characters',
      generatedPasswordHint: 'The server generates a password and shows it once - hand it over to the user.',
    },
    reset: {
      title: (login) => `New password for ${login}`,
      body: (login) => `${login} is logged out everywhere and logs in again with the new password.`,
      passwordHint: 'At least 10 characters',
    },
  },
  consoleUserCard: {
    notFoundTitle: 'No such user',
    notFoundBody: 'There is no console user with this id, or your role does not manage it.',
    accountSection: 'Account',
    source: 'Defined by',
    sourceConsole: 'The console',
  },
  events: {
    filterAll: 'All',
    categories: { REGISTRATION: 'Registrations', CALL: 'Calls', PUSH: 'Pushes', SERVICE_CALL: 'API' },
    problemsOnly: 'Problems only',
    live: 'updates by itself',
    columns: { time: 'Time', event: 'Event', parties: 'Who', outcome: 'Outcome', details: 'Details' },
    searchPlaceholder: 'Number, external id, call id, token, address – partial works',
    nothingYet: 'Nothing has happened on the server yet.',
    titles: {
      online: 'Panel online',
      offline: 'Panel offline',
      call: 'Call',
      pushLive: 'Wake push',
      pushTest: 'Test push',
      serviceCall: 'API call',
    },
    related: { number: 'All events of the number', call: 'All events of the call', backend: 'All calls of this backend' },
    registration: {
      states: { ONLINE: 'Online', OFFLINE: 'Offline' },
      number: 'Number',
      account: 'Account',
      noAccount: 'no account in the console (an open core)',
      userAgent: 'Device (User-Agent)',
      received: 'Seen from',
      contact: 'Contact',
    },
    call: {
      from: 'From',
      to: 'To',
      mode: 'Path',
      modes: { RELAY: 'straight to the devices', WAKE: 'through a wake push' },
      outcomes: {
        RINGING: 'In progress',
        ANSWERED: 'Answered',
        CANCELED: 'Canceled',
        NO_ANSWER: 'No answer',
        REJECTED: 'Declined',
        FAILED: 'Failed',
      },
      started: 'Started',
      answered: 'Answered',
      ended: 'Ended',
      talk: 'Talk',
      calleeRegistered: 'Callee registered',
      wokeAfter: (seconds) => `registered ${seconds} s after the start`,
      notWokenYet: 'not yet',
      notWoken: 'did not come online during the call',
      notWokenNote: 'registrations of subscribers are not journaled: the server notes on the call when the callee came online or registered a new device while it waited (checked every 10 s)',
      endReason: 'How it ended',
      endReasons: {
        bye: 'hung up after the talk',
        cancel: 'the caller hung up before an answer',
        final: 'the callee side answered with a final code',
        window: 'nobody woke within the wake window',
      },
      sipCallId: 'SIP Call-ID',
    },
    push: {
      from: 'From',
      to: 'To',
      kinds: { LIVE: 'live', TEST: 'test' },
      outcomes: { DELIVERED: 'Delivered', REJECTED: 'Rejected', FAILED: 'Failed', SKIPPED: 'Skipped' },
      httpStatus: 'HTTP status',
      attempts: 'Attempts',
      callId: 'call_id',
      sipCallId: 'sip_call_id',
      url: 'URL',
      response: 'Response',
      error: 'Error',
    },
    serviceCall: {
      backend: 'Backend',
      callers: { UNKNOWN_TOKEN: 'unknown or revoked token', NO_TOKEN: 'no token' },
      tokenPrefix: 'Token prefix',
      operations: {
        READ: 'number read',
        ENSURE: 'number issued',
        DISABLE: 'number disabled',
        REGISTRATION: 'registration checked',
        OTHER: 'unknown request',
      },
      request: 'Request',
      endpoint: 'Endpoint',
      number: 'Number',
      httpStatus: 'HTTP status',
      statuses: {
        ok: 'OK',
        refused: 'no access',
        forbidden: 'not allowed',
        notFound: 'not found',
        badRequest: 'bad request',
        serverError: 'server error',
      },
      remoteAddress: 'From address',
      error: 'Error',
    },
    duration: 'Time, ms',
    durationMs: (ms) => `${ms} ms`,
    openNumber: 'Card of the number',
  },
  audit: {
    columns: { time: 'Time', who: 'Who', action: 'Action', details: 'Details' },
    searchPlaceholder: 'Who, number, login, details - partial works',
    nothingYet: 'Nothing has happened yet.',
    actions: {
      SIP_ACCOUNT_CREATED: 'Number created',
      SIP_ACCOUNT_RENAMED: 'Number renamed',
      SIP_ACCOUNT_DETAILS_UPDATED: 'Number name or external id changed',
      SIP_ACCOUNT_PASSWORD_ROTATED: 'Number password replaced',
      SIP_ACCOUNT_BLOCKED: 'Number blocked',
      SIP_ACCOUNT_UNBLOCKED: 'Number unblocked',
      SIP_ACCOUNT_DELETED: 'Number deleted',
      CONSOLE_USER_CREATED: 'User created',
      CONSOLE_USER_UPDATED: 'User changed',
      CONSOLE_USER_PASSWORD_RESET: 'User password replaced',
      SUPER_ADMINISTRATOR_SYNCED: 'Super administrator synced from the environment',
      SERVICE_TOKEN_CREATED: 'Service token issued',
      SERVICE_TOKEN_REVOKED: 'Service token revoked',
      PUSH_SETTINGS_UPDATED: 'Wake push settings changed',
      PUSH_TEST_SENT: 'Test push sent',
    },
  },
  auditCard: {
    target: 'Record',
    targetTypes: {
      SIP_ACCOUNT: 'SIP number',
      CONSOLE_USER: 'Console user',
      SERVICE_TOKEN: 'Service token',
      PUSH_SETTINGS: 'Wake push settings',
    },
    actorTypes: {
      ADMIN: 'Console user',
      SERVICE: 'Operator backend (service API)',
      SYSTEM: 'The server itself',
    },
  },
  integration: {
    tokens: {
      title: 'API access',
      lede: 'Named tokens of the service API. A token opens everything the operator backend may do; every change made with it is signed by the token name in the audit trail.',
      newToken: 'New token',
      columns: { name: 'Name', prefix: 'Prefix', created: 'Created', lastUsed: 'Last used', status: 'Status' },
      status: { active: 'Active', revoked: 'Revoked' },
      neverUsed: 'never',
      searchPlaceholder: 'Name, prefix, issued by',
      createdBy: 'Issued by',
      revokedAt: 'Revoked',
      cardNote: 'The token value is shown only when it is issued; the server keeps its hash.',
      callsLink: 'Calls with this token',
      revoke: 'Revoke',
      revokeTitle: (name) => `Revoke the token "${name}"?`,
      revokeBody: 'The operator backend stops working with this token at once. Issue a new one and put it into the integration before revoking the old one.',
      issuedTitle: 'Token issued',
      issuedWarning: 'Copy the token now: only its hash is stored and it will not be shown again.',
      valueLabel: 'Token',
      nothingYet: 'No tokens yet: the service API refuses every call until one is issued.',
      create: {
        title: 'New token',
        name: 'Name',
        nameHint: 'Who uses it (the operator backend, an integrator); the audit trail shows it as token:<name>',
      },
    },
    endpoints: {
      title: 'Endpoints',
      lede: 'Ready-made calls of the service API, with the X-SERVICE-TOKEN header carrying a token from above. The same id always gets the same number.',
      apiBaseUrl: 'API base URL',
      apiBaseUrlUnknown: 'not set in the deployment (TVX_PUBLIC_API_URL) - the paths below are relative',
      sipDomain: 'SIP domain (realm)',
      kinds:
        'kind is PANEL for an intercom panel (external_id = its device id in the operator backend, for Modus the host:port of controls/devices) or CLIENT for an app subscriber (external_id = the subscriber account).',
      items: {
        ensure: 'Create or get the number of an endpoint (upsert): the password is in the response on creation only',
        read: 'The number as it is - never a password',
        rotate: 'Issue a new password (in the response)',
        disable: 'Out of service: blocked, kept for the id; the next PUT brings it back',
        registration: 'Whether the endpoint is registered right now',
      },
      example: 'Example',
      openApi: 'OpenAPI document and Swagger UI',
    },
    push: {
      title: 'Wake push',
      lede: 'When a panel calls a subscriber whose phone is asleep, the core parks the call and this server posts a wake request to the operator backend. The backend pushes the phone, the phone registers, the call goes through.',
      enabled: 'Send wake pushes',
      url: 'URL',
      urlHint: 'POST endpoint of the operator backend that turns the request into a push',
      headerName: 'Auth header',
      headerValue: 'Auth header value',
      headerValueHint: 'Stored and never shown again. Leave empty to keep the current value.',
      headerValueSet: (hint) => (hint ? `set, ends with …${hint}` : 'set'),
      headerValueNotSet: 'not set',
      replaceValue: 'Replace the value',
      clearValue: 'Clear the value',
      connectTimeout: 'Connect timeout, ms',
      readTimeout: 'Read timeout, ms',
      savedBy: (login, when) => `Saved by ${login}, ${when}`,
      readOnlyNote: 'Only the super administrator changes these settings.',
      contractTitle: 'Request body (contract v2)',
      contractNote:
        'call_id is a UUID made per call (the operator keys its call history by it); sip_call_id is the SIP Call-ID for the core log; caller_id and callee_id are the external ids of the two numbers - null when a number has none. The three v1 names (call_id, caller_id, callee_id) are kept.',
      test: 'Test push',
      testModal: {
        title: 'Test push',
        body: 'The same request a live call would send, to the URL above, right now. The result goes to the event log as a test push.',
        caller: 'Calling panel',
        callee: 'Called subscriber',
        send: 'Send',
        noUrl: 'Set the URL and save the settings first.',
        result: 'Result',
        status: 'HTTP status',
        duration: (ms) => `${ms} ms`,
        response: 'Response',
        error: 'Error',
        sentBody: 'Sent body',
      },
    },
  },
  credentialsModal: {
    generatedPasswordWarning:
      'Copy the password now: it is not stored and will not be shown again. A lost password is replaced with a new one.',
  },
  notFound: {
    body: 'There is nothing at this address.',
    back: 'Back to the dashboard',
  },
  about: {
    intro:
      'Operator console of the ThunderVox SIP endpoint platform: SIP numbers of intercom panels and subscribers, who is registered right now, the event log of the server, console users and the audit trail. ThunderVox is a product of 84softworks.',
    versions: 'Versions',
    console: 'Console',
    server: 'Server',
    serverUnknown: 'not reachable',
    sip: 'SIP core',
    sipDomain: 'SIP domain (realm)',
    sipPort: 'Port, UDP and TCP',
    sipAddress: 'Address for devices',
    legal: 'Legal',
    product: 'Product',
    productValue: 'ThunderVox – SIP platform for IP devices by 84softworks',
    licensor: 'Author and licensor',
    authorName: 'Andrei Baranov',
    website: 'Website',
    source: 'Source code',
    contact: 'Contact',
    license: 'License',
    licenseValue: 'Business Source License 1.1',
    licenseTerms:
      'Non-production use is free. Production use is permitted for up to three SIP endpoints in total; beyond that a commercial license from the licensor is required. Four years after publication the work becomes available under the Mozilla Public License 2.0.',
    thirdParty:
      'ThunderVox ships alongside Kamailio, rtpengine, PostgreSQL, nginx and other third-party software, each under its own license (NOTICE in the umbrella repository).',
    copyright: '© 2026 Andrei Baranov (84softworks). All rights reserved under the Business Source License 1.1.',
  },
  api: {
    unknownError: 'Unknown error',
    unreachable: 'Server is unreachable',
    requestFailed: (status) => `Request failed (${status})`,
    emptyResponse: 'Empty response',
  },
};

const ru: Copy = {
  consoleName: 'Консоль ThunderVox',
  byline: 'by 84softworks',
  nav: {
    dashboard: 'Обзор',
    events: 'События',
    sipAccounts: 'SIP-номера',
    consoleUsers: 'Пользователи',
    audit: 'Журнал',
    integration: 'Интеграция',
    about: 'О консоли',
    menu: 'Меню',
  },
  pages: {
    login: { title: 'Вход', kicker: 'Операторская консоль' },
    dashboard: { title: 'Обзор', kicker: 'Присутствие и активность одним взглядом' },
    sipAccounts: { title: 'SIP-номера', kicker: 'Домофонные панели и абоненты' },
    sipAccount: { title: 'SIP-номер', kicker: 'SIP-номер' },
    consoleUsers: { title: 'Пользователи консоли', kicker: 'Кто может сюда войти' },
    consoleUser: { title: 'Пользователь консоли', kicker: 'Пользователь консоли' },
    audit: { title: 'Журнал действий', kicker: 'Кто что изменил, новые сверху' },
    events: { title: 'Журнал событий', kicker: 'Что происходит на сервере, новые сверху' },
    integration: { title: 'Интеграция', kicker: 'Стык с бэкендом оператора' },
    about: { title: 'Консоль ThunderVox', kicker: 'О консоли и правовая информация' },
    notFound: { title: 'Страница не найдена', kicker: 'По этому адресу ничего нет' },
  },
  header: {
    logOut: 'Выйти',
    language: 'Язык',
    lightScheme: 'Светлая тема',
    darkScheme: 'Тёмная тема',
  },
  footer: {
    copyright: '© 2026',
    server: 'Сервер',
    console: 'Консоль',
  },
  common: {
    cancel: 'Отмена',
    create: 'Создать',
    save: 'Сохранить',
    done: 'Готово',
    copy: 'Копировать',
    copied: 'Скопировано',
    copyValue: (label) => `Копировать: ${label}`,
    block: 'Заблокировать',
    unblock: 'Разблокировать',
    delete: 'Удалить',
    newPassword: 'Новый пароль',
    replacePassword: 'Заменить пароль',
    typePasswordByHand: 'Ввести пароль вручную',
    password: 'Пароль',
    actions: 'Действия',
    back: 'Назад',
    toList: 'К списку',
    retry: 'Повторить',
    refresh: 'Обновить',
    none: '–',
  },
  table: {
    found: 'Найдено:',
    pageSize: 'Строк на странице',
    sortDescending: 'Сортировать по убыванию',
    sortAscending: 'Сортировать по возрастанию',
    sortReset: 'Вернуть порядок по умолчанию',
    columnWidth: (title) => (title ? `Ширина колонки «${title}»` : 'Ширина колонки'),
    resizeHint: 'Потяните, чтобы изменить ширину. Двойной щелчок – ширина по умолчанию',
    columnsHidden: (count) => `Столбцы, не поместились: ${count}`,
    columns: 'Столбцы',
    columnsHint: 'Отметьте нужные столбцы и перетащите их в своём порядке',
    moveColumn: (title) => `Переместить столбец «${title}» стрелками вверх и вниз`,
    notFitted: 'Серые не поместились – отметьте, чтобы показать вместо других',
    resetColumns: 'Вернуть столбцы по умолчанию',
    resetWidths: 'Вернуть ширину по умолчанию',
    loadError: 'Ошибка загрузки',
    nothingFound: 'Ничего не найдено по поиску и фильтрам',
    resetFilters: 'Сбросить фильтры',
    reset: 'Сбросить',
  },
  search: {
    label: 'Поиск',
    clear: 'Очистить поиск',
    tooShort: 'Для поиска введите не меньше 3 символов',
    tooLong: 'Запрос длиннее 100 символов',
  },
  roles: {
    titles: {
      READER: 'Наблюдатель',
      ADMINISTRATOR: 'Администратор',
      SUPER_ADMINISTRATOR: 'Суперадминистратор',
    },
    legend: 'Роли',
    makeRole: (title) => `Сделать: ${title.toLowerCase()}`,
  },
  login: {
    login: 'Логин',
    password: 'Пароль',
    submit: 'Войти',
  },
  dashboard: {
    counters: {
      subscribers: 'абонентов',
      panels: 'панелей',
      total: 'всего',
      online: 'онлайн',
      offline: 'офлайн',
      pushes: 'пушей',
      registrations: 'регистраций панелей',
      calls: 'звонков',
    },
    ranges: { '1h': '1 ч', '6h': '6 ч', '1d': '1 д', '1w': '1 нед', '1m': '1 мес' },
    fleet: 'Номера',
    fleetLede:
      'Абоненты и панели в работе за период, срез каждые полминуты; вместе они дают «всего» – нагрузку на сервер и потолок графика ниже.',
    presence: 'Присутствие',
    presenceLede: 'Кто зарегистрирован: номера онлайн и офлайн в сумме дают то же «всего».',
    activity: 'Активность',
    activityLede: 'Отправленные пуши, вышедшие на связь панели и начатые звонки по отрезкам периода.',
    sipAddress: 'Устройства регистрируются на',
  },
  sipAccounts: {
    kinds: { PANEL: 'Панель', CLIENT: 'Абонент' },
    newNumber: 'Новый номер',
    filterAll: 'Все',
    filterPanels: 'Панели',
    filterClients: 'Абоненты',
    searchPlaceholder: 'Номер, имя, внешний id, устройство – можно частью',
    columns: {
      number: 'Номер',
      name: 'Имя',
      externalId: 'Внешний id',
      kind: 'Тип',
      status: 'Статус',
      device: 'Устройство',
    },
    status: { online: 'Онлайн', offline: 'Офлайн', blocked: 'Заблокирован' },
    noNumbersYet: 'Номеров пока нет.',
    neverRegistered: 'ни разу не регистрировался',
    lastOnline: 'был онлайн',
    since: 'с',
    devices: (count) => `устройств: ${count}`,
    actions: { editDetails: 'Изменить имя и внешний id' },
    issuedCreated: 'Номер создан',
    issuedPasswordReplaced: 'Пароль заменён',
    blockTitle: (number) => `Заблокировать ${number}`,
    blockBody:
      'Номер сразу перестаёт проходить авторизацию: новые регистрации и звонки с него отклоняются. Текущая регистрация живёт до истечения срока, поэтому несколько минут на номер ещё можно позвонить. Разблокировка возвращает его с тем же паролем.',
    deleteTitle: (number) => `Удалить ${number}`,
    deleteBody:
      'Номер и его пароль удаляются безвозвратно. Сгенерированный номер больше никому не выдаётся; чтобы временно вывести устройство из работы, заблокируйте номер.',
    credentials: {
      number: 'Номер (username и authentication username)',
      domain: 'SIP-домен (он же realm / outbound proxy)',
      password: 'Пароль',
    },
    create: {
      title: 'Новый SIP-номер',
      name: 'Имя',
      nameHint: 'Любой текст, русский или латиница – виден в консоли и позже как имя звонящего. Подпись, не ключ.',
      externalId: 'Внешний id',
      externalIdHint: {
        PANEL:
          'Id устройства в бэкенде оператора – для Модуса ip:port панели, по нему выбирается видео при звонке. Для тестового номера не обязателен.',
        CLIENT:
          'Лицевой счёт абонента в бэкенде оператора – кого будить пушом при звонке на этот номер. Для тестового номера не обязателен.',
      },
      typeNumberByHand: 'Ввести номер вручную',
      number: 'Номер',
      numberHint: 'Только цифры, от 2 до 16',
      generatedNumberHint: {
        PANEL: 'Сервер выдаст следующий свободный номер панели (2xxxxxxx).',
        CLIENT: 'Сервер выдаст следующий свободный номер абонента (1xxxxxxx).',
      },
      passwordHint: 'От 8 до 64 символов: латиница, цифры и знаки, без пробелов',
      generatedPasswordHint: 'Сервер сгенерирует пароль из 16 символов и покажет его один раз.',
    },
    edit: {
      title: (number) => `Изменить ${number}`,
      nameHint: 'Подпись для консоли и пушей, не ключ',
      externalIdChangeNote: 'Смена id перепривязывает номер в бэкенде оператора.',
    },
    rotate: {
      title: (number) => `Новый пароль для ${number}`,
      body: 'Старый пароль перестаёт работать при следующей регистрации устройства. Пока устройство не получит новый пароль, оно не сможет регистрироваться и звонить.',
    },
  },
  sipAccountCard: {
    notFoundTitle: 'Номер не найден',
    notFoundBody: 'SIP-номера с таким id нет. Возможно, его удалили: удалённый номер не восстанавливается, а сгенерированный никому больше не выдаётся.',
    numberSection: 'Номер',
    registrationSection: 'Регистрация',
    access: 'Доступ',
    accessOpen: 'Регистрируется и звонит',
    created: 'Создан',
    passwordRotated: 'Пароль заменён',
    devicesNow: 'Устройств сейчас',
    userAgent: 'Устройство (User-Agent)',
    received: 'Откуда виден',
    contact: 'Contact',
    onlineSince: 'Онлайн с',
    lastOnline: 'Был онлайн',
    lastOffline: 'Ушёл в офлайн',
    neverRegistered: 'Номер ни разу не регистрировался: с ним ещё не входило ни одно устройство.',
    eventsLink: 'События номера',
  },
  consoleUsers: {
    newUser: 'Новый пользователь',
    searchPlaceholder: 'Логин, роль',
    nothingYet: 'Пользователей пока нет.',
    columns: {
      login: 'Логин',
      role: 'Роль',
      status: 'Статус',
      created: 'Создан',
      passwordChanged: 'Пароль изменён',
    },
    you: 'вы',
    status: { active: 'Активен', blocked: 'Заблокирован' },
    environmentManaged: 'Задан окружением сервера (TVX_SUPERADMIN_*)',
    environmentFlag: 'окружение',
    issuedCreated: 'Пользователь создан',
    issuedPasswordReplaced: 'Пароль заменён',
    credentials: { login: 'Логин', password: 'Пароль' },
    create: {
      title: 'Новый пользователь консоли',
      login: 'Логин',
      loginHint: "От 3 до 64 символов: латиница, цифры, '.', '_' или '-'",
      role: 'Роль',
      passwordHint: 'Не короче 10 символов',
      generatedPasswordHint: 'Сервер сгенерирует пароль и покажет его один раз – передайте его пользователю.',
    },
    reset: {
      title: (login) => `Новый пароль для ${login}`,
      body: (login) => `${login} выходит из консоли везде и входит заново с новым паролем.`,
      passwordHint: 'Не короче 10 символов',
    },
  },
  consoleUserCard: {
    notFoundTitle: 'Пользователь не найден',
    notFoundBody: 'Пользователя консоли с таким id нет, или ваша роль им не управляет.',
    accountSection: 'Учётная запись',
    source: 'Кем задан',
    sourceConsole: 'Консолью',
  },
  events: {
    filterAll: 'Все',
    categories: { REGISTRATION: 'Регистрации', CALL: 'Звонки', PUSH: 'Пуши', SERVICE_CALL: 'API' },
    problemsOnly: 'Только сбои',
    live: 'обновляется сам',
    columns: { time: 'Время', event: 'Событие', parties: 'Кто', outcome: 'Итог', details: 'Подробности' },
    searchPlaceholder: 'Номер, внешний id, call id, токен, адрес – можно частью',
    nothingYet: 'На сервере ещё ничего не происходило.',
    titles: {
      online: 'Панель онлайн',
      offline: 'Панель офлайн',
      call: 'Звонок',
      pushLive: 'Пробуждающий пуш',
      pushTest: 'Тестовый пуш',
      serviceCall: 'Вызов API',
    },
    related: { number: 'Все события номера', call: 'Все события звонка', backend: 'Все вызовы этого бэкенда' },
    registration: {
      states: { ONLINE: 'Онлайн', OFFLINE: 'Офлайн' },
      number: 'Номер',
      account: 'Учётная запись',
      noAccount: 'в консоли не заведён (открытое ядро)',
      userAgent: 'Устройство (User-Agent)',
      received: 'Откуда виден',
      contact: 'Contact',
    },
    call: {
      from: 'Кто звонил',
      to: 'Кому',
      mode: 'Путь',
      modes: { RELAY: 'сразу на устройства', WAKE: 'через пробуждающий пуш' },
      outcomes: {
        RINGING: 'Идёт',
        ANSWERED: 'Отвечен',
        CANCELED: 'Отменён',
        NO_ANSWER: 'Без ответа',
        REJECTED: 'Отклонён',
        FAILED: 'Сбой',
      },
      started: 'Начало',
      answered: 'Ответ',
      ended: 'Конец',
      talk: 'Разговор',
      calleeRegistered: 'Абонент зарегистрировался',
      wokeAfter: (seconds) => `зарегистрировался через ${seconds} с после начала`,
      notWokenYet: 'ещё нет',
      notWoken: 'за время звонка в онлайн не вышел',
      notWokenNote: 'регистрации абонентов в журнал не пишутся: сервер отмечает на звонке, когда вызываемый вышел в онлайн или зарегистрировал новое устройство, пока звонок ждал (проверка раз в 10 с)',
      endReason: 'Чем кончился',
      endReasons: {
        bye: 'положили трубку после разговора',
        cancel: 'звонящий сбросил до ответа',
        final: 'сторона абонента ответила финальным кодом',
        window: 'за окно пробуждения никто не проснулся',
      },
      sipCallId: 'SIP Call-ID',
    },
    push: {
      from: 'От',
      to: 'Кому',
      kinds: { LIVE: 'звонок', TEST: 'тест' },
      outcomes: { DELIVERED: 'Доставлен', REJECTED: 'Отклонён', FAILED: 'Не доставлен', SKIPPED: 'Пропущен' },
      httpStatus: 'HTTP-статус',
      attempts: 'Попыток',
      callId: 'call_id',
      sipCallId: 'sip_call_id',
      url: 'URL',
      response: 'Ответ',
      error: 'Ошибка',
    },
    serviceCall: {
      backend: 'Бэкенд',
      callers: { UNKNOWN_TOKEN: 'неизвестный или отозванный токен', NO_TOKEN: 'без токена' },
      tokenPrefix: 'Префикс токена',
      operations: {
        READ: 'запрос номера',
        ENSURE: 'выдача номера',
        DISABLE: 'снятие номера',
        REGISTRATION: 'проверка регистрации',
        OTHER: 'неизвестный запрос',
      },
      request: 'Запрос',
      endpoint: 'Эндпоинт',
      number: 'Номер',
      httpStatus: 'HTTP-статус',
      statuses: {
        ok: 'успех',
        refused: 'нет доступа',
        forbidden: 'запрещено',
        notFound: 'не найдено',
        badRequest: 'ошибка запроса',
        serverError: 'сбой сервера',
      },
      remoteAddress: 'С адреса',
      error: 'Ошибка',
    },
    duration: 'Время, мс',
    durationMs: (ms) => `${ms} мс`,
    openNumber: 'Карточка номера',
  },
  audit: {
    columns: { time: 'Время', who: 'Кто', action: 'Действие', details: 'Подробности' },
    searchPlaceholder: 'Кто, номер, логин, подробности – можно частью',
    nothingYet: 'Пока ничего не происходило.',
    actions: {
      SIP_ACCOUNT_CREATED: 'Номер создан',
      SIP_ACCOUNT_RENAMED: 'Номер переименован',
      SIP_ACCOUNT_DETAILS_UPDATED: 'Изменены имя или внешний id номера',
      SIP_ACCOUNT_PASSWORD_ROTATED: 'Пароль номера заменён',
      SIP_ACCOUNT_BLOCKED: 'Номер заблокирован',
      SIP_ACCOUNT_UNBLOCKED: 'Номер разблокирован',
      SIP_ACCOUNT_DELETED: 'Номер удалён',
      CONSOLE_USER_CREATED: 'Пользователь создан',
      CONSOLE_USER_UPDATED: 'Пользователь изменён',
      CONSOLE_USER_PASSWORD_RESET: 'Пароль пользователя заменён',
      SUPER_ADMINISTRATOR_SYNCED: 'Суперадминистратор синхронизирован из окружения',
      SERVICE_TOKEN_CREATED: 'Выпущен сервисный токен',
      SERVICE_TOKEN_REVOKED: 'Отозван сервисный токен',
      PUSH_SETTINGS_UPDATED: 'Изменены настройки пуша',
      PUSH_TEST_SENT: 'Отправлен тестовый пуш',
    },
  },
  auditCard: {
    target: 'Запись',
    targetTypes: {
      SIP_ACCOUNT: 'SIP-номер',
      CONSOLE_USER: 'Пользователь консоли',
      SERVICE_TOKEN: 'Сервисный токен',
      PUSH_SETTINGS: 'Настройки пуша',
    },
    actorTypes: {
      ADMIN: 'Пользователь консоли',
      SERVICE: 'Бэкенд оператора (service-API)',
      SYSTEM: 'Сам сервер',
    },
  },
  integration: {
    tokens: {
      title: 'Доступ к API',
      lede: 'Именованные токены service-API. Токен открывает всё, что может бэкенд оператора; каждое изменение, сделанное им, подписано в журнале действий именем токена.',
      newToken: 'Новый токен',
      columns: { name: 'Название', prefix: 'Префикс', created: 'Создан', lastUsed: 'Использован', status: 'Статус' },
      status: { active: 'Активен', revoked: 'Отозван' },
      neverUsed: 'ни разу',
      searchPlaceholder: 'Название, префикс, кто выпустил',
      createdBy: 'Кто выпустил',
      revokedAt: 'Отозван',
      cardNote: 'Значение токена показывается только при выпуске; сервер хранит его хэш.',
      callsLink: 'Вызовы с этим токеном',
      revoke: 'Отозвать',
      revokeTitle: (name) => `Отозвать токен «${name}»?`,
      revokeBody: 'Бэкенд оператора с этим токеном перестанет работать сразу. Сначала выпустите новый и впишите его в интеграцию, потом отзывайте старый.',
      issuedTitle: 'Токен выпущен',
      issuedWarning: 'Скопируйте токен сейчас: хранится только его хэш, второй раз он не покажется.',
      valueLabel: 'Токен',
      nothingYet: 'Токенов ещё нет: service-API отвечает отказом, пока не выпущен хотя бы один.',
      create: {
        title: 'Новый токен',
        name: 'Название',
        nameHint: 'Кто им пользуется (бэкенд оператора, интегратор); в журнале действий это token:<название>',
      },
    },
    endpoints: {
      title: 'Эндпоинты',
      lede: 'Готовые вызовы service-API; токен из блока выше идёт в заголовке X-SERVICE-TOKEN. Один и тот же id всегда получает один и тот же номер.',
      apiBaseUrl: 'Базовый URL API',
      apiBaseUrlUnknown: 'не задан в деплое (TVX_PUBLIC_API_URL) – пути ниже относительные',
      sipDomain: 'SIP-домен (realm)',
      kinds:
        'kind – PANEL для домофонной панели (external_id = её id в бэкенде оператора, для Модуса host:port из controls/devices) или CLIENT для абонента приложения (external_id = лицевой счёт).',
      items: {
        ensure: 'Создать или получить номер абонента (upsert): пароль в ответе только при создании',
        read: 'Номер как есть – пароля не бывает',
        rotate: 'Выдать новый пароль (в ответе)',
        disable: 'Снять с обслуживания: блок, номер остаётся за id; следующий PUT вернёт его',
        registration: 'Зарегистрирован ли абонент прямо сейчас',
      },
      example: 'Пример',
      openApi: 'Документ OpenAPI и Swagger UI',
    },
    push: {
      title: 'Пробуждающий пуш',
      lede: 'Когда панель звонит абоненту, чей телефон спит, ядро паркует звонок, а этот сервер шлёт бэкенду оператора запрос на пробуждение. Бэкенд будит телефон пушем, телефон регистрируется, звонок доходит.',
      enabled: 'Слать пробуждающие пуши',
      url: 'URL',
      urlHint: 'POST-метод бэкенда оператора, который превращает запрос в пуш',
      headerName: 'Заголовок авторизации',
      headerValue: 'Значение заголовка',
      headerValueHint: 'Хранится и больше не показывается. Пустое поле – оставить текущее значение.',
      headerValueSet: (hint) => (hint ? `задано, оканчивается на …${hint}` : 'задано'),
      headerValueNotSet: 'не задано',
      replaceValue: 'Заменить значение',
      clearValue: 'Очистить значение',
      connectTimeout: 'Таймаут соединения, мс',
      readTimeout: 'Таймаут ответа, мс',
      savedBy: (login, when) => `Сохранил ${login}, ${when}`,
      readOnlyNote: 'Эти настройки меняет только суперадминистратор.',
      contractTitle: 'Тело запроса (контракт v2)',
      contractNote:
        'call_id – UUID на каждый звонок (оператор ключует им историю звонков); sip_call_id – SIP Call-ID для лога ядра; caller_id и callee_id – внешние id обоих номеров, null, если у номера его нет. Три имени v1 (call_id, caller_id, callee_id) сохранены.',
      test: 'Тестовый пуш',
      testModal: {
        title: 'Тестовый пуш',
        body: 'Тот же запрос, что ушёл бы при живом звонке, на адрес выше, прямо сейчас. Результат попадает в журнал событий как тестовый пуш.',
        caller: 'Звонящая панель',
        callee: 'Вызываемый абонент',
        send: 'Отправить',
        noUrl: 'Сначала задайте URL и сохраните настройки.',
        result: 'Результат',
        status: 'HTTP-статус',
        duration: (ms) => `${ms} мс`,
        response: 'Ответ',
        error: 'Ошибка',
        sentBody: 'Отправленное тело',
      },
    },
  },
  credentialsModal: {
    generatedPasswordWarning:
      'Скопируйте пароль сейчас: он не хранится и больше не будет показан. Потерянный пароль заменяется новым.',
  },
  notFound: {
    body: 'По этому адресу ничего нет.',
    back: 'Вернуться на обзор',
  },
  about: {
    intro:
      'Операторская консоль SIP-платформы ThunderVox: SIP-номера домофонных панелей и абонентов, кто зарегистрирован прямо сейчас, журнал событий сервера, пользователи консоли и журнал действий. ThunderVox – продукт 84softworks.',
    versions: 'Версии',
    console: 'Консоль',
    server: 'Сервер',
    serverUnknown: 'недоступен',
    sip: 'SIP-ядро',
    sipDomain: 'SIP-домен (realm)',
    sipPort: 'Порт, UDP и TCP',
    sipAddress: 'Адрес для устройств',
    legal: 'Правовая информация',
    product: 'Продукт',
    productValue: 'ThunderVox – SIP-платформа IP-устройств от 84softworks',
    licensor: 'Автор и лицензиар',
    authorName: 'Андрей Баранов',
    website: 'Сайт',
    source: 'Исходный код',
    contact: 'Связь',
    license: 'Лицензия',
    licenseValue: 'Business Source License 1.1',
    licenseTerms:
      'Непродуктивное использование бесплатно. Продуктивное использование разрешено не более чем для трёх SIP-устройств в сумме; сверх этого нужна коммерческая лицензия от лицензиара. Через четыре года после публикации код становится доступен по Mozilla Public License 2.0.',
    thirdParty:
      'ThunderVox поставляется вместе с Kamailio, rtpengine, PostgreSQL, nginx и другим сторонним ПО, у каждого своя лицензия (NOTICE в зонтичном репозитории).',
    copyright: '© 2026 Андрей Баранов (84softworks). Все права защищены согласно Business Source License 1.1.',
  },
  api: {
    unknownError: 'Неизвестная ошибка',
    unreachable: 'Сервер недоступен',
    requestFailed: (status) => `Запрос не выполнен (${status})`,
    emptyResponse: 'Пустой ответ',
  },
};

export const dict: Record<Lang, Copy> = { en, ru };
