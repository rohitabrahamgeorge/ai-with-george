# AI with George

The site, link-in-bio page, giveaway page and email signup for [@ai.with.george](https://www.instagram.com/ai.with.george/).

| Page | File | Address once live |
| --- | --- | --- |
| Main page | `index.html` | https://rohitabrahamgeorge.github.io/ai-with-george/ |
| Link in bio | `links/index.html` | https://rohitabrahamgeorge.github.io/ai-with-george/links/ |
| Giveaway | `giveaway/index.html` | https://rohitabrahamgeorge.github.io/ai-with-george/giveaway/ |
| Privacy | `privacy.html` | https://rohitabrahamgeorge.github.io/ai-with-george/privacy.html |

**One rule: never put the Muse code or join link in this repo.** The repo is public, and so is its history. The code and link live only in the giveaway email inside Kit.

## How the site and Kit fit together

The site is plain files with no server. The forms send a first name and email straight to [Kit](https://kit.com), and Kit does everything else.

| Form on the site | Kit form it goes to | Email Kit sends |
| --- | --- | --- |
| Giveaway | Giveaway | the code, the join link and the steps |
| Newsletter (main page and links page) | Newsletter | a short welcome |

Both emails are the Kit form's **confirmation email**, which has a button to confirm the address. People who press it are "Confirmed" and get your later emails. People who don't are "Unconfirmed" and Kit won't email them again. The code is in the giveaway email itself, so they have it either way.

## Connect it to Kit (once)

1. In Kit, open each form. The address bar shows its number, for example `app.kit.com/forms/1234567/edit`.
2. In this repo, open `assets/signup.js` and press the pencil icon. Put the numbers between the quotes at the top:
   ```js
   const GIVEAWAY_FORM_ID = "10384603";
   const NEWSLETTER_FORM_ID = "10384607";
   ```
   Press **Commit changes**. While a number is missing, that form says signups aren't open yet.
3. Go to **Settings > Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**, and press **Save**. The site is live in a few minutes.

**Test before you post about it.** On your phone, sign up on the giveaway page with an address that isn't on your list. Check that the email arrives, the button opens Muse, and you show up in Kit. Then sign up on the newsletter form with a second address, confirm it, and use that same address on the giveaway form. Kit's help pages don't clearly say that someone already on the list gets the second form's email, so see it for yourself.

If you test with the same address twice within 12 hours, Kit won't send the email again. Use another address, or delete yourself from Kit first.

## Close the giveaway

Muse limits how many times the code can be used. Check your Muse invite panel often. When it shows no uses left:

1. Open `assets/signup.js`, press the pencil icon and change `GIVEAWAY_OPEN = true` to `GIVEAWAY_OPEN = false`.
2. Press **Commit changes**. In a few minutes the pages say the giveaway is closed, and the giveaway form signs people up for the newsletter instead.

To open it again, change it back to `true`.

**New code or link?** Change it in the giveaway form's confirmation email in Kit. The site doesn't change. People who already signed up won't get the new one by themselves.

## Send an AI news and workflow email

1. In Kit, choose **Broadcasts > + New Broadcast**.
2. Write the subject, preview text and message. Keep it to one development or workflow people can use.
3. Press **Preview email** and send yourself a test. Check every link.
4. Press **Continue**. Choose **send email** only, check the **From address**, and leave the recipients as all confirmed subscribers.
5. Send now, or press **Schedule**. Kit shows a summary before anything goes out.

## Send the Sunday roundup

The same steps, scheduled for Sunday 11 AM. First check that your time zone in Kit is India (**Settings > Email > Default time to send emails**), because Kit starts on US Eastern Time. Nothing sends itself: if you don't schedule it, no roundup goes out.

To save time, keep each layout as a Kit template (**Template > Save template** in the editor's sidebar).

## If something is wrong

- **"Signups aren't open yet":** a form number in `assets/signup.js` is empty, or the site hasn't updated yet.
- **"The signup service had a problem":** the form number is wrong, or the form was archived or deleted in Kit.
- **The page says it worked but no email came:** look in spam. In Kit, check that the form has **Send confirmation email** ticked, your sending address is verified and your mailing address is filled in. You can resend the email from the person's profile, under **Emails**.
- **People are sent to a Kit page to prove they're human:** Kit does this when a signup looks like a bot. If it happens a lot, check whether **Invisible reCAPTCHA** is on in the form's **Settings > Advanced**.
- **Someone asks to be deleted:** open their profile in Kit and delete them.

## Limits worth knowing

- Kit's Free plan covers up to 10,000 subscribers and unlimited broadcasts. It doesn't include sequences or visual automations ([Kit's page](https://help.kit.com/en/articles/16627071-the-kit-free-plan), checked 26 December 2026). The two confirmation emails are the only ones that send by themselves.
- Anyone who gets the code can pass it on.
