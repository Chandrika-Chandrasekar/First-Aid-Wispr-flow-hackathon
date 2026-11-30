import type { LanguageCode } from '../types/emergency';

export interface DashboardStrings {
  nav: {
    signedInSuffix: string;
    voiceShort: string;
    firstAidShort: string;
    hospitalsShort: string;
    more: string;
    moreOptions: string;
    closeMenu: string;
  };
  home: {
    futureEnhancementsTitle: string;
    futureEnhancementsText: string;
    requestingMic: string;
    transcribingVoice: string;
    matchingProtocol: string;
    hearingLabel: string;
    micUnsupportedNotice: string;
    dialerHint: string;
    hospitalsSub: string;
    firstAidSub: string;
    contactsSub: string;
    viewAll14: string;
    criticalPriority: string;
    urgentCare: string;
    privacyFooter: string;
  };
  voice: {
    criticalPriority: string;
    urgentPriority: string;
    severityLabel: string;
    lastReviewed: string;
    understoodGemini: string;
    matchedOffline: string;
    heardLabel: string;
    alsoDetectedLabel: string;
    voiceSpeed: string;
    preparingVoice: string;
    showFullWarnings: string;
    hideFullReference: string;
    ageConsiderations: string;
    referenceSources: string;
    voiceReplyTitle: string;
    voiceCommandsHint: string;
    speakAnswerBtn: string;
    transcribingBtn: string;
    triageCheckTitle: string;
    responderSupplementNote: string;
    openResponderCoord: string;
    whatToDoTitle: string;
    playFullGuide: string;
    listenThisStep: string;
    currentlySpeaking: string;
    emergencyGuideIntro: string;
    doNotDoIntroVoice: string;
    allStepsShownNote: string;
  };
  firstAid: {
    subtitle: string;
    availableOfflineCount: string;
    searchPlaceholder: string;
    all14Protocols: string;
    startVoiceGuide: string;
    availableOfflineTag: string;
    stepByStepTitle: string;
    listenBtn: string;
    adultsVsChildren: string;
    referenceSources: string;
    reviewedTag: string;
    reviewPendingTag: string;
    readGuideBtn: string;
    voiceGuideBtn: string;
  };
  hospitals: {
    subtitlePrefix: string;
    subtitleSuffix: string;
    stopSharing: string;
    offlineWarning: string;
    whyNeededTitle: string;
    whyNeededBody: string;
    refreshGps: string;
    allowLocationBtn: string;
    manualPlaceholder: string;
    searchBtn: string;
    quickLookupLabel: string;
    radiusLabel: string;
    matchingAreasLabel: string;
    adjustPinHint: string;
    yourPinLabel: string;
    gpsAccuracyLabel: string;
    coarseLocationWarning: string;
    showingNear: string;
    sourceLabel: string;
    foundLabel: string;
    noneFound: string;
    phoneLabel: string;
    notListed: string;
    erNotVerified: string;
    callBtn: string;
    navigateMaps: string;
    hospitalTag: string;
    clinicTag: string;
    closestBadge: string;
    meterUnit: string;
    kmUnit: string;
    liveGpsActive: string;
    fetchingLiveGps: string;
  };
  responders: {
    title: string;
    subtitle: string;
    noticeTitle: string;
    noticeBody: string;
    offlineNotice: string;
    signInTitle: string;
    signInBody: string;
    signInBtn: string;
    tabTestAlert: string;
    tabPortal: string;
    tabRegister: string;
    sendTestTitle: string;
    sendTestDesc: string;
    categoryLabel: string;
    areaLabel: string;
    areaPlaceholder: string;
    consentLabel: string;
    sendingBtn: string;
    sendBtn: string;
    activeStatusTitle: string;
    responderLabel: string;
    waitingResponder: string;
    directoryTitle: string;
    directoryPrivacy: string;
    noVerifiedYet: string;
    radiusLabel: string;
    languagesLabel: string;
    myStatusTitle: string;
    noApplicationYet: string;
    registerEligibleBtn: string;
    availabilityTitle: string;
    verifyRequiredNote: string;
    incomingTitle: string;
    incomingScopeNote: string;
    noTestAlerts: string;
    minLocationLabel: string;
    acceptBtn: string;
    declineBtn: string;
    markEnRoute: string;
    markArrived: string;
    markCompleted: string;
    verifiedNeededNote: string;
    regTitle: string;
    regSubtitle: string;
    fullNameLabel: string;
    phoneLabel: string;
    regCategoryLabel: string;
    qualificationLabel: string;
    regNumberLabel: string;
    authorityLabel: string;
    docSummaryLabel: string;
    docRefLabel: string;
    cityAreaLabel: string;
    radiusKmLabel: string;
    initialAvailabilityLabel: string;
    languagesSpokenLabel: string;
    submittingBtn: string;
    submitBtn: string;
    available: string;
    busy: string;
    offline: string;
  };
  contacts: {
    subtitle: string;
    helpline112Title: string;
    helpline112Note: string;
    helpline108Title: string;
    helpline108Note: string;
    helpline1033Title: string;
    helpline1033Note: string;
    helpline1098Title: string;
    helpline1098Note: string;
    addTitle: string;
    nameLabel: string;
    relationLabel: string;
    phoneLabel: string;
    saveBtn: string;
    savedTitle: string;
    noneSaved: string;
    callBtn: string;
  };
  settings: {
    subtitle: string;
    preferredLangTitle: string;
    futureLangNote: string;
    voiceSpeedLabel: string;
    slowerLabel: string;
    defaultLabel: string;
    fasterLabel: string;
    autoSpeakTitle: string;
    autoSpeakSub: string;
    largeTextTitle: string;
    largeTextSub: string;
    diagnosticsTitle: string;
    sttTitle: string;
    sttSupportedText: string;
    sttUnsupportedText: string;
    ttsTitle: string;
    voiceReadyOnline: string;
    voiceReadyDevice: string;
    voiceUnavailableOffline: string;
    installPromptLabel: string;
    privacyTitle: string;
    privacyBullet1: string;
    privacyBullet2: string;
    privacyBullet3: string;
    signedInAs: string;
    signOutBtn: string;
  };
  modal: {
    subtitle: string;
    highwayTitle: string;
    savedOfflineTag: string;
    defaultRelation: string;
  };
  admin: {
    title: string;
    signInPrompt: string;
    signInBtn: string;
    accessRequiredTitle: string;
    authenticatedAs: string;
    seedDemoBtn: string;
    applicationsTitle: string;
    noApplications: string;
    viewPrivateBtn: string;
    verifiedPhoneLabel: string;
    credSummaryLabel: string;
    refLabel: string;
    noPrivateFound: string;
    notesPlaceholder: string;
    approveBtn: string;
    rejectBtn: string;
    suspendBtn: string;
    protocolStatusTitle: string;
    protocolStatusSub: string;
    codeCol: string;
    categoryCol: string;
    statusCol: string;
    actionCol: string;
    reviewedLabel: string;
    requiresReviewLabel: string;
    resetPendingBtn: string;
    markReviewedBtn: string;
    requestsOverviewTitle: string;
    requestsOverviewSub: string;
    noRequestsLogged: string;
    assignedLabel: string;
  };
}

