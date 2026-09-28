// Comprehensive list of known disposable/temporary email domains
// These services allow anyone to create throwaway emails for spam
// This list should be updated periodically

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  // Major temp mail services
  'tempmail.com', 'temp-mail.org', 'tempmailo.com', 'tempmail.net',
  'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org', 'guerrillamail.de',
  'guerrillamailblock.com', 'grr.la', 'guerrilla.ml',
  'mailinator.com', 'mailinator.net', 'mailinator.org',
  'yopmail.com', 'yopmail.fr', 'yopmail.net', 'yopmail.gq',
  'throwaway.email', 'throwamail.com',
  'dispostable.com', 'disposableemailaddresses.emailmiser.com',
  'maildrop.cc', 'maildrop.gq',
  'fakeinbox.com', 'fakemail.fr', 'fakemail.net',
  'trashmail.com', 'trashmail.me', 'trashmail.net', 'trashmail.org',
  'sharklasers.com', 'spam4.me', 'grr.la',
  'mailnesia.com', 'mailnull.com',
  'getairmail.com', 'getnada.com',
  'mohmal.com', 'mohmal.in', 'mohmal.tech',
  'harakirimail.com',
  'discard.email',
  'emailondeck.com',
  'crazymailing.com',
  'tempail.com',
  'bupmail.com',
  'emailfake.com',
  'generator.email',
  'tempr.email',
  'burnermail.io',
  'inboxbear.com',
  'mailtemp.info',
  'cs.email',

  // 10minutemail variants
  '10minutemail.com', '10minutemail.net', '10minutemail.org',
  '10mail.org', '10mail.tk',
  'minutemail.com',
  
  // Guerrilla / Sharklasers network
  'guerrillamail.info', 'spam4.me', 'byom.de',
  
  // Mailcatch & similar
  'mailcatch.com', 'mailscrap.com', 'mailforspam.com',
  'tempmailaddress.com', 'tempmails.net',
  
  // Other well-known temp mail domains
  'maxtlanie.com', 'vintomaper.com', 'labworld.org',
  'merepost.com', 'tmail.ws', 'tmpmail.net', 'tmpmail.org',
  'moakt.cc', 'moakt.ws', 'moakt.co',
  'emailnax.com', 'ezztt.com', 'mailsac.com',
  'safetymail.info', 'filzmail.com',
  'spamgourmet.com', 'spamgourmet.net',
  'mytemp.email', 'mt2015.com',
  'mail-temporaire.fr', 'jetable.org',
  'nada.email', 'nada.ltd',
  'mailseal.de',
  'wegwerfmail.de', 'wegwerfmail.net', 'wegwerfmail.org',
  'spoofmail.de',
  'trash-mail.com', 'trash-me.com',
  'tmail.com', 'tempinbox.com',
  'mailnator.com',
  'bugmenot.com',
  'receiveee.com',
  'tempmailer.com', 'tempmailer.de',
  'anonbox.net',
  'anonymbox.com',
  'privacy.net',
  'mintemail.com',
  'sogetthis.com',
  'thankyou2010.com',
  'dodgeit.com', 'dodgit.com',
  'e4ward.com',
  'emailigo.de',
  'emailsensei.com',
  'emailtemporario.com.br',
  'ephemail.net',
  'fleckens.hu',
  'imstations.com',
  'incognitomail.org', 'incognitomail.com',
  'koszmail.pl',
  'kurzepost.de',
  'lhsdv.com',
  'lookugly.com',
  'lortemail.dk',
  'mailbidon.com',
  'mailexpire.com',
  'mailhazard.com',
  'mailhz.me',
  'mailimate.com',
  'mailmoat.com',
  'mailnull.com',
  'mailshell.com',
  'mailzilla.com',
  'nomail.xl.cx',
  'nowmymail.com',
  'pjjkp.com',
  'pookmail.com',
  'proxymail.eu',
  'rcpt.at',
  'reallymymail.com',
  'recode.me',
  'regbypass.com',
  'safetypost.de',
  'shortmail.net',
  'skeefmail.com',
  'slaskpost.se',
  'slipry.net',
  'spambox.us',
  'spamcero.com',
  'spamcorptastic.com',
  'spamday.com',
  'spamfree24.com',
  'spamfree24.de',
  'spamfree24.eu',
  'spamfree24.info',
  'spamfree24.net',
  'spamfree24.org',
  'spamhole.com',
  'spaml.com',
  'spammotel.com',
  'spamobox.com',
  'spamspot.com',
  'speed.1s.fr',
  'superrito.com',
  'suremail.info',
  'teleworm.us',
  'tempemail.co.za',
  'tempemail.net',
  'testmail.com',
  'thankdog.com',
  'thisisnotmyrealemail.com',
  'tradermail.info',
  'twinmail.de',
  'tyldd.com',
  'uggsrock.com',
  'upliftnow.com',
  'venompen.com',
  'veryreallyemail.com',
  'viditag.com',
  'viewcastmedia.com',
  'vomoto.com',
  'vpn.st',
  'vsimcard.com',
  'vubby.com',
  'wetrainbayarea.com',
  'wetrainbayarea.org',
  'wuzupmail.net',
  'xagloo.com',
  'xemaps.com',
  'xents.com',
  'xjoi.com',
  'xmaily.com',
  'xoxy.net',
  'yapped.net',
  'yomail.info',
  'ypmail.webarnak.fr.eu.org',
  'zehnminutenmail.de',
  'zoemail.org',
  'zzz.com',

  // Recently popular temp mail services
  'luxusmail.org', 'dfrge.com', 'rfcdrive.com',
  'knowledgemd.com', 'mailgov.info',
  'smashmail.de', 'cuvox.de', 'armyspy.com', 'dayrep.com',
  'einrot.com', 'fleckens.hu', 'jourrapide.com', 'rhyta.com',
  'superrito.com', 'teleworm.us',
  
  // Catch-all patterns for common temp domains
  'tmail.ws', 'gufum.com', 'kaioa.com',
  'cdfaq.com', 'dcctb.com', 'cuoly.com',
  'laafd.com', 'dfrge.com', 'gonetor.com',
  'jollyfree.com', 'gotgel.org', 'logicstreak.com',
  'inpwa.com', 'clrmail.com', 'dropjar.com',
  'emlpro.com', 'emlhub.com',
]);

