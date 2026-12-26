// Signup forms for every page.
// Newsletter forms go to Substack, and the visitor finishes on Substack's own page.
// Giveaway forms go to Kit (kit.com), which emails the code. Once Kit says yes, the address is
// also copied to Substack. When the giveaway is closed, its forms become newsletter forms.
// These three lines are the only ones to edit:
const SUBSTACK = "aiwithgeorge.substack.com"; // your Substack address
const GIVEAWAY_FORM_ID = "10384603"; // the number in the giveaway form's address in Kit
const GIVEAWAY_OPEN = true;    // change to false when Muse shows no uses left on the code
// While the address or the number is empty, its forms say that signups are not open yet.
// Never put the referral code or join link here: this file is public. They live in Kit's email.

(() => {
  // Test overrides, for a local copy only. Visitors to the live site can't use them.
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const setting = (name, value) => (local && window[name] !== undefined ? window[name] : value);

  const open = setting("GIVEAWAY_OPEN", GIVEAWAY_OPEN) !== false;
  document.documentElement.dataset.giveaway = open ? "open" : "closed"; // the pages swap their wording on this

  const formId = v => (String(v).trim().match(/^(?:.*\/forms\/)?(\d+)(?:\/.*)?$/) || [])[1] || "";
  const kitId = formId(setting("GIVEAWAY_FORM_ID", GIVEAWAY_FORM_ID));
  const kitEndpoint = String(setting("SIGNUP_ENDPOINT", "")).trim() || (kitId && `https://app.kit.com/forms/${kitId}/subscriptions`);

  const substack = String(setting("SUBSTACK", SUBSTACK)).trim().replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
  const substackEndpoint = substack && `https://${substack}/api/v1/free?nojs=true`;
  const substackFields = email => { // the same fields Substack's own embedded form sends
    const page = location.origin + location.pathname;
    return { email, source: "embed", first_url: page, current_url: page };
  };

  // Newsletter signup: a normal form post in this tab, so Substack's page takes over from here.
  const goToSubstack = address => {
    const post = document.createElement("form");
    post.method = "POST";
    post.action = substackEndpoint;
    post.hidden = true;
    Object.entries(substackFields(address)).forEach(([key, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = value;
      post.append(input);
    });
    document.body.append(post);
    post.submit();
    addEventListener("pageshow", () => post.remove(), { once: true });
  };

  // Giveaway signup: a copy sent in the background. The browser can't read Substack's answer,
  // so the page never says anything about it, and a failure changes nothing.
  const copyToSubstack = async address => {
    if (!substackEndpoint) return;
    try {
      await fetch(substackEndpoint, { method: "POST", mode: "no-cors", credentials: "omit", keepalive: true, body: new URLSearchParams(substackFields(address)) });
    } catch { /* the giveaway signup itself went through */ }
  };

  const CONTACT = "aiwithgeorge@proton.me";
  const EMAIL = /^[a-z0-9_][a-z0-9._%+'-]*@([a-z0-9-]+\.)+[a-z][a-z0-9-]+$/i;
  const TIMEOUT = setting("SIGNUP_TIMEOUT", 20000);
  const HEARD = `If it isn't there in 10 minutes, look in spam and Promotions, or email ${CONTACT}.`;

  // The code only travels by email, so a mistyped address loses it. Catch the usual slips once.
  const typo = email => {
    const [user, domain] = email.toLowerCase().split("@");
    const fixed = domain
      .replace(/^(gmial|gmai|gamil|gnail|gmal|gmaill)\./, "gmail.")
      .replace(/^(hotmial|hotmal|hotmai)\./, "hotmail.")
      .replace(/^(yaho|yahooo|yhoo)\./, "yahoo.")
      .replace(/^(outlok|outloook)\./, "outlook.")
      .replace(/^(gmail|hotmail|outlook|yahoo|icloud)\.(con|cmo|vom|comm|cm|om)$/, "$1.com")
      .replace(/^gmail\.co$/, "gmail.com");
    return fixed === domain ? "" : `${user}@${fixed}`;
  };

  // Kit's bot check happens on Kit's own page. Only ever follow a link to Kit.
  const kitUrl = v => {
    try {
      const u = new URL(v);
      return u.protocol === "https:" && !u.username && !u.password && !u.port && /(^|\.)(kit|convertkit)\.com$/.test(u.hostname) ? u.href : "";
    } catch { return ""; }
  };

  document.querySelectorAll("form[data-signup]").forEach((form, i) => {
    const button = form.querySelector('[type="submit"]');
    const status = form.querySelector("[data-signup-status]");
    const email = form.elements.email;
    const isGiveaway = form.dataset.source === "giveaway" && open;
    const endpoint = isGiveaway ? kitEndpoint : substackEndpoint;
    const nameField = form.elements.first_name;
    const name = isGiveaway ? nameField : null; // only Kit takes a name
    if (nameField && !name) [nameField, ...nameField.labels].forEach(el => { el.hidden = true; });
    const panelFor = selector => {
      const next = form.nextElementSibling;
      return next && next.matches(selector) ? next : form.parentElement.querySelector(selector);
    };
    const panel = isGiveaway ? panelFor("[data-reward]") : null;
    if (form.dataset.source === "giveaway" && !open) button.textContent = button.dataset.labelClosed || form.dataset.labelClosed || "Email me AI news and workflows";
    const label = button.textContent;
    let busy = false;
    let accepted = ""; // an address we questioned and the person sent again as it was

    button.disabled = false; // Firefox keeps a disabled button disabled across a reload
    status.id = status.id || `signup-status-${i}`;
    form.noValidate = true; // our own messages below

    // The hidden anti-bot field. Browsers may autofill something called "company", which
    // would lock a real person out, so it gets a name that means nothing.
    const trap = form.querySelector(".hp input");
    if (trap) {
      trap.name = `f${i}_${Math.random().toString(36).slice(2, 8)}`;
      trap.autocomplete = "off";
    }

    // data-state on the form (idle, sending, success, error, closed) is there for CSS.
    const say = (state, message) => { form.dataset.state = state; status.textContent = message; };

    const mark = (field, bad) => {
      if (bad) {
        field.setAttribute("aria-invalid", "true");
        field.setAttribute("aria-describedby", status.id);
      } else {
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
      }
    };
    [name, email].filter(Boolean).forEach(f => f.addEventListener("input", () => mark(f, false)));

    const problem = () => {
      const address = email.value.trim();
      const noName = Boolean(name) && !name.value.trim();
      const noEmail = !EMAIL.test(address);
      const better = noEmail || address === accepted ? "" : typo(address);
      if (name) mark(name, noName);
      mark(email, noEmail || Boolean(better));
      if (noName) name.focus(); else if (noEmail || better) email.focus();
      if (noName && noEmail) return "Please add your first name and a valid email address.";
      if (noName) return "Please add your first name.";
      if (noEmail) return address ? "That email address doesn't look right. Please check it." : "Please add your email address.";
      if (better) {
        accepted = address;
        return `Did you mean ${better}? Fix it, or press the button again if ${address} is right.`;
      }
      return "";
    };

    const setBusy = on => {
      busy = on;
      button.disabled = on;
      button.textContent = on ? "Sending..." : label;
      if (on) form.setAttribute("aria-busy", "true"); else form.removeAttribute("aria-busy");
    };

    // Shows the thank-you panel, on screen and below a sticky header if there is one.
    const showPanel = () => {
      panel.hidden = false;
      panel.tabIndex = -1;
      if (!panel.hasAttribute("role")) panel.setAttribute("role", "group");
      if (!panel.hasAttribute("aria-label") && !panel.hasAttribute("aria-labelledby")) panel.setAttribute("aria-label", "Check your inbox");
      panel.focus({ preventScroll: true });
      const bars = [...document.querySelectorAll("header, header nav, body > nav")]
        .filter(el => /sticky|fixed/.test(getComputedStyle(el).position) && el.offsetHeight < innerHeight / 3);
      const clear = Math.max(0, ...bars.map(el => el.offsetHeight)) + 16;
      const box = panel.getBoundingClientRect();
      if (box.top >= clear && box.bottom + 16 <= innerHeight) return; // already in view
      panel.style.scrollMarginTop = `${clear}px`;
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      panel.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    };

    const succeed = address => {
      if (panel) panel.querySelectorAll("[data-email]").forEach(el => { el.textContent = address; });
      form.reset();
      say("success", `Done. My email with the code and the join link is on its way to ${address}. ${HEARD}`);
      if (panel) return showPanel();
      status.tabIndex = -1;
      status.focus({ preventScroll: true });
      status.scrollIntoView({ block: "nearest" });
    };

    // Kit wants to see a person. The signup finishes on Kit's page, not here.
    const sendToCheck = url => {
      say("sending", "One more step: Kit, my email service, needs to check that you're a person. ");
      const link = document.createElement("a");
      link.href = url;
      link.textContent = "Open the check";
      status.append(link);
      setTimeout(() => location.assign(url), 1500);
    };
    addEventListener("pageshow", event => { // they came back with the browser's Back button
      if (event.persisted && busy) { setBusy(false); say("idle", ""); }
    });

    // Turns Kit's answer into one of: { ok }, { check: url } or { error: text }.
    const read = (res, data) => {
      if (res.ok && data && data.status === "success") return { ok: true };
      if (res.ok && data && data.status === "quarantined") {
        const url = kitUrl(data.url);
        return url ? { check: url } : { error: `Kit, my email service, wants to check that you're a person, but the check didn't open. Please email ${CONTACT} and I'll add you.` };
      }
      const fields = data && data.errors && Array.isArray(data.errors.fields) ? data.errors.fields.map(String) : [];
      if (fields.some(f => /email/.test(f))) return { error: "That email address wasn't accepted. Please check it and try again.", email: true };
      if (res.status === 429) return { error: "A lot of people are signing up right now. Please try again in a minute." };
      return { error: `The signup service had a problem, so nothing was confirmed. Please try again in a minute, or email ${CONTACT}.` };
    };

    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (busy) return;
      if (!endpoint) return say("closed", `Signups aren't open yet, so nothing was sent. Follow @ai.with.george on Instagram, or email ${CONTACT} and I'll add you.`);
      const wrong = problem();
      if (wrong) return say("error", wrong);
      if (trap && trap.value) return say("error", `That didn't go through. Please email ${CONTACT} and I'll add you.`);

      const address = email.value.trim();
      if (!isGiveaway) { // stays busy: the page is about to change
        setBusy(true);
        say("sending", "Taking you to Substack to finish...");
        return goToSubstack(address);
      }

      const body = new FormData(); // the same fields Kit's own embedded form sends
      body.append("email_address", address);
      if (name) body.append("fields[first_name]", name.value.trim().slice(0, 80));

      if (panel) panel.hidden = true;
      setBusy(true);
      say("sending", "Sending...");
      const abort = new AbortController();
      const slow = setTimeout(() => say("sending", "Still sending. This can take a few seconds."), 5000);
      const giveUp = setTimeout(() => abort.abort(), TIMEOUT);

      let answer;
      try {
        // Only plain headers, so the browser doesn't need to ask Kit for permission first.
        const res = await fetch(endpoint, { method: "POST", credentials: "omit", headers: { Accept: "application/json" }, body, signal: abort.signal });
        let data = null;
        try { data = await res.json(); } catch (err) { if (err.name === "AbortError") throw err; }
        answer = read(res, data);
      } catch (err) {
        answer = {
          error: err.name === "AbortError"
            ? "No answer after a long wait, so I can't tell whether it went through. Check your inbox first. It's safe to try again."
            : navigator.onLine === false // only a hint: some in-app browsers get this wrong, so the request is tried first
              ? "You seem to be offline. Reconnect and try again."
              : "I couldn't reach the signup service. Check your connection, or turn off your ad blocker for this page, and try again."
        };
      }
      clearTimeout(slow);
      clearTimeout(giveUp);

      if (answer.check) return sendToCheck(answer.check); // stays busy: the page is about to change
      setBusy(false);
      if (answer.ok) {
        copyToSubstack(address); // not awaited on purpose
        return succeed(address);
      }
      say("error", answer.error);
      if (answer.email) { mark(email, true); email.focus(); } else button.focus();
    });

    if (!endpoint) say("closed", "Signups aren't open yet. They open here soon.");
  });
})();