export const DASHBOARD_STRINGS: Record<LanguageCode, DashboardStrings> = {
  en: {
    nav: {
      signedInSuffix: '(Signed In)',
      voiceShort: 'Voice',
      firstAidShort: 'First Aid',
      hospitalsShort: 'Hospitals',
      more: 'More',
      moreOptions: 'More Options',
      closeMenu: 'Close menu',
    },
    home: {
      futureEnhancementsTitle: 'Future Enhancements',
      futureEnhancementsText:
        'Automatic cross-language voice auto-detection (detecting English, ಕನ್ನಡ & हिन्दी automatically without manual language switching) and expansion to additional Indian languages.',
      requestingMic: 'Requesting microphone permission…',
      transcribingVoice: 'Understanding your voice…',
      matchingProtocol: 'Matching first-aid protocol…',
      hearingLabel: 'Hearing:',
      micUnsupportedNotice:
        'Browser voice capture is unavailable here. Please type what happened or tap a quick emergency card below.',
      dialerHint: 'Opens device dialer with explicit confirmation',
      hospitalsSub: 'Real directory search & Google Maps route',
      firstAidSub: 'All 16 offline protocols in 3 languages',
      contactsSub: 'Saved locally for offline access',
      viewAll14: 'View all 16 protocols',
      criticalPriority: 'Critical Priority',
      urgentCare: 'Urgent Care',
      privacyFooter:
        'PranaVoice does not store raw voice recordings by default. Microphone and location permissions are requested only when you tap Speak or Nearby Hospitals.',
    },
    voice: {
      criticalPriority: 'Critical',
      urgentPriority: 'Urgent',
      severityLabel: 'Severity',
      lastReviewed: 'Last reviewed',
      understoodGemini: 'Understood via Gemini AI · Protocol controlled locally',
      matchedOffline: 'Matched via Offline First-Aid Rules',
      heardLabel: 'Heard:',
      alsoDetectedLabel: 'Also detected (tap to switch):',
      voiceSpeed: 'Voice Speed',
      preparingVoice: 'Generating voice…',
      showFullWarnings: 'Show full warnings & sources',
      hideFullReference: 'Hide full reference',
      ageConsiderations: 'Age Considerations',
      referenceSources: 'Reference Sources',
      voiceReplyTitle: 'Voice Reply & Commands',
      voiceCommandsHint:
        'Say “Yes”, “No”, “Child”, “Repeat”, “Speak slower”, “Next step”, “Call ambulance”, or “Stop speaking”.',
      speakAnswerBtn: 'Speak Answer / Command',
      transcribingBtn: 'Understanding voice…',
      triageCheckTitle: 'Essential Triage Check',
      responderSupplementNote:
        'Supplementary only — always dial 112 or 108 first. You can send a consented test or nearby responder alert for this emergency category.',
      openResponderCoord: 'Open Responder Coordination',
      whatToDoTitle: 'What To Do — Complete Step-by-Step Guide',
      playFullGuide: 'Play Complete Guide',
      listenThisStep: 'Listen',
      currentlySpeaking: 'Active Step',
      emergencyGuideIntro: 'Follow all of these steps carefully.',
      doNotDoIntroVoice: 'Important. What you must not do:',
      allStepsShownNote: 'All steps plus Do & Do Not Do rules are shown below.',
    },
    firstAid: {
      subtitle: 'All 16 medically structured protocols are stored locally on your device.',
      availableOfflineCount: 'Available Offline (16 protocols)',
      searchPlaceholder: 'Search heart attack, stroke, bleeding, burn, choking, snakebite, CPR…',
      all14Protocols: 'All 16 Protocols',
      startVoiceGuide: 'Start Step-by-Step Voice Guide',
      availableOfflineTag: 'Available Offline',
      stepByStepTitle: 'Step-by-Step Instructions',
      listenBtn: 'Listen',
      adultsVsChildren: 'Adults vs Children / Infants',
      referenceSources: 'Reference Sources',
      reviewedTag: 'Reviewed',
      reviewPendingTag: 'Review Pending',
      readGuideBtn: 'Read Guide',
      voiceGuideBtn: 'Voice Guide',
    },
    hospitals: {
      subtitlePrefix: 'Searches real directory data',
      subtitleSuffix: 'Never invents beds, doctors, or ER status.',
      stopSharing: 'Stop Location Sharing',
      offlineWarning:
        'You are currently offline. Live hospital discovery requires an internet connection. You can still call 112 or 108 from your phone dialer.',
      whyNeededTitle: 'Why Location Is Needed',
      whyNeededBody:
        'Your coordinates are used only to search for real nearby hospitals and calculate distance. Coordinates are not saved after you clear or close this screen.',
      refreshGps: 'Refresh My GPS Location',
      allowLocationBtn: 'Allow Location & Find Hospitals',
      manualPlaceholder: 'Enter street, area, or pincode (e.g., Jayanagar 4th Block, Bengaluru)',
      searchBtn: 'Search',
      quickLookupLabel: 'Quick Indian city lookup:',
      radiusLabel: 'Search radius:',
      matchingAreasLabel: 'Other matching areas:',
      adjustPinHint: 'Tap anywhere on the map or drag the blue pin to place it directly on your house.',
      yourPinLabel: 'Your house / search pin',
      gpsAccuracyLabel: 'Location accuracy',
      coarseLocationWarning:
        'Your browser reported an approximate IP/network location (±{km} km away). Enter your exact street/area above or tap your house on the map to see hospitals right next to you.',
      showingNear: 'Showing closest hospitals near',
      sourceLabel: 'Source',
      foundLabel: 'Found',
      noneFound:
        'No hospitals were returned within this radius in the directory. Try increasing the radius above, moving your pin, or dial 108 / 112 for ambulance guidance.',
      phoneLabel: 'Phone',
      notListed: 'Not listed in directory',
      erNotVerified: 'Emergency room / bed availability not verified',
      callBtn: 'Call',
      navigateMaps: 'Navigate in Google Maps',
      hospitalTag: 'Hospital',
      clinicTag: 'Clinic / Centre',
      closestBadge: 'Closest',
      meterUnit: 'm',
      kmUnit: 'km',
      liveGpsActive: 'Live GPS active',
      fetchingLiveGps: 'Fetching your real-time GPS location…',
    },
    responders: {
      title: 'Verified Emergency Responder Network',
      subtitle:
        'Supplementary community medical assistance only. Always dial 112 or 108 first — never delay an ambulance waiting for a volunteer responder.',
      noticeTitle: 'Hackathon Prototype Network Notice',
      noticeBody:
        'Real-time SMS/push dispatch is not connected to public emergency dispatch centers. This module demonstrates credential submission, admin approval, verification enforcement, and clearly labelled [TEST] alert acceptance.',
      offlineNotice:
        'Responder network requires internet access. Stored first-aid protocols and 112/108 dialing remain available offline.',
      signInTitle: 'Sign In to Access Responder Coordination',
      signInBody:
        'Authentication protects responder credential records, enforces role-based verification, and prevents unauthorized alert access.',
      signInBtn: 'Sign in with Google',
      tabTestAlert: 'Test Alert & Verified Directory',
      tabPortal: 'Responder Portal & Alerts',
      tabRegister: 'Register as Responder',
      sendTestTitle: 'Send Consented [TEST] Responder Alert',
      sendTestDesc:
        'Only the emergency category and approximate area are shared. No victim name, phone, or voice recording is published.',
      categoryLabel: 'Emergency Category',
      areaLabel: 'Approximate Area / Landmark (Minimal Location)',
      areaPlaceholder: 'e.g. Near Indiranagar Metro Station, Bengaluru (Test)',
      consentLabel:
        'I consent to share this approximate area and emergency category with verified responders for this clearly labelled [TEST] workflow.',
      sendingBtn: 'Sending [TEST] Alert…',
      sendBtn: 'Notify Verified Responders [TEST]',
      activeStatusTitle: 'Active & [TEST] Request Status',
      responderLabel: 'Responder',
      waitingResponder: 'Waiting for an available verified responder…',
      directoryTitle: 'Verified Responders Directory',
      directoryPrivacy:
        'Private phone numbers and uploaded certification details are isolated from public view and visible only to the responder and administrators.',
      noVerifiedYet:
        'No verified responders are currently listed. Register in the “Register as Responder” tab and have an administrator approve the application in the Admin Dashboard.',
      radiusLabel: 'Radius',
      languagesLabel: 'Languages',
      myStatusTitle: 'My Responder Verification Status',
      noApplicationYet: 'You have not submitted a medical responder application yet.',
      registerEligibleBtn: 'Register as Eligible Responder',
      availabilityTitle: 'Availability Control',
      verifyRequiredNote:
        'Only verified responders can accept emergency requests. An administrator can verify your profile in the Admin Dashboard.',
      incomingTitle: 'Incoming [TEST] Emergency Requests',
      incomingScopeNote: 'Perform only procedures within your verified qualification scope.',
      noTestAlerts:
        'No test emergency alerts right now. Create one in the “Test Alert & Verified Directory” tab or seed Demo 6 in Admin Dashboard.',
      minLocationLabel: 'Minimum Location',
      acceptBtn: 'Accept Request',
      declineBtn: 'Decline',
      markEnRoute: 'Mark En Route',
      markArrived: 'Mark Arrived',
      markCompleted: 'Mark Completed',
      verifiedNeededNote: 'Verified responder status required to accept or update requests.',
      regTitle: 'Medical Responder Registration',
      regSubtitle:
        'Eligible roles only: Registered doctors, registered nurses, qualified paramedics, or certified first-aid responders. Phone number and credential proof are stored in isolated private storage.',
      fullNameLabel: 'Full Name *',
      phoneLabel: 'Verified Phone Number * (Private)',
      regCategoryLabel: 'Responder Category *',
      qualificationLabel: 'Professional Qualification *',
      regNumberLabel: 'Registration Number (where applicable)',
      authorityLabel: 'Issuing Institution or Authority *',
      docSummaryLabel: 'Qualification / Certification Document Summary * (Private for Admin Review)',
      docRefLabel: 'Certificate Reference ID / File Name',
      cityAreaLabel: 'City / Service Area *',
      radiusKmLabel: 'Service Radius (km)',
      initialAvailabilityLabel: 'Initial Availability Status',
      languagesSpokenLabel: 'Languages Spoken',
      submittingBtn: 'Submitting Application…',
      submitBtn: 'Submit for Admin Verification',
      available: 'Available',
      busy: 'Busy',
      offline: 'Offline',
    },
    contacts: {
      subtitle:
        'Saved directly on your device so you can call trusted family or local doctors even when offline.',
      helpline112Title: 'National Emergency (ERSS)',
      helpline112Note: 'Police, Fire, Medical',
      helpline108Title: 'Emergency Ambulance',
      helpline108Note: 'State ambulance (where active)',
      helpline1033Title: 'Highway Accident Helpline',
      helpline1033Note: 'National Highways India',
      helpline1098Title: 'Childline India',
      helpline1098Note: 'Children in distress',
      addTitle: 'Add Trusted Personal Contact',
      nameLabel: 'Name *',
      relationLabel: 'Relationship / Role',
      phoneLabel: 'Phone Number *',
      saveBtn: 'Save Contact Offline',
      savedTitle: 'Saved Personal Contacts',
      noneSaved:
        'No personal emergency contacts added yet. Add family members or a local doctor on the left for one-tap offline dialing.',
      callBtn: 'Call',
    },
    settings: {
      subtitle: 'Configure voice speed, accessibility, language, offline installation, and privacy.',
      preferredLangTitle: 'Preferred Language',
      futureLangNote: 'Architecture supports future expansion to:',
      voiceSpeedLabel: 'Voice Speaking Speed',
      slowerLabel: 'Slower (0.65x)',
      defaultLabel: 'Clear Default (0.92x)',
      fasterLabel: 'Faster (1.20x)',
      autoSpeakTitle: 'Auto-Speak Instructions',
      autoSpeakSub: 'Speak each step automatically when opened',
      largeTextTitle: 'Extra Large Instruction Text',
      largeTextSub: 'Easier reading for elderly users under stress',
      diagnosticsTitle: 'Device Speech & Offline Diagnostics',
      sttTitle: 'Speech Recognition (Voice Input)',
      sttSupportedText:
        'Supported for the selected language (automatic cross-language voice auto-detection planned under Future Enhancements).',
      sttUnsupportedText:
        'Not supported in this browser; text input and quick visual tap cards are active.',
      ttsTitle: 'Text-to-Speech Voices',
      voiceReadyOnline: 'AI Voice Ready (online) / Device TTS',
      voiceReadyDevice: 'Device voice available offline',
      voiceUnavailableOffline: 'Unavailable offline (shows written instructions)',
      installPromptLabel: 'Install PranaVoice for offline first-aid access:',
      privacyTitle: 'Privacy & Data Protection',
      privacyBullet1: 'Raw microphone audio recordings are never stored by default.',
      privacyBullet2:
        'Location coordinates are requested only after explicit explanation and never persisted after clearing.',
      privacyBullet3:
        'Responder phone numbers and qualification proofs are isolated in private Firestore subcollections accessible only to the owner and verified administrators.',
      signedInAs: 'Signed in as',
      signOutBtn: 'Sign Out',
    },
    modal: {
      subtitle: 'India Emergency Response Services',
      highwayTitle: 'National Highway Road Accident Helpline',
      savedOfflineTag: '(Saved Offline)',
      defaultRelation: 'Emergency Contact',
    },
    admin: {
      title: 'Administrator Dashboard',
      signInPrompt:
        'Administrator sign-in via verified Google Authentication is required to review medical responder credentials and protocol clinical review status.',
      signInBtn: 'Sign in as Administrator',
      accessRequiredTitle: 'Administrator Access Required',
      authenticatedAs: 'Authenticated as',
      seedDemoBtn: 'Seed [TEST] Responder & Alert (Demo 6)',
      applicationsTitle: 'Responder Applications',
      noApplications: 'No responder applications yet.',
      viewPrivateBtn: 'View Private Phone & Document Proof',
      verifiedPhoneLabel: 'Verified Phone:',
      credSummaryLabel: 'Credential Summary:',
      refLabel: 'Reference:',
      noPrivateFound: 'No private credentials record found.',
      notesPlaceholder: 'Optional admin verification notes…',
      approveBtn: 'Approve',
      rejectBtn: 'Reject',
      suspendBtn: 'Suspend',
      protocolStatusTitle: 'First-Aid Protocol Clinical Review Status',
      protocolStatusSub:
        'All protocols default to “Requires local clinical review” until signed off by a qualified medical reviewer.',
      codeCol: 'Code',
      categoryCol: 'Emergency Category',
      statusCol: 'Status',
      actionCol: 'Action',
      reviewedLabel: 'Medically Reviewed',
      requiresReviewLabel: 'Requires Clinical Review',
      resetPendingBtn: 'Reset to Pending',
      markReviewedBtn: 'Mark Reviewed',
      requestsOverviewTitle: 'Emergency Requests Overview',
      requestsOverviewSub:
        'Displays minimal category, area, and responder assignment without storing raw audio or victim identity details.',
      noRequestsLogged: 'No requests logged yet.',
      assignedLabel: 'Assigned:',
    },
  },
  kn: {
    nav: {
      signedInSuffix: '(ಸೈನ್ ಇನ್ ಆಗಿದೆ)',
      voiceShort: 'ಧ್ವನಿ',
      firstAidShort: 'ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ',
      hospitalsShort: 'ಆಸ್ಪತ್ರೆಗಳು',
      more: 'ಇನ್ನಷ್ಟು',
      moreOptions: 'ಇನ್ನಷ್ಟು ಆಯ್ಕೆಗಳು',
      closeMenu: 'ಮೆನು ಮುಚ್ಚಿ',
    },
    home: {
      futureEnhancementsTitle: 'ಭವಿಷ್ಯದ ಸುಧಾರಣೆಗಳು',
      futureEnhancementsText:
        'ಭಾಷೆಯನ್ನು ಮುಂಚಿತವಾಗಿ ಆಯ್ಕೆ ಮಾಡದೆಯೇ English, ಕನ್ನಡ ಮತ್ತು हिन्दी ಧ್ವನಿಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಗುರುತಿಸುವ ಸೌಲಭ್ಯ ಹಾಗೂ ಇತರ ಭಾರತೀಯ ಭಾಷೆಗಳ ಸೇರ್ಪಡೆ.',
      requestingMic: 'ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ಕೇಳುತ್ತಿದೆ…',
      transcribingVoice: 'ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ಅರ್ಥೈಸುತ್ತಿದೆ…',
      matchingProtocol: 'ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕ್ರಮವನ್ನು ಹುಡುಕುತ್ತಿದೆ…',
      hearingLabel: 'ಕೇಳಿಸಿದ್ದು:',
      micUnsupportedNotice:
        'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ತುರ್ತು ಕಾರ್ಡ್ ಒತ್ತಿರಿ.',
      dialerHint: 'ದೃಢೀಕರಣದೊಂದಿಗೆ ಫೋನ್ ಡಯಲರ್ ತೆರೆಯುತ್ತದೆ',
      hospitalsSub: 'ನಿಜವಾದ ಆಸ್ಪತ್ರೆ ಹುಡುಕಾಟ ಮತ್ತು Google Maps ಮಾರ್ಗ',
      firstAidSub: '3 ಭಾಷೆಗಳಲ್ಲಿ 16 ಆಫ್‌ಲೈನ್ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕ್ರಮಗಳು',
      contactsSub: 'ಆಫ್‌ಲೈನ್ ಬಳಕೆಗಾಗಿ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ',
      viewAll14: 'ಎಲ್ಲಾ 16 ಕ್ರಮಗಳನ್ನು ನೋಡಿ',
      criticalPriority: 'ಅತ್ಯಂತ ತುರ್ತು',
      urgentCare: 'ತುರ್ತು ಆರೈಕೆ',
      privacyFooter:
        'ಪ್ರಾಣವಾಯ್ಸ್ ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್‌ಗಳನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ. ನೀವು ಮಾತನಾಡಿ ಅಥವಾ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳನ್ನು ಒತ್ತಿದಾಗ ಮಾತ್ರ ಮೈಕ್ರೊಫೋನ್ ಮತ್ತು ಸ್ಥಳದ ಅನುಮತಿ ಕೇಳಲಾಗುತ್ತದೆ.',
    },
    voice: {
      criticalPriority: 'ಅತ್ಯಂತ ತುರ್ತು',
      urgentPriority: 'ತುರ್ತು',
      severityLabel: 'ತೀವ್ರತೆ',
      lastReviewed: 'ಕೊನೆಯ ಪರಿಶೀಲನೆ',
      understoodGemini: 'ಜೆಮಿನಿ AI ಮೂಲಕ ಗುರುತಿಸಲಾಗಿದೆ · ಸ್ಥಳೀಯ ಸುರಕ್ಷಿತ ಕ್ರಮ',
      matchedOffline: 'ಆಫ್‌ಲೈನ್ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ನಿಯಮಗಳಿಂದ ಗುರುತಿಸಲಾಗಿದೆ',
      heardLabel: 'ಕೇಳಿಸಿದ್ದು:',
      alsoDetectedLabel: 'ಇತರೆ ಗುರುತಿಸಿದ ಲಕ್ಷಣಗಳು (ಬದಲಿಸಲು ಒತ್ತಿರಿ):',
      voiceSpeed: 'ಧ್ವನಿ ವೇಗ',
      preparingVoice: 'ಧ್ವನಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…',
      showFullWarnings: 'ಪೂರ್ಣ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಆಧಾರಗಳನ್ನು ತೋರಿಸಿ',
      hideFullReference: 'ವಿವರಗಳನ್ನು ಮರೆಮಾಡಿ',
      ageConsiderations: 'ವಯಸ್ಸಿನ ಅನುಸಾರ ಸೂಚನೆಗಳು',
      referenceSources: 'ವೈದ್ಯಕೀಯ ಆಧಾರಗಳು',
      voiceReplyTitle: 'ಧ್ವನಿ ಉತ್ತರ ಮತ್ತು ಆದೇಶಗಳು',
      voiceCommandsHint:
        '“ಹೌದು”, “ಇಲ್ಲ”, “ಮಗು”, “ಮತ್ತೆ ಹೇಳಿ”, “ನಿಧಾನವಾಗಿ”, “ಮುಂದಿನ ಹಂತ”, “ಆಂಬ್ಯುಲೆನ್ಸ್ ಕರೆ” ಅಥವಾ “ನಿಲ್ಲಿಸಿ” ಎಂದು ಹೇಳಿ.',
      speakAnswerBtn: 'ಉತ್ತರ / ಆದೇಶ ಮಾತನಾಡಿ',
      transcribingBtn: 'ಧ್ವನಿ ಅರ್ಥೈಸುತ್ತಿದೆ…',
      triageCheckTitle: 'ಅಗತ್ಯ ತುರ್ತು ತಪಾಸಣೆ',
      responderSupplementNote:
        'ಸಹಾಯಕ ಸೇವೆ ಮಾತ್ರ — ಮೊದಲು ಯಾವಾಗಲೂ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ. ಸಮ್ಮತಿಯೊಂದಿಗೆ ಪರೀಕ್ಷಾ ಸಹಾಯಕರ ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಬಹುದು.',
      openResponderCoord: 'ಸಹಾಯಕರ ಸಮನ್ವಯ ತೆರೆಯಿರಿ',
      whatToDoTitle: 'ಏನು ಮಾಡಬೇಕು — ಪೂರ್ಣ ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿ',
      playFullGuide: 'ಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ ಕೇಳಿ',
      listenThisStep: 'ಕೇಳಿ',
      currentlySpeaking: 'ಪ್ರಸ್ತುತ ಹಂತ',
      emergencyGuideIntro: 'ಈ ಎಲ್ಲಾ ಹಂತಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಅನುಸರಿಸಿ.',
      doNotDoIntroVoice: 'ಮುಖ್ಯ ಎಚ್ಚರಿಕೆ. ನೀವು ಏನು ಮಾಡಬಾರದು:',
      allStepsShownNote: 'ಎಲ್ಲಾ ಹಂತಗಳು ಮತ್ತು ಮಾಡಬೇಕಾದ/ಮಾಡಬಾರದ ನಿಯಮಗಳನ್ನು ಕೆಳಗೆ ತೋರಿಸಲಾಗಿದೆ.',
    },
    firstAid: {
      subtitle: 'ಎಲ್ಲಾ 16 ವೈದ್ಯಕೀಯವಾಗಿ ರಚಿಸಿದ ಕ್ರಮಗಳು ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಳಿಸಲ್ಪಟ್ಟಿವೆ.',
      availableOfflineCount: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯ (16 ಕ್ರಮಗಳು)',
      searchPlaceholder: 'ಹೃದಯಾಘಾತ, ಪಾರ್ಶ್ವವಾಯು, ರಕ್ತಸ್ರಾವ, ಸುಟ್ಟ ಗಾಯ, ಗಂಟಲು, ಹಾವು ಕಡಿತ, CPR ಹುಡುಕಿ…',
      all14Protocols: 'ಎಲ್ಲಾ 16 ಕ್ರಮಗಳು',
      startVoiceGuide: 'ಹಂತ-ಹಂತದ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿ ಆರಂಭಿಸಿ',
      availableOfflineTag: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯ',
      stepByStepTitle: 'ಹಂತ-ಹಂತದ ಸೂಚನೆಗಳು',
      listenBtn: 'ಕೇಳಿ',
      adultsVsChildren: 'ವಯಸ್ಕರು ಮತ್ತು ಮಕ್ಕಳು / ಶಿಶುಗಳು',
      referenceSources: 'ಆಧಾರ ಮೂಲಗಳು',
      reviewedTag: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      reviewPendingTag: 'ಪರಿಶೀಲನೆ ಬಾಕಿ',
      readGuideBtn: 'ಮಾರ್ಗದರ್ಶಿ ಓದಿ',
      voiceGuideBtn: 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿ',
    },
    hospitals: {
      subtitlePrefix: 'ನಿಜವಾದ ಆಸ್ಪತ್ರೆ ಪಟ್ಟಿಯನ್ನು ಹುಡುಕುತ್ತದೆ',
      subtitleSuffix: 'ಹಾಸಿಗೆ ಅಥವಾ ವೈದ್ಯರ ಲಭ್ಯತೆಯನ್ನು ಊಹಿಸುವುದಿಲ್ಲ.',
      stopSharing: 'ಸ್ಥಳ ಹಂಚಿಕೆ ನಿಲ್ಲಿಸಿ',
      offlineWarning:
        'ನೀವು ಈಗ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದೀರಿ. ನೇರ ಆಸ್ಪತ್ರೆ ಹುಡುಕಾಟಕ್ಕೆ ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿದೆ. ನೀವು ಇನ್ನೂ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಬಹುದು.',
      whyNeededTitle: 'ಸ್ಥಳದ ಅನುಮತಿ ಏಕೆ ಬೇಕು',
      whyNeededBody:
        'ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳನ್ನು ಹುಡುಕಲು ಮತ್ತು ದೂರವನ್ನು ಲೆಕ್ಕಹಾಕಲು ಮಾತ್ರ ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಬಳಸಲಾಗುತ್ತದೆ. ಈ ಪರದೆ ಮುಚ್ಚಿದ ನಂತರ ಸ್ಥಳವನ್ನು ಉಳಿಸಲಾಗುವುದಿಲ್ಲ.',
      refreshGps: 'ನನ್ನ GPS ಸ್ಥಳವನ್ನು ನವೀಕರಿಸಿ',
      allowLocationBtn: 'ಸ್ಥಳ ಅನುಮತಿ ನೀಡಿ ಮತ್ತು ಆಸ್ಪತ್ರೆ ಹುಡುಕಿ',
      manualPlaceholder: 'ರಸ್ತೆ, ಬಡಾವಣೆ ಅಥವಾ ಪಿನ್‌ಕೋಡ್ ಟೈಪ್ ಮಾಡಿ (ಉದಾ: ಜಯನಗರ 4ನೇ ಬ್ಲಾಕ್, ಬೆಂಗಳೂರು)',
      searchBtn: 'ಹುಡುಕಿ',
      quickLookupLabel: 'ತ್ವರಿತ ನಗರ ಆಯ್ಕೆ:',
      radiusLabel: 'ಹುಡುಕಾಟ ವ್ಯಾಪ್ತಿ:',
      matchingAreasLabel: 'ಇತರ ಹೊಂದಾಣಿಕೆಯ ಪ್ರದೇಶಗಳು:',
      adjustPinHint: 'ನಿಮ್ಮ ಮನೆಯ ನಿಖರ ಸ್ಥಳಕ್ಕೆ ನಕ್ಷೆಯ ಮೇಲೆ ಎಲ್ಲಿಯಾದರೂ ಒತ್ತಿರಿ ಅಥವಾ ನೀಲಿ ಪಿನ್ ಅನ್ನು ಎಳೆಯಿರಿ.',
      yourPinLabel: 'ನಿಮ್ಮ ಮನೆ / ಹುಡುಕಾಟ ಸ್ಥಳ',
      gpsAccuracyLabel: 'ಸ್ಥಳದ ನಿಖರತೆ',
      coarseLocationWarning:
        'ನಿಮ್ಮ ಬ್ರೌಸರ್ ಅಂದಾಜು ಸ್ಥಳವನ್ನು ಮಾತ್ರ ನೀಡಿದೆ (±{km} ಕಿ.ಮೀ ವ್ಯತ್ಯಾಸ). ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳಿಗಾಗಿ ಮೇಲೆ ನಿಮ್ಮ ರಸ್ತೆ/ಬಡಾವಣೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ನಕ್ಷೆಯ ಮೇಲೆ ನಿಮ್ಮ ಮನೆಯನ್ನು ಒತ್ತಿರಿ.',
      showingNear: 'ಅತ್ಯಂತ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳು:',
      sourceLabel: 'ಮೂಲ',
      foundLabel: 'ಸಿಕ್ಕಿದ್ದು',
      noneFound:
        'ಈ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಪಟ್ಟಿಯಲ್ಲಿ ಆಸ್ಪತ್ರೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಮೇಲೆ ವ್ಯಾಪ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸಿ, ಪಿನ್ ಬದಲಾಯಿಸಿ ಅಥವಾ 108 / 112 ಗೆ ಕರೆ ಮಾಡಿ.',
      phoneLabel: 'ಫೋನ್',
      notListed: 'ಪಟ್ಟಿಯಲ್ಲಿ ಫೋನ್ ಸಂಖ್ಯೆ ಇಲ್ಲ',
      erNotVerified: 'ತುರ್ತು ಕೋಣೆ / ಹಾಸಿಗೆ ಲಭ್ಯತೆ ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ',
      callBtn: 'ಕರೆ ಮಾಡಿ',
      navigateMaps: 'Google Maps ನಲ್ಲಿ ಮಾರ್ಗ ನೋಡಿ',
      hospitalTag: 'ಆಸ್ಪತ್ರೆ',
      clinicTag: 'ಕ್ಲಿನಿಕ್ / ಕೇಂದ್ರ',
      closestBadge: 'ಅತ್ಯಂತ ಹತ್ತಿರ',
      meterUnit: 'ಮೀ',
      kmUnit: 'ಕಿ.ಮೀ',
      liveGpsActive: 'ನೇರ GPS ಸಕ್ರಿಯವಾಗಿದೆ',
      fetchingLiveGps: 'ನಿಮ್ಮ ನೈಜ-ಸಮಯದ GPS ಸ್ಥಳವನ್ನು ಪಡೆಯುತ್ತಿದೆ…',
    },
    responders: {
      title: 'ಪರಿಶೀಲಿಸಿದ ತುರ್ತು ಸಹಾಯಕರ ಜಾಲ',
      subtitle:
        'ಹೆಚ್ಚುವರಿ ಸಮುದಾಯ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಮಾತ್ರ. ಮೊದಲು ಯಾವಾಗಲೂ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ — ಸ್ವಯಂಸೇವಕರಿಗಾಗಿ ಆಂಬ್ಯುಲೆನ್ಸ್ ತಡಮಾಡಬೇಡಿ.',
      noticeTitle: 'ಹ್ಯಾಕಥಾನ್ ಪ್ರೋಟೋಟೈಪ್ ಜಾಲ ಸೂಚನೆ',
      noticeBody:
        'ನೈಜ-ಸಮಯದ SMS/ಪುಶ್ ವ್ಯವಸ್ಥೆ ಸರ್ಕಾರಿ ಕೇಂದ್ರಗಳಿಗೆ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ. ಇದು ಅರ್ಹತಾ ದಾಖಲೆ ಸಲ್ಲಿಕೆ, ನಿರ್ವಾಹಕರ ಅನುಮೋದನೆ ಮತ್ತು [TEST] ಎಚ್ಚರಿಕೆ ಸ್ವೀಕಾರವನ್ನು ತೋರಿಸುತ್ತದೆ.',
      offlineNotice:
        'ಸಹಾಯಕರ ಜಾಲಕ್ಕೆ ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿದೆ. ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಮಾರ್ಗದರ್ಶಿಗಳು ಮತ್ತು 112/108 ಕರೆ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯವಿವೆ.',
      signInTitle: 'ಸಹಾಯಕರ ಸಮನ್ವಯಕ್ಕಾಗಿ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      signInBody:
        'ದೃಢೀಕರಣವು ಸಹಾಯಕರ ಪ್ರಮಾಣಪತ್ರ ದಾಖಲೆಗಳನ್ನು ರಕ್ಷಿಸುತ್ತದೆ ಮತ್ತು ಅನಧಿಕೃತ ಪ್ರವೇಶವನ್ನು ತಡೆಯುತ್ತದೆ.',
      signInBtn: 'Google ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      tabTestAlert: 'ಪರೀಕ್ಷಾ ಎಚ್ಚರಿಕೆ ಮತ್ತು ಪಟ್ಟಿ',
      tabPortal: 'ಸಹಾಯಕರ ಪೋರ್ಟಲ್ ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳು',
      tabRegister: 'ಸಹಾಯಕರಾಗಿ ನೋಂದಾಯಿಸಿ',
      sendTestTitle: 'ಸಮ್ಮತಿಸಿದ [TEST] ಸಹಾಯಕರ ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಿ',
      sendTestDesc:
        'ತುರ್ತು ವರ್ಗ ಮತ್ತು ಅಂದಾಜು ಪ್ರದೇಶವನ್ನು ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ. ರೋಗಿಯ ಹೆಸರು, ಫೋನ್ ಅಥವಾ ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಕಟವಾಗುವುದಿಲ್ಲ.',
      categoryLabel: 'ತುರ್ತು ಪರಿಸ್ಥಿತಿಯ ವರ್ಗ',
      areaLabel: 'ಅಂದಾಜು ಪ್ರದೇಶ / ಗುರುತು (ಕನಿಷ್ಠ ಸ್ಥಳ)',
      areaPlaceholder: 'ಉದಾ: ಇಂದಿರಾನಗರ ಮೆಟ್ರೋ ನಿಲ್ದಾಣದ ಹತ್ತಿರ, ಬೆಂಗಳೂರು (Test)',
      consentLabel:
        'ಈ ಸ್ಪಷ್ಟವಾಗಿ ಗುರುತಿಸಿದ [TEST] ಪ್ರಕ್ರಿಯೆಗಾಗಿ ನನ್ನ ಅಂದಾಜು ಪ್ರದೇಶ ಮತ್ತು ತುರ್ತು ವರ್ಗವನ್ನು ಪರಿಶೀಲಿಸಿದ ಸಹಾಯಕರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲು ನಾನು ಸಮ್ಮತಿಸುತ್ತೇನೆ.',
      sendingBtn: '[TEST] ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸುತ್ತಿದೆ…',
      sendBtn: 'ಪರಿಶೀಲಿಸಿದ ಸಹಾಯಕರಿಗೆ ತಿಳಿಸಿ [TEST]',
      activeStatusTitle: 'ಸಕ್ರಿಯ ಮತ್ತು [TEST] ವಿನಂತಿ ಸ್ಥಿತಿ',
      responderLabel: 'ಸಹಾಯಕರು',
      waitingResponder: 'ಲಭ್ಯವಿರುವ ಪರಿಶೀಲಿಸಿದ ಸಹಾಯಕರಿಗಾಗಿ ಕಾಯುತ್ತಿದೆ…',
      directoryTitle: 'ಪರಿಶೀಲಿಸಿದ ಸಹಾಯಕರ ಪಟ್ಟಿ',
      directoryPrivacy:
        'ಖಾಸಗಿ ಫೋನ್ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ ವಿವರಗಳನ್ನು ಸಾರ್ವಜನಿಕ ವೀಕ್ಷಣೆಯಿಂದ ಪ್ರತ್ಯೇಕಿಸಲಾಗಿದೆ.',
      noVerifiedYet:
        'ಪ್ರಸ್ತುತ ಯಾವುದೇ ಪರಿಶೀಲಿಸಿದ ಸಹಾಯಕರು ಪಟ್ಟಿಯಲ್ಲಿಲ್ಲ. ನೋಂದಾಯಿಸಿ ಮತ್ತು ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಅನುಮೋದನೆ ಪಡೆಯಿರಿ.',
      radiusLabel: 'ವ್ಯಾಪ್ತಿ',
      languagesLabel: 'ಭಾಷೆಗಳು',
      myStatusTitle: 'ನನ್ನ ಸಹಾಯಕ ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ',
      noApplicationYet: 'ನೀವು ಇನ್ನೂ ವೈದ್ಯಕೀಯ ಸಹಾಯಕರ ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಿಲ್ಲ.',
      registerEligibleBtn: 'ಅರ್ಹ ಸಹಾಯಕರಾಗಿ ನೋಂದಾಯಿಸಿ',
      availabilityTitle: 'ಲಭ್ಯತೆ ನಿಯಂತ್ರಣ',
      verifyRequiredNote:
        'ಪರಿಶೀಲಿಸಿದ ಸಹಾಯಕರು ಮಾತ್ರ ತುರ್ತು ವಿನಂತಿಗಳನ್ನು ಸ್ವೀಕರಿಸಬಹುದು.',
      incomingTitle: 'ಒಳಬರುವ [TEST] ತುರ್ತು ವಿನಂತಿಗಳು',
      incomingScopeNote: 'ನಿಮ್ಮ ಪರಿಶೀಲಿಸಿದ ಅರ್ಹತೆಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಕ್ರಮಗಳನ್ನು ಮಾತ್ರ ನಿರ್ವಹಿಸಿ.',
      noTestAlerts: 'ಪ್ರಸ್ತುತ ಯಾವುದೇ ಪರೀಕ್ಷಾ ತುರ್ತು ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ.',
      minLocationLabel: 'ಕನಿಷ್ಠ ಸ್ಥಳ',
      acceptBtn: 'ವಿನಂತಿ ಸ್ವೀಕರಿಸಿ',
      declineBtn: 'ನಿರಾಕರಿಸಿ',
      markEnRoute: 'ಮಾರ್ಗದಲ್ಲಿದ್ದೇನೆ',
      markArrived: 'ತಲುಪಿದ್ದೇನೆ',
      markCompleted: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
      verifiedNeededNote: 'ವಿನಂತಿಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ಪರಿಶೀಲಿಸಿದ ಸಹಾಯಕರ ಸ್ಥಿತಿ ಅಗತ್ಯವಿದೆ.',
      regTitle: 'ವೈದ್ಯಕೀಯ ಸಹಾಯಕರ ನೋಂದಣಿ',
      regSubtitle:
        'ಅರ್ಹರು ಮಾತ್ರ: ನೋಂದಾಯಿತ ವೈದ್ಯರು, ನರ್ಸ್‌ಗಳು, ಪ್ಯಾರಾಮೆಡಿಕ್‌ಗಳು ಅಥವಾ ಪ್ರಮಾಣೀಕೃತ ಪ್ರಥಮ ಚಿಕಿತ್ಸಕರು.',
      fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು *',
      phoneLabel: 'ಪರಿಶೀಲಿಸಿದ ಫೋನ್ ಸಂಖ್ಯೆ * (ಖಾಸಗಿ)',
      regCategoryLabel: 'ಸಹಾಯಕರ ವರ್ಗ *',
      qualificationLabel: 'ವೃತ್ತಿಪರ ವಿದ್ಯಾರ್ಹತೆ *',
      regNumberLabel: 'ನೋಂದಣಿ ಸಂಖ್ಯೆ (ಅನ್ವಯಿಸುವಲ್ಲಿ)',
      authorityLabel: 'ಪ್ರಮಾಣಪತ್ರ ನೀಡಿದ ಸಂಸ್ಥೆ *',
      docSummaryLabel: 'ಪ್ರಮಾಣಪತ್ರ ವಿವರಗಳ ಸಾರಾಂಶ * (ನಿರ್ವಾಹಕರ ಪರಿಶೀಲನೆಗೆ ಖಾಸಗಿ)',
      docRefLabel: 'ಪ್ರಮಾಣಪತ್ರ ಉಲ್ಲೇಖ ID / ಫೈಲ್ ಹೆಸರು',
      cityAreaLabel: 'ನಗರ / ಸೇವಾ ಪ್ರದೇಶ *',
      radiusKmLabel: 'ಸೇವಾ ವ್ಯಾಪ್ತಿ (ಕಿ.ಮೀ)',
      initialAvailabilityLabel: 'ಆರಂಭಿಕ ಲಭ್ಯತೆ ಸ್ಥಿತಿ',
      languagesSpokenLabel: 'ಮಾತನಾಡುವ ಭಾಷೆಗಳು',
      submittingBtn: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುತ್ತಿದೆ…',
      submitBtn: 'ನಿರ್ವಾಹಕರ ಪರಿಶೀಲನೆಗೆ ಸಲ್ಲಿಸಿ',
      available: 'ಲಭ್ಯವಿದೆ',
      busy: 'ಕಾರ್ಯನಿರತ',
      offline: 'ಆಫ್‌ಲೈನ್',
    },
    contacts: {
      subtitle:
        'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿಯೂ ನಂಬಿಕಸ್ತ ಕುಟುಂಬಸ್ಥರು ಅಥವಾ ಸ್ಥಳೀಯ ವೈದ್ಯರಿಗೆ ಕರೆ ಮಾಡಲು ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.',
      helpline112Title: 'ರಾಷ್ಟ್ರೀಯ ತುರ್ತು ಸೇವೆ (ERSS)',
      helpline112Note: 'ಪೊಲೀಸ್, ಅಗ್ನಿಶಾಮಕ, ವೈದ್ಯಕೀಯ',
      helpline108Title: 'ತುರ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್',
      helpline108Note: 'ರಾಜ್ಯ ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ',
      helpline1033Title: 'ಹೆದ್ದಾರಿ ಅಪಘಾತ ಸಹಾಯವಾಣಿ',
      helpline1033Note: 'ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿಗಳು ಭಾರತ',
      helpline1098Title: 'ಚೈಲ್ಡ್‌ಲೈನ್ ಭಾರತ',
      helpline1098Note: 'ಸಂಕಷ್ಟದಲ್ಲಿರುವ ಮಕ್ಕಳಿಗೆ',
      addTitle: 'ನಂಬಿಕಸ್ತ ವೈಯಕ್ತಿಕ ಸಂಪರ್ಕವನ್ನು ಸೇರಿಸಿ',
      nameLabel: 'ಹೆಸರು *',
      relationLabel: 'ಸಂಬಂಧ / ಪಾತ್ರ',
      phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ *',
      saveBtn: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಸಂಪರ್ಕ ಉಳಿಸಿ',
      savedTitle: 'ಉಳಿಸಿದ ವೈಯಕ್ತಿಕ ಸಂಪರ್ಕಗಳು',
      noneSaved:
        'ಇನ್ನೂ ಯಾವುದೇ ವೈಯಕ್ತಿಕ ತುರ್ತು ಸಂಪರ್ಕಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ. ಕುಟುಂಬದವರನ್ನು ಅಥವಾ ಸ್ಥಳೀಯ ವೈದ್ಯರನ್ನು ಸೇರಿಸಿ.',
      callBtn: 'ಕರೆ ಮಾಡಿ',
    },
    settings: {
      subtitle: 'ಧ್ವನಿ ವೇಗ, ಸುಲಭ ಓದುವಿಕೆ, ಭಾಷೆ, ಆಫ್‌ಲೈನ್ ಸ್ಥಾಪನೆ ಮತ್ತು ಗೌಪ್ಯತೆಯನ್ನು ಹೊಂದಿಸಿ.',
      preferredLangTitle: 'ಆದ್ಯತೆಯ ಭಾಷೆ',
      futureLangNote: 'ಭವಿಷ್ಯದಲ್ಲಿ ವಿಸ್ತರಿಸಬಹುದಾದ ಭಾಷೆಗಳು:',
      voiceSpeedLabel: 'ಧ್ವನಿ ಮಾತನಾಡುವ ವೇಗ',
      slowerLabel: 'ನಿಧಾನ (0.65x)',
      defaultLabel: 'ಸಾಮಾನ್ಯ ಸ್ಪಷ್ಟ ವೇಗ (0.92x)',
      fasterLabel: 'ವೇಗ (1.20x)',
      autoSpeakTitle: 'ಸೂಚನೆಗಳನ್ನು ಸ್ವಯಂ ಓದು',
      autoSpeakSub: 'ಪ್ರತಿ ಹಂತ ತೆರೆದಾಗ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಧ್ವನಿಯಲ್ಲಿ ಹೇಳಿ',
      largeTextTitle: 'ದೊಡ್ಡ ಅಕ್ಷರದ ಸೂಚನೆಗಳು',
      largeTextSub: 'ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಓದಲು ಸುಲಭವಾಗುವಂತೆ ದೊಡ್ಡ ಪಠ್ಯ',
      diagnosticsTitle: 'ಸಾಧನದ ಧ್ವನಿ ಮತ್ತು ಆಫ್‌ಲೈನ್ ಸ್ಥಿತಿ',
      sttTitle: 'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ (Speech Input)',
      sttSupportedText:
        'ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯಲ್ಲಿ ಲಭ್ಯವಿದೆ (ಸ್ವಯಂ-ಭಾಷಾ ಗುರುತಿಸುವಿಕೆ ಭವಿಷ್ಯದ ಸುಧಾರಣೆಗಳಲ್ಲಿ ಸೇರಲಿದೆ).',
      sttUnsupportedText: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ; ಟೈಪಿಂಗ್ ಮತ್ತು ಕಾರ್ಡ್‌ಗಳು ಸಕ್ರಿಯವಾಗಿವೆ.',
      ttsTitle: 'ಧ್ವನಿ ಔಟ್‌ಪುಟ್ (Text-to-Speech)',
      voiceReadyOnline: 'AI ಧ್ವನಿ ಸಿದ್ಧವಾಗಿದೆ (ಆನ್‌ಲೈನ್) / ಸಾಧನ TTS',
      voiceReadyDevice: 'ಸಾಧನದ ಧ್ವನಿ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯವಿದೆ',
      voiceUnavailableOffline: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ (ಲಿಖಿತ ಸೂಚನೆ ತೋರಿಸಲಾಗುತ್ತದೆ)',
      installPromptLabel: 'ಆಫ್‌ಲೈನ್ ಬಳಕೆಗಾಗಿ ಪ್ರಾಣವಾಯ್ಸ್ ಅಪ್ಲಿಕೇಶನ್ ಸ್ಥಾಪಿಸಿ:',
      privacyTitle: 'ಗೌಪ್ಯತೆ ಮತ್ತು ದತ್ತಾಂಶ ಸುರಕ್ಷತೆ',
      privacyBullet1: 'ಮೈಕ್ರೊಫೋನ್ ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್‌ಗಳನ್ನು ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.',
      privacyBullet2: 'ಸ್ಪಷ್ಟ ವಿವರಣೆಯ ನಂತರ ಮಾತ್ರ ಸ್ಥಳದ ಮಾಹಿತಿಯನ್ನು ಕೇಳಲಾಗುತ್ತದೆ.',
      privacyBullet3:
        'ಸಹಾಯಕರ ಫೋನ್ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಖಾಸಗಿ Firestore ಸಂಗ್ರಹದಲ್ಲಿ ರಕ್ಷಿಸಲಾಗಿದೆ.',
      signedInAs: 'ಸೈನ್ ಇನ್ ಆಗಿರುವ ಖಾತೆ:',
      signOutBtn: 'ಸೈನ್ ಔಟ್',
    },
    modal: {
      subtitle: 'ಭಾರತ ತುರ್ತು ಪ್ರತಿಕ್ರಿಯೆ ಸೇವೆಗಳು',
      highwayTitle: 'ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿ ರಸ್ತೆ ಅಪಘಾತ ಸಹಾಯವಾಣಿ',
      savedOfflineTag: '(ಆಫ್‌ಲೈನ್ ಉಳಿಸಲಾಗಿದೆ)',
      defaultRelation: 'ತುರ್ತು ಸಂಪರ್ಕ',
    },
    admin: {
      title: 'ನಿರ್ವಾಹಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      signInPrompt:
        'ವೈದ್ಯಕೀಯ ಸಹಾಯಕರ ದಾಖಲೆಗಳನ್ನು ಮತ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಪರಿಶೀಲನಾ ಸ್ಥಿತಿಯನ್ನು ನಿರ್ವಹಿಸಲು ನಿರ್ವಾಹಕರ Google ಸೈನ್ ಇನ್ ಅಗತ್ಯವಿದೆ.',
      signInBtn: 'ನಿರ್ವಾಹಕರಾಗಿ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      accessRequiredTitle: 'ನಿರ್ವಾಹಕರ ಅನುಮತಿ ಅಗತ್ಯವಿದೆ',
      authenticatedAs: 'ಸೈನ್ ಇನ್:',
      seedDemoBtn: '[TEST] ಸಹಾಯಕ ಮತ್ತು ಎಚ್ಚರಿಕೆ ರಚಿಸಿ (Demo 6)',
      applicationsTitle: 'ಸಹಾಯಕರ ಅರ್ಜಿಗಳು',
      noApplications: 'ಇನ್ನೂ ಯಾವುದೇ ಸಹಾಯಕರ ಅರ್ಜಿಗಳಿಲ್ಲ.',
      viewPrivateBtn: 'ಖಾಸಗಿ ಫೋನ್ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ ನೋಡಿ',
      verifiedPhoneLabel: 'ದೃಢೀಕರಿಸಿದ ಫೋನ್:',
      credSummaryLabel: 'ದಾಖಲೆ ಸಾರಾಂಶ:',
      refLabel: 'ಉಲ್ಲೇಖ:',
      noPrivateFound: 'ಖಾಸಗಿ ದಾಖಲೆ ಕಂಡುಬಂದಿಲ್ಲ.',
      notesPlaceholder: 'ಐಚ್ಛಿಕ ಪರಿಶೀಲನಾ ಟಿಪ್ಪಣಿ…',
      approveBtn: 'ಅನುಮೋದಿಸಿ',
      rejectBtn: 'ತಿರಸ್ಕರಿಸಿ',
      suspendBtn: 'ಅಮಾನತುಗೊಳಿಸಿ',
      protocolStatusTitle: 'ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕ್ರಮಗಳ ವೈದ್ಯಕೀಯ ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ',
      protocolStatusSub:
        'ಅರ್ಹ ವೈದ್ಯಕೀಯ ತಜ್ಞರು ಅನುಮೋದಿಸುವವರೆಗೆ ಎಲ್ಲಾ ಕ್ರಮಗಳು “ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ” ಸ್ಥಿತಿಯಲ್ಲಿರುತ್ತವೆ.',
      codeCol: 'ಕೋಡ್',
      categoryCol: 'ತುರ್ತು ವರ್ಗ',
      statusCol: 'ಸ್ಥಿತಿ',
      actionCol: 'ಕ್ರಿಯೆ',
      reviewedLabel: 'ವೈದ್ಯಕೀಯವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      requiresReviewLabel: 'ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ',
      resetPendingBtn: 'ಬಾಕಿಗೆ ಮರುಹೊಂದಿಸಿ',
      markReviewedBtn: 'ಪರಿಶೀಲಿತ ಎಂದು ಗುರುತಿಸಿ',
      requestsOverviewTitle: 'ತುರ್ತು ವಿನಂತಿಗಳ ಅವಲೋಕನ',
      requestsOverviewSub: 'ಕನಿಷ್ಠ ವರ್ಗ, ಪ್ರದೇಶ ಮತ್ತು ಸಹಾಯಕರ ನಿಯೋಜನೆಯನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ.',
      noRequestsLogged: 'ಇನ್ನೂ ಯಾವುದೇ ವಿನಂತಿಗಳಿಲ್ಲ.',
      assignedLabel: 'ನಿಯೋಜಿತ:',
    },
  },
  hi: {
    nav: {
      signedInSuffix: '(साइन इन)',
      voiceShort: 'आवाज़',
      firstAidShort: 'प्राथमिक चिकित्सा',
      hospitalsShort: 'अस्पताल',
      more: 'अधिक',
      moreOptions: 'अधिक विकल्प',
      closeMenu: 'मेनू बंद करें',
    },
    home: {
      futureEnhancementsTitle: 'भविष्य के सुधार',
      futureEnhancementsText:
        'भाषा चुने बिना English, ಕನ್ನಡ और हिन्दी आवाज़ को अपने आप पहचानने की सुविधा और अन्य भारतीय भाषाओं का विस्तार।',
      requestingMic: 'माइक्रोफ़ोन अनुमति मांगी जा रही है…',
      transcribingVoice: 'आपकी आवाज़ समझी जा रही है…',
      matchingProtocol: 'सही प्राथमिक चिकित्सा प्रोटोकॉल ढूंढा जा रहा है…',
      hearingLabel: 'सुना गया:',
      micUnsupportedNotice:
        'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया नीचे लिखें या आपातकालीन कार्ड चुनें।',
      dialerHint: 'स्पष्ट पुष्टि के साथ फ़ोन डायलर खुलेगा',
      hospitalsSub: 'असली अस्पताल खोज और Google Maps रास्ता',
      firstAidSub: '3 भाषाओं में 16 ऑफ़लाइन प्रोटोकॉल',
      contactsSub: 'ऑफ़लाइन उपयोग के लिए डिवाइस पर सहेजे गए',
      viewAll14: 'सभी 16 प्रोटोकॉल देखें',
      criticalPriority: 'अति गंभीर',
      urgentCare: 'तत्काल देखभाल',
      privacyFooter:
        'प्राणवॉयस डिफ़ॉल्ट रूप से कोई वॉइस रिकॉर्डिंग सहेजता नहीं है। माइक और लोकेशन की अनुमति केवल आपके टैप करने पर मांगी जाती है।',
    },
    voice: {
      criticalPriority: 'अति गंभीर',
      urgentPriority: 'तत्काल',
      severityLabel: 'गंभीरता',
      lastReviewed: 'अंतिम समीक्षा',
      understoodGemini: 'जेमिनी AI द्वारा समझा गया · स्थानीय सुरक्षित प्रोटोकॉल',
      matchedOffline: 'ऑफ़लाइन प्राथमिक चिकित्सा नियमों से मिलान किया गया',
      heardLabel: 'सुना गया:',
      alsoDetectedLabel: 'अन्य पहचाने गए संकेत (बदलने के लिए टैप करें):',
      voiceSpeed: 'आवाज़ की गति',
      preparingVoice: 'आवाज़ तैयार हो रही है…',
      showFullWarnings: 'पूरी चेतावनियाँ और स्रोत दिखाएं',
      hideFullReference: 'विवरण छुपाएं',
      ageConsiderations: 'उम्र के अनुसार निर्देश',
      referenceSources: 'चिकित्सीय संदर्भ स्रोत',
      voiceReplyTitle: 'आवाज़ से जवाब और कमांड',
      voiceCommandsHint:
        'बोलें: “हाँ”, “नहीं”, “बच्चा”, “दोहराएं”, “धीरे बोलें”, “अगला कदम”, “एम्बुलेंस कॉल” या “बंद करो”।',
      speakAnswerBtn: 'जवाब / कमांड बोलें',
      transcribingBtn: 'आवाज़ समझी जा रही है…',
      triageCheckTitle: 'आवश्यक स्थिति जाँच',
      responderSupplementNote:
        'केवल अतिरिक्त सहायता — हमेशा पहले 112 या 108 पर कॉल करें। आप इस आपात स्थिति के लिए सहमति से परीक्षण अलर्ट भेज सकते हैं।',
      openResponderCoord: 'मददगार समन्वय खोलें',
      whatToDoTitle: 'क्या करें — पूरा चरण-दर-चरण मार्गदर्शन',
      playFullGuide: 'पूरा गाइड सुनें',
      listenThisStep: 'सुनें',
      currentlySpeaking: 'सक्रिय चरण',
      emergencyGuideIntro: 'इन सभी चरणों का ध्यानपूर्वक पालन करें।',
      doNotDoIntroVoice: 'महत्वपूर्ण। आपको क्या बिल्कुल नहीं करना है:',
      allStepsShownNote: 'सभी चरण और क्या करें / क्या न करें नियम नीचे दिखाए गए हैं।',
    },
    firstAid: {
      subtitle: 'सभी 16 चिकित्सीय रूप से संरचित प्रोटोकॉल आपके डिवाइस पर ऑफ़लाइन सहेजे गए हैं।',
      availableOfflineCount: 'ऑफ़लाइन उपलब्ध (16 प्रोटोकॉल)',
      searchPlaceholder: 'हार्ट अटैक, स्ट्रोक, खून, जलना, गला घुटना, सांप का काटना, CPR खोजें…',
      all14Protocols: 'सभी 16 प्रोटोकॉल',
      startVoiceGuide: 'चरण-दर-चरण वॉइस गाइड शुरू करें',
      availableOfflineTag: 'ऑफ़लाइन उपलब्ध',
      stepByStepTitle: 'चरण-दर-चरण निर्देश',
      listenBtn: 'सुनें',
      adultsVsChildren: 'वयस्क बनाम बच्चे / शिशु',
      referenceSources: 'संदर्भ स्रोत',
      reviewedTag: 'समीक्षित',
      reviewPendingTag: 'समीक्षा बाकी',
      readGuideBtn: 'गाइड पढ़ें',
      voiceGuideBtn: 'वॉइस गाइड',
    },
    hospitals: {
      subtitlePrefix: 'असली अस्पताल निर्देशिका से खोजता है',
      subtitleSuffix: 'बेड, डॉक्टर या इमरजेंसी स्थिति का अनुमान नहीं लगाता।',
      stopSharing: 'लोकेशन साझा करना बंद करें',
      offlineWarning:
        'आप अभी ऑफ़लाइन हैं। लाइव अस्पताल खोज के लिए इंटरनेट आवश्यक है। आप फ़ोन डायलर से 112 या 108 पर कॉल कर सकते हैं।',
      whyNeededTitle: 'लोकेशन की आवश्यकता क्यों है',
      whyNeededBody:
        'आपके निर्देशांक केवल नज़दीकी अस्पताल खोजने और दूरी की गणना करने के लिए उपयोग किए जाते हैं। यह स्क्रीन बंद करने पर लोकेशन सहेजी नहीं जाती।',
      refreshGps: 'मेरा GPS स्थान रीफ़्रेश करें',
      allowLocationBtn: 'लोकेशन अनुमति दें और अस्पताल खोजें',
      manualPlaceholder: 'गली, मोहल्ला या पिनकोड लिखें (जैसे: जयनगर 4 ब्लॉक, बेंगलुरु)',
      searchBtn: 'खोजें',
      quickLookupLabel: 'त्वरित शहर चुनें:',
      radiusLabel: 'खोज दायरा:',
      matchingAreasLabel: 'अन्य मिलते-जुलते क्षेत्र:',
      adjustPinHint: 'अपने घर की सटीक जगह पर पिन लगाने के लिए मानचित्र पर कहीं भी टैप करें या नीले पिन को खींचें।',
      yourPinLabel: 'आपका घर / खोज स्थान',
      gpsAccuracyLabel: 'लोकेशन सटीकता',
      coarseLocationWarning:
        'आपके ब्राउज़र ने अनुमानित स्थान दिया है (±{km} किमी अंतर)। पास के अस्पताल देखने के लिए ऊपर अपना पता/मोहल्ला लिखें या मानचित्र पर अपने घर पर टैप करें।',
      showingNear: 'के सबसे नज़दीकी अस्पताल:',
      sourceLabel: 'स्रोत',
      foundLabel: 'मिले',
      noneFound:
        'इस दायरे में निर्देशिका में कोई अस्पताल नहीं मिला। कृपया ऊपर दायरा बढ़ाएं, पिन बदलें या 108 / 112 पर कॉल करें।',
      phoneLabel: 'फ़ोन',
      notListed: 'निर्देशिका में दर्ज नहीं',
      erNotVerified: 'आपातकालीन कक्ष / बेड उपलब्धता सत्यापित नहीं',
      callBtn: 'कॉल करें',
      navigateMaps: 'Google Maps में रास्ता देखें',
      hospitalTag: 'अस्पताल',
      clinicTag: 'क्लिनिक / केंद्र',
      closestBadge: 'सबसे नज़दीक',
      meterUnit: 'मी',
      kmUnit: 'किमी',
      liveGpsActive: 'लाइव GPS सक्रिय',
      fetchingLiveGps: 'आपका रीयल-टाइम GPS स्थान प्राप्त किया जा रहा है…',
    },
    responders: {
      title: 'सत्यापित आपातकालीन मददगार नेटवर्क',
      subtitle:
        'केवल अतिरिक्त सामुदायिक चिकित्सा सहायता। हमेशा पहले 112 या 108 पर कॉल करें — स्वयंसेवक का इंतज़ार करने में एम्बुलेंस में देरी न करें।',
      noticeTitle: 'हैकथॉन प्रोटोटाइप नेटवर्क सूचना',
      noticeBody:
        'रियल-टाइम SMS/पुश अलर्ट सरकारी केंद्रों से जुड़े नहीं हैं। यह मॉड्यूल प्रमाणपत्र सबमिशन, एडमिन अनुमोदन और [TEST] अलर्ट स्वीकृति प्रदर्शित करता है।',
      offlineNotice:
        'मददगार नेटवर्क के लिए इंटरनेट आवश्यक है। प्राथमिक चिकित्सा प्रोटोकॉल और 112/108 डायलिंग ऑफ़लाइन उपलब्ध हैं।',
      signInTitle: 'मददगार समन्वय के लिए साइन इन करें',
      signInBody:
        'प्रमाणीकरण मददगारों के प्रमाणपत्र रिकॉर्ड की सुरक्षा करता है और अनधिकृत पहुँच रोकता है।',
      signInBtn: 'Google से साइन इन करें',
      tabTestAlert: 'परीक्षण अलर्ट और सत्यापित सूची',
      tabPortal: 'मददगार पोर्टल और अलर्ट',
      tabRegister: 'मददगार के रूप में पंजीकरण करें',
      sendTestTitle: 'सहमति से [TEST] मददगार अलर्ट भेजें',
      sendTestDesc:
        'केवल आपात श्रेणी और अनुमानित क्षेत्र साझा किया जाता है। पीड़ित का नाम, फ़ोन या वॉइस रिकॉर्डिंग प्रकाशित नहीं होती।',
      categoryLabel: 'आपात स्थिति की श्रेणी',
      areaLabel: 'अनुमानित क्षेत्र / लैंडमार्क (न्यूनतम स्थान)',
      areaPlaceholder: 'जैसे: इंदिरानगर मेट्रो स्टेशन के पास, बेंगलुरु (Test)',
      consentLabel:
        'मैं इस स्पष्ट रूप से चिह्नित [TEST] वर्कफ़्लो के लिए सत्यापित मददगारों के साथ यह अनुमानित क्षेत्र और श्रेणी साझा करने की सहमति देता/देती हूँ।',
      sendingBtn: '[TEST] अलर्ट भेजा जा रहा है…',
      sendBtn: 'सत्यापित मददगारों को सूचित करें [TEST]',
      activeStatusTitle: 'सक्रिय और [TEST] अनुरोध स्थिति',
      responderLabel: 'मददगार',
      waitingResponder: 'उपलब्ध सत्यापित मददगार की प्रतीक्षा है…',
      directoryTitle: 'सत्यापित मददगार निर्देशिका',
      directoryPrivacy:
        'निजी फ़ोन नंबर और प्रमाणपत्र विवरण सार्वजनिक दृश्य से अलग सुरक्षित रखे जाते हैं।',
      noVerifiedYet:
        'अभी कोई सत्यापित मददगार सूचीबद्ध नहीं है। पंजीकरण करें और एडमिन डैशबोर्ड से अनुमोदन प्राप्त करें।',
      radiusLabel: 'दायरा',
      languagesLabel: 'भाषाएँ',
      myStatusTitle: 'मेरी मददगार सत्यापन स्थिति',
      noApplicationYet: 'आपने अभी तक चिकित्सा मददगार आवेदन जमा नहीं किया है।',
      registerEligibleBtn: 'पात्र मददगार के रूप में पंजीकरण करें',
      availabilityTitle: 'उपलब्धता नियंत्रण',
      verifyRequiredNote:
        'केवल सत्यापित मददगार ही आपात अनुरोध स्वीकार कर सकते हैं।',
      incomingTitle: 'आने वाले [TEST] आपात अनुरोध',
      incomingScopeNote: 'केवल अपनी सत्यापित योग्यता के दायरे में आने वाली सहायता करें।',
      noTestAlerts: 'अभी कोई परीक्षण आपात अलर्ट नहीं है।',
      minLocationLabel: 'न्यूनतम स्थान',
      acceptBtn: 'अनुरोध स्वीकार करें',
      declineBtn: 'अस्वीकार करें',
      markEnRoute: 'रास्ते में हूँ',
      markArrived: 'पहुँच गया हूँ',
      markCompleted: 'पूर्ण हुआ',
      verifiedNeededNote: 'अनुरोध स्वीकार करने के लिए सत्यापित मददगार स्थिति आवश्यक है।',
      regTitle: 'चिकित्सा मददगार पंजीकरण',
      regSubtitle:
        'केवल पात्र भूमिकाएँ: पंजीकृत डॉक्टर, नर्स, पैरामेडिक या प्रमाणित प्राथमिक चिकित्सा मददगार।',
      fullNameLabel: 'पूरा नाम *',
      phoneLabel: 'सत्यापित फ़ोन नंबर * (निजी)',
      regCategoryLabel: 'मददगार श्रेणी *',
      qualificationLabel: 'पेशेवर योग्यता *',
      regNumberLabel: 'पंजीकरण संख्या (जहाँ लागू हो)',
      authorityLabel: 'जारी करने वाला संस्थान / प्राधिकरण *',
      docSummaryLabel: 'योग्यता / प्रमाणपत्र विवरण * (एडमिन समीक्षा के लिए निजी)',
      docRefLabel: 'प्रमाणपत्र संदर्भ ID / फ़ाइल नाम',
      cityAreaLabel: 'शहर / सेवा क्षेत्र *',
      radiusKmLabel: 'सेवा दायरा (किमी)',
      initialAvailabilityLabel: 'प्रारंभिक उपलब्धता स्थिति',
      languagesSpokenLabel: 'बोली जाने वाली भाषाएँ',
      submittingBtn: 'आवेदन जमा हो रहा है…',
      submitBtn: 'एडमिन सत्यापन के लिए जमा करें',
      available: 'उपलब्ध',
      busy: 'व्यस्त',
      offline: 'ऑफ़लाइन',
    },
    contacts: {
      subtitle:
        'आपके डिवाइस पर सीधे सहेजे गए हैं ताकि ऑफ़लाइन होने पर भी आप परिवार या स्थानीय डॉक्टर को कॉल कर सकें।',
      helpline112Title: 'राष्ट्रीय आपातकाल (ERSS)',
      helpline112Note: 'पुलिस, अग्निशमन, चिकित्सा',
      helpline108Title: 'आपातकालीन एम्बुलेंस',
      helpline108Note: 'राज्य एम्बुलेंस सेवा',
      helpline1033Title: 'राजमार्ग दुर्घटना हेल्पलाइन',
      helpline1033Note: 'भारतीय राष्ट्रीय राजमार्ग',
      helpline1098Title: 'चाइल्डलाइन इंडिया',
      helpline1098Note: 'संकट में बच्चों के लिए',
      addTitle: 'विश्वसनीय व्यक्तिगत संपर्क जोड़ें',
      nameLabel: 'नाम *',
      relationLabel: 'रिश्ता / भूमिका',
      phoneLabel: 'फ़ोन नंबर *',
      saveBtn: 'संपर्क ऑफ़लाइन सहेजें',
      savedTitle: 'सहेजे गए व्यक्तिगत संपर्क',
      noneSaved:
        'अभी कोई व्यक्तिगत आपात संपर्क नहीं जोड़ा गया है। त्वरित डायलिंग के लिए बाईं ओर संपर्क जोड़ें।',
      callBtn: 'कॉल करें',
    },
    settings: {
      subtitle: 'आवाज़ की गति, पठनीयता, भाषा, ऑफ़लाइन इंस्टॉलेशन और गोपनीयता सेट करें।',
      preferredLangTitle: 'पसंदीदा भाषा',
      futureLangNote: 'भविष्य में जोड़ी जाने वाली भाषाएँ:',
      voiceSpeedLabel: 'बोलने की गति',
      slowerLabel: 'धीमा (0.65x)',
      defaultLabel: 'स्पष्ट सामान्य (0.92x)',
      fasterLabel: 'तेज़ (1.20x)',
      autoSpeakTitle: 'निर्देश अपने आप बोलें',
      autoSpeakSub: 'हर कदम खुलने पर अपने आप आवाज़ में सुनाएं',
      largeTextTitle: 'बड़े अक्षरों में निर्देश',
      largeTextSub: 'बुजुर्गों और तनाव की स्थिति में आसान पठनीयता',
      diagnosticsTitle: 'डिवाइस आवाज़ और ऑफ़लाइन स्थिति',
      sttTitle: 'वॉइस पहचान (बोलकर इनपुट)',
      sttSupportedText:
        'चुनी हुई भाषा के लिए समर्थित (स्वचालित भाषा पहचान भविष्य के सुधारों में जोड़ी जाएगी)।',
      sttUnsupportedText: 'इस ब्राउज़र में उपलब्ध नहीं; लिखकर और कार्ड से चुनने का विकल्प सक्रिय है।',
      ttsTitle: 'टेक्स्ट-टू-स्पीच आवाज़ें',
      voiceReadyOnline: 'AI आवाज़ तैयार (ऑनलाइन) / डिवाइस TTS',
      voiceReadyDevice: 'डिवाइस आवाज़ ऑफ़लाइन उपलब्ध है',
      voiceUnavailableOffline: 'ऑफ़लाइन आवाज़ अनुपलब्ध (लिखित निर्देश दिखेंगे)',
      installPromptLabel: 'ऑफ़लाइन उपयोग के लिए प्राणवॉयस इंस्टॉल करें:',
      privacyTitle: 'गोपनीयता और डेटा सुरक्षा',
      privacyBullet1: 'माइक्रोफ़ोन ऑडियो रिकॉर्डिंग डिफ़ॉल्ट रूप से कभी सहेजी नहीं जाती।',
      privacyBullet2: 'लोकेशन निर्देशांक केवल स्पष्ट जानकारी के बाद ही मांगे जाते हैं।',
      privacyBullet3:
        'मददगारों के फ़ोन नंबर और प्रमाणपत्र निजी Firestore संग्रह में सुरक्षित रखे जाते हैं।',
      signedInAs: 'साइन इन खाता:',
      signOutBtn: 'साइन आउट',
    },
    modal: {
      subtitle: 'भारत आपातकालीन प्रतिक्रिया सेवाएँ',
      highwayTitle: 'राष्ट्रीय राजमार्ग सड़क दुर्घटना हेल्पलाइन',
      savedOfflineTag: '(ऑफ़लाइन सहेजा गया)',
      defaultRelation: 'आपात संपर्क',
    },
    admin: {
      title: 'एडमिनिस्ट्रेटर डैशबोर्ड',
      signInPrompt:
        'चिकित्सा मददगारों के प्रमाणपत्र और प्रोटोकॉल समीक्षा स्थिति प्रबंधित करने के लिए एडमिन Google साइन इन आवश्यक है।',
      signInBtn: 'एडमिन के रूप में साइन इन करें',
      accessRequiredTitle: 'एडमिन अधिकार आवश्यक',
      authenticatedAs: 'प्रमाणित खाता:',
      seedDemoBtn: '[TEST] मददगार और अलर्ट बनाएं (Demo 6)',
      applicationsTitle: 'मददगार आवेदन',
      noApplications: 'अभी कोई मददगार आवेदन नहीं है।',
      viewPrivateBtn: 'निजी फ़ोन और प्रमाणपत्र देखें',
      verifiedPhoneLabel: 'सत्यापित फ़ोन:',
      credSummaryLabel: 'प्रमाणपत्र सारांश:',
      refLabel: 'संदर्भ:',
      noPrivateFound: 'कोई निजी प्रमाणपत्र रिकॉर्ड नहीं मिला।',
      notesPlaceholder: 'वैकल्पिक एडमिन टिप्पणी…',
      approveBtn: 'स्वीकृत करें',
      rejectBtn: 'अस्वीकार करें',
      suspendBtn: 'निलंबित करें',
      protocolStatusTitle: 'प्राथमिक चिकित्सा प्रोटोकॉल समीक्षा स्थिति',
      protocolStatusSub:
        'योग्य चिकित्सकीय समीक्षक द्वारा अनुमोदन तक सभी प्रोटोकॉल समीक्षा लंबित रहते हैं।',
      codeCol: 'कोड',
      categoryCol: 'आपात श्रेणी',
      statusCol: 'स्थिति',
      actionCol: 'कार्रवाई',
      reviewedLabel: 'चिकित्सीय रूप से समीक्षित',
      requiresReviewLabel: 'समीक्षा आवश्यक',
      resetPendingBtn: 'लंबित पर रीसेट करें',
      markReviewedBtn: 'समीक्षित चिह्नित करें',
      requestsOverviewTitle: 'आपात अनुरोध अवलोकन',
      requestsOverviewSub: 'केवल न्यूनतम श्रेणी, क्षेत्र और मददगार असाइनमेंट दिखाता है।',
      noRequestsLogged: 'अभी कोई अनुरोध दर्ज नहीं है।',
      assignedLabel: 'नियोजित:',
    },
  },
};