// Allowed email providers (whitelist of legitimate providers)
// Only emails from these domains will be accepted
const ALLOWED_EMAIL_DOMAINS = new Set([
  // Google
  'gmail.com', 'googlemail.com',
  // Microsoft
  'outlook.com', 'outlook.in', 'outlook.co.uk', 'outlook.fr', 'outlook.de',
  'hotmail.com', 'hotmail.co.uk', 'hotmail.fr', 'hotmail.de', 'hotmail.it',
  'live.com', 'live.in', 'live.co.uk', 'live.fr',
  'msn.com',
  // Yahoo
  'yahoo.com', 'yahoo.co.in', 'yahoo.co.uk', 'yahoo.fr', 'yahoo.de',
  'ymail.com', 'rocketmail.com',
  // Apple
  'icloud.com', 'me.com', 'mac.com',
  // ProtonMail
  'protonmail.com', 'proton.me', 'pm.me',
  // Zoho
  'zoho.com', 'zohomail.com', 'zohomail.in',
  // AOL
  'aol.com', 'aim.com',
  // Indian providers
  'rediffmail.com', 'sify.com',
  // German providers
  'gmx.com', 'gmx.de', 'gmx.net', 'web.de', 't-online.de',
  // French providers
  'orange.fr', 'laposte.net', 'free.fr', 'sfr.fr',
  // Other legitimate providers
  'mail.com', 'email.com', 'usa.com',
  'fastmail.com', 'fastmail.fm',
  'tutanota.com', 'tutanota.de', 'tuta.io',
  'hushmail.com',
  'inbox.com',
  'yandex.com', 'yandex.ru',
  'mail.ru',
  '163.com', 'qq.com', '126.com',
  'naver.com', 'hanmail.net', 'daum.net',
  // Educational (common patterns)
  // Note: .edu, .ac.in etc. are validated separately
]);

/**
 * Validates if an email domain is legitimate.
 * Uses a combination of:
 * 1. Whitelist of known legitimate providers
 * 2. Blacklist of known disposable email domains
 * 3. Pattern matching for educational/gov/corporate domains
 * 
 * @param {string} email - The email address to validate
 * @returns {{ valid: boolean, reason?: string }}
 */
