# Contact page

The contact page (`/contact`) gives visitors two ways to reach StratEdge: call
an office from a rotary phone dial, or send a message through the form. The
page is prerendered; only sending the form talks to the server.

## Sections

| Section | Component | What it does |
| --- | --- | --- |
| Hero | `ContactHero` | Heading, intro, email, and a working rotary dial hanging from a cord |
| Form | `ContactSection` | The message written as a letter with blanks; flips over once sent |

## Files

```
app/contact/
  page.tsx                          route: metadata and the two sections
  _components/
    ContactHero.tsx                 hero, the dial and the office buttons
    ContactSection.tsx              the letter form and the "sent" card
  _hooks/
    useRotaryDial.ts                dragging, the finger stop, spring back, dialled digits
    useSway.ts                      the dial leans away from the mouse
  _services/
    contact.service.ts              metadata, hero content, cord drawing, form subjects
    contactForm.service.ts          blank labels and hints, empty form, error mapping
  _types/contact.types.ts           page types
  _styles/contact.css               all page styles
```

Shared code it uses:

- `services/contactDetails.service.ts`: office phone numbers and the email.
  The footer reads the same file.
- `services/serviceItems.service.ts`: service names for the subject chips.
- `lib/contactForm.schema.ts`: form validation, shared with the API route.
- `app/api/contact/route.ts`: emails the message through Resend.
- `hooks/usePrefersReducedMotion.ts`.

## Where the content comes from

- **Offices and email:** `services/contactDetails.service.ts`. Change a
  number there and both the dial and the footer update. The digits to dial
  are worked out from the label (the part after the country code), so keep
  labels in the form `+91 78456 98242`.
- **Heading and intro:** `getContactHero()` in `contact.service.ts`. The
  intro is the live page's description.
- **Subject chips:** every service title, from `getContactTopics()`.
- **Form wording:** the sentence in `ContactSection.tsx`; blank labels and
  hints in `contactForm.service.ts`. These were written for this design.

## The rotary dial

- It drops in on its cord when the page opens, settles, and then stays still.
  It only turns when the visitor turns it.
- **Office buttons** (Coimbatore, Bangalore, UAE) show that office's number
  in the middle with a "Call …" button (`tel:` link).
- **Dialling by hand:** put a finger or the mouse in a hole and drag it
  clockwise to the metal stop. The wheel only turns clockwise and stops at
  the finger stop. Let go and it springs back. A digit counts only if it
  reached the stop.
- The middle shows the dialled digits. When they match an office it offers
  "Call …"; if they can't be one of ours it says so, with a Clear link.
  Dialling after a full number starts a new one.
- **Keyboard:** each hole is a button. Tab to it and press Enter to dial it.

## The form

- Each blank has a screen-reader label and an on-screen hint. Blanks grow
  with their text.
- Tapping a subject chip fills the subject; visitors can still type their
  own.
- The band along the top of the card fills as fields are completed, and
  "N of 5 filled in" sits next to the button.
- Validation runs in the browser with the shared zod schema, and again on
  the server. Errors show under the line they belong to.
- After a successful send the card turns over to "Thanks — we'll get back to
  you soon." and "Send another message" turns it back.
- Sending needs `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `CONTACT_TO_EMAIL`.

## Values that must change together

| If you change | Also change |
| --- | --- |
| `STOP_DEG` in `useRotaryDial.ts` | the `.ct-dial__stop` rotation in `contact.css` |
| `holeAngle` in `useRotaryDial.ts` | the `--a` formula on `.ct-dial__hole` in `contact.css` |
| `CORD_HEIGHT` in `contact.service.ts` | nothing else; the SVG viewBox uses it |

## Rules to keep

- Animate only `transform` and `opacity`. The drop, the sway and the card
  flip are off when the visitor prefers reduced motion.
- One `h1` ("Have any questions?"); the form title is an `h2`.
- `pnpm build` must list `/contact` as static (○). `/api/contact` is the only
  dynamic route allowed on the site.

## Checking a change

1. `pnpm lint` and `pnpm build`.
2. `pnpm dev`, open `/contact` at desktop and phone widths.
3. Drag a few numbers to the stop, and let one go early: it should not count.
4. Press each office button and check the number and the Call link.
5. Submit the empty form to see the errors. Send a real test message only
   when the Resend keys are set, since it emails the team.
