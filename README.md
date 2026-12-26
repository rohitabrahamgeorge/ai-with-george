# AI with George

The site, link-in-bio page, giveaway page and newsletter page for [@ai.with.george](https://www.instagram.com/ai.with.george/).

| Page | File | Address once live |
| --- | --- | --- |
| Main page | `index.html` | https://rohitabrahamgeorge.github.io/ai-with-george/ |
| Link in bio | `links/index.html` | https://rohitabrahamgeorge.github.io/ai-with-george/links/ |
| Giveaway | `giveaway/index.html` | https://rohitabrahamgeorge.github.io/ai-with-george/giveaway/ |
| Newsletter | `newsletter/index.html` | https://rohitabrahamgeorge.github.io/ai-with-george/newsletter/ |
| Privacy | `privacy.html` | https://rohitabrahamgeorge.github.io/ai-with-george/privacy.html |

**One rule: never put the Muse code or join link in this repo.** The repo is public, and so is its history. The code and link live only in the giveaway email inside Kit.

## How the site, Kit and Substack fit together

The site is plain files with no server. The newsletter runs on [Substack](https://aiwithgeorge.substack.com). [Kit](https://kit.com) only sends the giveaway email.

| Form on the site | What it asks for | Where it goes | What the person gets |
| --- | --- | --- | --- |
| Newsletter (newsletter page, main page and links page) | email | Substack's signup page, with the email filled in. They press Subscribe there | the newsletter |
| Giveaway, while it's open | first name and email | Kit. The thank-you panel then offers the newsletter, on the same Substack page | the code, the join link and the steps from Kit, and the newsletter if they add it |
| Giveaway, once it's closed | email | Substack's signup page only | the newsletter |

The giveaway email is the Kit form's **confirmation email**, which has a button to confirm the address. The code is in that email itself, so people have it whether they press the button or not.

The site can't add people to Substack by itself: Substack checks for bots, so each person presses Subscribe on its page. Substack also asks publishers not to add people collected only through a giveaway. That's why the giveaway and the newsletter are separate choices.

The two lists are separate. Someone who unsubscribes from one is still on the other.

## Connect the forms (once)

1. In Kit, open the giveaway form. The address bar shows its number, for example `app.kit.com/forms/1234567/edit`.
2. In this repo, open `assets/signup.js` and press the pencil icon. The settings are at the top:
   - `GIVEAWAY_FORM_ID`: the number of the giveaway form in Kit
   - `GIVEAWAY_OPEN`: `true` while the giveaway is running, `false` once it's closed
   - `SUBSTACK`: the Substack newsletter that signups go to

   Press **Commit changes**.
3. Go to **Settings > Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**, and press **Save**. The site is live in a few minutes.

**Test before you post about it.** On your phone, sign up on the giveaway page with an address that isn't on either list. Check that the email arrives, the button opens Muse, and you show up in Kit. Press the newsletter button on the thank-you panel, then Subscribe, and check that you show up in Substack. Then sign up on the newsletter form with a second address and check that it shows up in Substack.

If you test the giveaway with the same address twice within 12 hours, Kit won't send the email again. Use another address, or delete yourself from Kit first.

## Close the giveaway

Muse limits how many times the code can be used. Check your Muse invite panel often. When it shows no uses left:

1. Open `assets/signup.js`, press the pencil icon and change `GIVEAWAY_OPEN = true` to `GIVEAWAY_OPEN = false`.
2. Press **Commit changes**. In a few minutes the pages say the giveaway is closed, and the giveaway form signs people up for the newsletter instead.

To open it again, change it back to `true`.

**New code or link?** Change it in the giveaway form's confirmation email in Kit. The site doesn't change. People who already signed up won't get the new one by themselves.

## Send the newsletter

Write and send newsletters in Substack, at https://aiwithgeorge.substack.com. Don't use Kit Broadcasts for them. Keep each one to one development or workflow people can use, send yourself a test, and check every link.

The Sunday roundup goes out at 11 AM IST. Check the time zone when you schedule it. If you don't write and schedule it, no roundup goes out.

## If someone is in Kit but not in Substack

They took the code and didn't add the newsletter. Leave them off Substack: only people who chose the newsletter should be on that list.

## If something is wrong

- **"Signups aren't open yet":** a setting at the top of `assets/signup.js` is empty, or the site hasn't updated yet.
- **"The signup service had a problem" on the giveaway form:** the form number is wrong, or the form was archived or deleted in Kit.
- **The giveaway page says it worked but no email came:** look in spam. In Kit, check that the form has **Send confirmation email** ticked, your sending address is verified and your mailing address is filled in. You can resend the email from the person's profile, under **Emails**.
- **People are sent to a Kit page to prove they're human:** Kit does this when a signup looks like a bot. If it happens a lot, check whether **Invisible reCAPTCHA** is on in the form's **Settings > Advanced**.
- **Someone asks to be deleted:** delete them from both Kit and Substack.

## Limits worth knowing

- Kit's Free plan covers up to 10,000 subscribers. It doesn't include sequences or visual automations ([Kit's page](https://help.kit.com/en/articles/16627071-the-kit-free-plan), checked 26 December 2026). The giveaway form's confirmation email is the only one Kit sends by itself.
- Anyone who gets the code can pass it on.