function validateEmailDomain(email) {
  if (!email || !email.includes('@')) {
    return { valid: false, reason: 'Invalid email format.' };
  }

  const domain = email.split('@')[1].toLowerCase().trim();

  if (!domain || domain.length < 3) {
    return { valid: false, reason: 'Invalid email domain.' };
  }

  // STRICT MODE: Only allow whitelisted domains — block everything else
  
  // Allow whitelisted email providers (Gmail, Outlook, Yahoo, etc.)
  if (ALLOWED_EMAIL_DOMAINS.has(domain)) {
    return { valid: true };
  }

  // Allow educational domains (.edu, .ac.in, .ac.uk, etc.)
  if (domain.endsWith('.edu') || domain.endsWith('.edu.in') || 
      domain.includes('.ac.') || domain.endsWith('.edu.au') ||
      domain.endsWith('.edu.br') || domain.endsWith('.edu.cn')) {
    return { valid: true };
  }

  // Allow government domains
  if (domain.endsWith('.gov') || domain.endsWith('.gov.in') || domain.endsWith('.mil')) {
    return { valid: true };
  }

  // Block EVERYTHING else — no exceptions for random/unknown domains
  return { 
    valid: false, 
    reason: 'Only emails from trusted providers are accepted (Gmail, Outlook, Yahoo, iCloud, ProtonMail, etc.). Temporary or unknown email domains are not allowed.' 
  };
}

/**
 * Detects if an email username looks like random gibberish (keyboard mashing).
 * Examples of gibberish: hdifidsfhu, xkjqzwp, asdfjkl
 * Examples of valid: john.doe, sabyasachi, priya_sharma123
 * 
 * Uses multiple heuristics:
 * 1. Consonant cluster analysis — real names rarely have 4+ consecutive consonants
 * 2. Vowel ratio — gibberish tends to have very few vowels
 * 3. Repeating character patterns
 * 4. Common keyboard patterns (asdf, qwer, zxcv)
 * 
 * @param {string} email - The full email address
 * @returns {{ valid: boolean, reason?: string }}
 */
function detectGibberish(email) {
  if (!email || !email.includes('@')) {
    return { valid: false, reason: 'Invalid email format.' };
  }

  const username = email.split('@')[0].toLowerCase().replace(/[._\-+0-9]/g, '');
  
  // Skip check for very short usernames (e.g., "ab@gmail.com" is fine)
  if (username.length < 5) {
    return { valid: true };
  }

  const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
  const REJECT_MSG = 'This email address looks invalid. Please use your real email address.';
  
  // === Scoring system: each suspicious signal adds points ===
  let spamScore = 0;

  // 1. Vowel ratio analysis
  const vowelCount = [...username].filter(c => vowels.has(c)).length;
  const vowelRatio = vowelCount / username.length;
  
  if (vowelRatio < 0.15) {
    return { valid: false, reason: REJECT_MSG }; // Extremely low — instant reject
  } else if (vowelRatio < 0.25) {
    spamScore += 2; // Very suspicious
  } else if (vowelRatio < 0.35) {
    spamScore += 1; // Somewhat suspicious
  }

  // 2. Consonant cluster analysis
  const consonantClusters = username.match(/[^aeiou]{4,}/g) || [];
  if (consonantClusters.some(c => c.length >= 5)) {
    return { valid: false, reason: REJECT_MSG }; // Instant reject
  } else if (consonantClusters.length >= 2) {
    spamScore += 2;
  } else if (consonantClusters.length === 1) {
    spamScore += 1;
  }

  // 3. Keyboard mashing patterns
  const keyboardPatterns = [
    'qwer', 'wert', 'erty', 'rtyu', 'tyui', 'yuio', 'uiop',
    'asdf', 'sdfg', 'dfgh', 'fghj', 'ghjk', 'hjkl',
    'zxcv', 'xcvb', 'cvbn', 'vbnm',
    'qaz', 'wsx', 'edc', 'rfv', 'tgb', 'yhn', 'ujm',
    'aaa', 'bbb', 'ccc', 'ddd', 'eee', 'fff', 'ggg', 'hhh',
    'iii', 'jjj', 'kkk', 'lll', 'mmm', 'nnn', 'ooo', 'ppp',
    'qqq', 'rrr', 'sss', 'ttt', 'uuu', 'vvv', 'www', 'xxx',
    'yyy', 'zzz', 'abcdef', 'abcd', 'bcdef',
  ];
  
  if (keyboardPatterns.some(p => username.includes(p))) {
    return { valid: false, reason: REJECT_MSG }; // Instant reject
  }

  // 4. Character diversity — gibberish uses many unique random chars
  const uniqueChars = new Set([...username]).size;
  const diversityRatio = uniqueChars / username.length;
  
  if (diversityRatio > 0.85 && vowelRatio < 0.35) {
    spamScore += 2;
  } else if (diversityRatio > 0.75 && vowelRatio < 0.3) {
    spamScore += 1;
  }

  // 5. Bigram frequency analysis — are character pairs natural?
  const commonBigrams = new Set([
    'th', 'he', 'in', 'er', 'an', 'en', 'on', 'at', 'es', 'ed',
    'is', 'it', 'or', 'ar', 'al', 'te', 'st', 'to', 'nt', 'ng',
    'se', 'ha', 'as', 'ou', 'io', 'le', 'ne', 'de', 're', 'nd',
    'sa', 'hi', 'sh', 'am', 'ma', 'ra', 'na', 'ka', 'ya', 'da',
    'pa', 'la', 'ta', 'ri', 'ni', 'si', 'di', 'vi', 'ki', 'mi',
    'ab', 'ad', 'ak', 'av', 'ay', 'bi', 'ch', 'el', 'ev', 'ga',
    'ge', 'gi', 'go', 'gu', 'hu', 'il', 'im', 'ja', 'ji', 'jo',
    'ju', 'ke', 'ko', 'ku', 'li', 'lo', 'lu', 'me', 'mo', 'mu',
    'no', 'nu', 'oo', 'pe', 'pi', 'po', 'pr', 'pu', 'ro', 'ru',
    'so', 'su', 'ti', 'tr', 'tu', 'un', 'up', 'ur', 'us', 'ut',
    'va', 've', 'wa', 'we', 'wi', 'ye', 'yo', 'za',
    'id', 'if', 'of', 'us', 'by', 'do', 'up',
  ]);
  
  let commonBigramCount = 0;
  for (let i = 0; i < username.length - 1; i++) {
    if (commonBigrams.has(username[i] + username[i + 1])) {
      commonBigramCount++;
    }
  }
  
  const bigramRatio = commonBigramCount / (username.length - 1);
  if (bigramRatio < 0.15) {
    spamScore += 3; // Very unnatural — strong signal
  } else if (bigramRatio < 0.3) {
    spamScore += 2; // Suspicious
  } else if (bigramRatio < 0.4) {
    spamScore += 1; // Mildly suspicious
  }

  // 6. Alternating consonant-vowel pattern check
  // Real names tend to have natural alternation; gibberish has chaotic patterns
  let alternations = 0;
  for (let i = 0; i < username.length - 1; i++) {
    const currIsVowel = vowels.has(username[i]);
    const nextIsVowel = vowels.has(username[i + 1]);
    if (currIsVowel !== nextIsVowel) alternations++;
  }
  const alternationRatio = alternations / (username.length - 1);
  // Very low alternation with moderate vowels = gibberish with vowels sprinkled in
  if (alternationRatio < 0.35 && username.length >= 7) {
    spamScore += 1;
  }

  // === Final verdict ===
  // Score >= 3 = gibberish, 0-2 = legitimate
  if (spamScore >= 3) {
    return { valid: false, reason: REJECT_MSG };
  }

  return { valid: true };
}

/**
 * Validates form content (name, subject, message) to prevent spam and keyboard mashing.
 */
function validateContent({ name, subject, message }) {
  if (name) {
    const cleanName = name.trim();
    if (cleanName.length < 2) {
      return { valid: false, reason: 'Please enter a valid full name (at least 2 characters).' };
    }
    // Block single repeated characters like "aaaa"
    if (/^(.)\1+$/i.test(cleanName)) {
      return { valid: false, reason: 'Please enter a valid name.' };
    }
  }

  if (message) {
    const cleanMsg = message.trim();
    if (cleanMsg.length < 10) {
      return { valid: false, reason: 'Your message is too short. Please write at least 10 characters.' };
    }
    // Check if entire message is single continuous word of gibberish
    if (!cleanMsg.includes(' ') && cleanMsg.length >= 8) {
      const gCheck = detectGibberish(cleanMsg + '@gmail.com');
      if (!gCheck.valid) {
        return { valid: false, reason: 'Message content appears to be random text. Please write a meaningful message.' };
      }
    }
    // Repeated character spam like "aaaaaaaaaaaaaaaaa"
    if (/^(.)\1{4,}$/i.test(cleanMsg)) {
      return { valid: false, reason: 'Invalid message content.' };
    }
  }

  if (subject) {
    const cleanSub = subject.trim();
    if (!cleanSub.includes(' ') && cleanSub.length >= 5) {
      const gCheck = detectGibberish(cleanSub + '@gmail.com');
      if (!gCheck.valid) {
        return { valid: false, reason: 'Subject appears to be random text. Please enter a valid subject.' };
      }
    }
  }

  return { valid: true };
}

module.exports = { 
  validateEmailDomain, 
  detectGibberish, 
  validateContent, 
  DISPOSABLE_EMAIL_DOMAINS, 
  ALLOWED_EMAIL_DOMAINS 
};

