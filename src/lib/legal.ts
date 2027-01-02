// The text of the privacy, terms and support pages. [words](address) becomes a link.
export const COMPANY = 'Wolff Software'
// From vergio.ai and Ricky.
const BUSINESS = `${COMPANY} is a trade name of Ricky Wolff, Duinmeer 92, 3994 HB Houten, the Netherlands, registered with the Dutch Chamber of Commerce (KvK) under number 42111844.`
export const CONTACT_EMAIL = 'ricky.wolff@vergio.ai'

const EMAIL = `[${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL})`
const APP = '[app.foodandfamily.app](https://app.foodandfamily.app)'
const UPDATED = 'December 31, 2026'

export interface TextPageCopy {
  title: string
  updated?: string
  intro: string
  /** A string is a paragraph, a list of strings is a bulleted list. */
  sections: { title: string; body: (string | string[])[] }[]
}

export const PRIVACY: TextPageCopy = {
  title: 'Privacy Policy',
  updated: 'January 1, 2027',
  intro: `Food & Family is made by ${COMPANY} ("we"). We decide how your data is used and are responsible for it. This page says what we keep, why, who else handles it and what you can do about it. It covers the app at ${APP}, the same app from the App Store and Google Play, this website, and the connection with Claude and ChatGPT.`,
  sections: [
    {
      title: '1. What we collect',
      body: [
        [
          'Your account: your email address, your name and profile photo if you sign in with Google or Apple or add them yourself, and your language and settings.',
          'What you add: recipes, photos, notes, ratings, meal plans, templates, cooking days, what you cooked and shopping lists.',
          'What you eat, if you fill it in: allergies, diets and goals. This can say something about your health, so it is always optional.',
          'Your household: who is in it, and the people you add who do not use the app, with a name, an age, their portion and what they do not eat.',
          'Feedback you send us, with the kind of screen you sent it from.',
          'Your plan, if you buy Plus: what you bought, its status and its dates. We never see or keep your full card number.',
          'Technical data: IP address, type of device and browser, pages visited, speed, errors, and how often AI features are used.',
          'If you come to us through a creator: which creator, and which of their weeks or recipes you added. We learn this from the link you opened or the code you typed, without a cookie.',
          'If you turn on timer alerts: the address your browser gives us to send them to.',
        ],
      ],
    },
    {
      title: '2. Why we use it',
      body: [
        [
          'To give you the app: saving, planning, shopping, cooking and sharing with your household. We need this to keep our agreement with you.',
          'To warn you about allergies and leave out recipes that do not suit someone. We do this only because you chose to fill it in, and you can remove it at any time.',
          'To handle payments and keep the records the law asks for.',
          'To show creators how many people they brought to the app and how many of them took Plus, and to work out what we pay those creators. They see totals only, never who you are. This is our legitimate interest.',
          'To keep the app safe, fix errors, prevent misuse and make the app better. This is our legitimate interest.',
          'To answer you when you contact us.',
          'To see how people use this website, with Google Analytics. We do this only if you accept cookies or choose only statistics, and you can change your mind at any time.',
          'To show you ads for Food & Family on other websites and apps, and to learn the age groups, gender and interests of our visitors, with the advertising features of Google Analytics. We do this only if you accept cookies, not if you decline or choose only statistics.',
        ],
        'We do not sell your data, show ads in the app, or use your recipes and plans to train AI models.',
      ],
    },
    {
      title: '3. AI features',
      body: [
        'Some features send content to an AI company to get a result back:',
        [
          'OpenAI reads recipes you import from a link, photo or text, writes recipes you ask for, and works out tags, nutrition and cooking plans.',
          'Google Gemini reads YouTube videos you import and makes recipe photos.',
        ],
        'They receive the recipe, photo, link or request itself. We do not send your name, email address, allergies, or the names and ages of people in your household along with it, so please leave personal details out of what you type or photograph.',
        'Under the terms we use, neither company trains its models on this content. They can keep it for a limited time to detect misuse: up to 30 days at OpenAI, and a limited period at Google.',
      ],
    },
    {
      title: '4. Connecting Claude or ChatGPT',
      body: [
        "If you connect Claude, ChatGPT or another assistant, it can read and change your recipes, meal plans, templates and shopping lists, and those of your household. That includes favorites, ratings, when a recipe was cooked and who cooks on which day. It can also turn on a public link to a recipe or template. It sees the names of household members who can cook and how many portions your household needs. We share only what is needed to answer the assistant's request.",
        'It does not get your list of allergies, and it cannot manage household members, your account or payments. A week that it asks us to suggest does take allergies and diets into account.',
        'We receive the requests the assistant makes, not the rest of your conversation. What the assistant does with the answers falls under the privacy policy of the company behind it.',
        'You choose whether to connect, and you can disconnect at any time in the app, under Profile.',
      ],
    },
    {
      title: '5. Who can see your data',
      body: [
        [
          'Your household sees the recipes you share with it, the shared meal plan and shopping list, your name and photo, and your allergies and diet. Private recipes stay private.',
          'Anyone with a link you share can see that one recipe or template, until you stop sharing it.',
          'Companies that work for us handle data only to provide their service: Supabase (database, sign-in and photo storage), Vercel (hosting and visitor statistics), OpenAI and Google (AI features), Resend (the emails we send you) and Stripe (payments).',
          'Google also counts visits to this website with Google Analytics, but only if you accept cookies or choose only statistics. If you accept, Google can also use those visits for its advertising features.',
          'For ads, Google also decides for itself how it uses this data, under [its own privacy policy](https://policies.google.com/privacy).',
          'Resend receives your email address only to send you your sign-in code and messages about your plan. Google handles your sign-in if you choose Google, and Apple if you choose Apple. If you get the app from the App Store or Google Play, Apple or Google handles that download under its own privacy policy. The maker of your browser delivers timer alerts.',
          'Stripe may sell Plus to you in its own name. In that case, the checkout says so and Stripe is responsible for the payment data it collects. If you buy Plus in the App Store, Apple handles the payment and tells us only what you bought and until when it runs.',
          'We share data with authorities only when the law requires it.',
        ],
      ],
    },
    {
      title: '6. Where it is kept',
      body: [
        'Our database is in Ireland, in the European Union. Some of the companies above also handle data in other countries, including the United States. Where the law asks for it, this happens under approved safeguards, such as the standard contracts of the European Commission.',
      ],
    },
    {
      title: '7. How long we keep it',
      body: [
        [
          'We keep your data for as long as you have an account.',
          'When you delete your account, your profile, private recipes, allergies and settings are removed from the app right away. Copies in backups are removed within 30 days.',
          'What you shared with a household stays with that household: recipes, planned meals and the shopping list. If nobody else is in it, everything is deleted.',
          'Payment records are kept for as long as tax law requires.',
          'Google Analytics keeps the details of a visit for 14 months at most, and the random number that recognizes your browser for up to 14 months after your last visit. After that, only totals are left.',
          'If you accept cookies on this website, you stay in an audience for ads for six months at most.',
        ],
      ],
    },
    {
      title: '8. Your choices and rights',
      body: [
        [
          'Change or remove your details, allergies and diet in the app, under Profile.',
          'Delete your account in the app, under Profile.',
          'Change your cookie choice with Cookies at the bottom of every page of this website. That does not change what we did before.',
          'Ask us for a copy of your data, to correct or delete it, to limit how we use it, or object to how we use it.',
        ],
        `Email ${EMAIL} and we will answer within one month. If you are not happy with our answer, you can complain to the privacy authority in your country. In the Netherlands, that is the Autoriteit Persoonsgegevens.`,
      ],
    },
    {
      title: '9. Children',
      body: [
        'You need to be 18 or older to have an account. An adult can add a child to the household with a name and an age, so that portions and cooking tips fit. A nickname works just as well. We use this only inside your household, never send it to AI companies or assistants, and you can remove it at any time.',
      ],
    },
    {
      title: '10. Cookies',
      body: [
        'The app uses cookies to sign you in and keep you signed in, and keeps some data on your device so that it is fast and works without a connection. ' +
          'This website only places cookies if you accept them.',
        'We count visits and measure speed with Vercel, without cookies and without following you to other websites.',
        'If you accept cookies on this website, we use Google Analytics for two things: statistics and personal ads. You can also choose only statistics. For statistics, it places cookies whose names start with _ga, which stay for up to six months. They tell us which pages and buttons people use and how they found us. Google handles this data for us, also in the United States.',
        'For personal ads, which we leave out if you choose only statistics, we use the advertising features of Google Analytics: Google signals, reports about age groups, gender and interests, and audiences for ads. Google then combines our cookies with its own advertising cookies and, if you allow that in your Google account, with what it knows from that account. This lets Google show you personal ads for Food & Family on other websites and apps. We only see totals, not who you are. [How Google uses this data](https://business.safety.google/privacy/).',
        'We never send Google the foods you pick in our kitchen guide, and nothing from the app, such as your allergies, diet, recipes or plans.',
        'If you decline, nothing from Google Analytics is loaded and the website works just the same. We remember your answer on your device for six months. If you accept or choose only statistics, Google Analytics also records which choice you made and when. You can change it at any time with Cookies at the bottom of every page. If you decline or choose only statistics later, we remove our cookies that no longer fit. Google\'s own advertising cookies are managed in your browser or in Google\'s ad settings. You can also turn off personalized ads in [Google\'s ad settings](https://myadcenter.google.com) or block Google Analytics everywhere with [its browser add-on](https://tools.google.com/dlpage/gaoptout).',
      ],
    },
    {
      title: '11. Changes and contact',
      body: [
        'If we change this policy, we change the date at the top. If a change matters to you, we tell you in the app first.',
        `Questions? Email us at ${EMAIL}.`,
        BUSINESS,
      ],
    },
  ],
}

export const TERMS: TextPageCopy = {
  title: 'Terms of Service',
  updated: UPDATED,
  intro: `These terms are the agreement between you and ${COMPANY} ("we") about using Food & Family: the app at ${APP}, this website, and the connection with assistants such as Claude and ChatGPT. By using Food & Family, you agree to them.`,
  sections: [
    {
      title: '1. Your account',
      body: [
        'You need to be 18 or older and sign in with your own Google account or email address. You are responsible for what happens in your account, so keep it safe and tell us if you think someone else is using it.',
      ],
    },
    {
      title: '2. Your household',
      body: [
        'Members of a household can see and change what is shared in it. Only invite people you trust. If you add details about someone else, such as a child or a partner, make sure you are allowed to.',
        'When you leave a household or delete your account, what you shared stays with the household.',
      ],
    },
    {
      title: '3. Your recipes and other content',
      body: [
        'What you add stays yours. You allow us to store it, show it and process it, only to make Food & Family work for you and the people you share it with.',
        'Only add content you are allowed to use. Recipes and photos from websites, books and videos can belong to someone else: saving one for your own household is something different from publishing it. Anyone with a link you share can see that recipe or template and add their own copy, and those copies stay when you stop sharing.',
      ],
    },
    {
      title: '4. AI, allergies and food safety',
      body: [
        'AI helps to import and write recipes, make photos, estimate nutrition and plan cooking. It can be wrong. Photos made by AI show an impression of the dish.',
        'Allergy warnings, nutrition values, portions and tips for children are a help and not medical advice. They can miss something. Always check the ingredients and labels yourself, make sure food is cooked and stored safely, and ask a doctor or dietitian about allergies, health or feeding a small child.',
      ],
    },
    {
      title: '5. Claude, ChatGPT and other assistants',
      body: [
        'If you connect an assistant, it can read and change your recipes, plans and shopping lists for you. Check what it is about to change before you approve it. The assistant is a service of another company, with its own terms. You can disconnect it in the app, under Profile.',
      ],
    },
    {
      title: '6. Free and Plus',
      body: [
        'Food & Family is free to use. Some smart features have a limit in the free version, which [our pricing page](/pricing) explains. Food & Family Plus is a paid plan without those limits, for you and everyone in your household.',
        [
          'Your first 30 days include everything, without a card, and do not turn into a paid plan by themselves. If you choose Plus before they are over, you keep the days that are left.',
          'You see the price, and any tax, before you pay. You pay per month or per year.',
          'Plus renews by itself at the end of each month or year, until you cancel. A discount for the first year counts once: after that you pay the normal price, which you see before you buy.',
          'You can cancel at any time in the app. Plus then stays on until the end of the time you paid for.',
          'If you delete your account, Plus stops right away. Only a plan from the App Store goes on until you cancel it at Apple.',
        ],
        `You can change your mind within 14 days after the day you bought Plus, without giving a reason, and get back everything you paid. In the app, open Plus in your profile, tap "Withdraw from this purchase" and confirm. We email you that we received it. You can also email ${EMAIL}. Plus then stops right away, and we send the money back to the way you paid, within 14 days.`,
        'After those 14 days, we do not give money back for time you did not use, unless the law or section 8 says we must.',
        'If you buy Plus in the App Store, Apple sells it to you. You then cancel it in the settings of your Apple account, and ask Apple for your money back at [reportaproblem.apple.com](https://reportaproblem.apple.com).',
        'We can change the price of Plus, for example when our costs change. If you already have Plus, we tell you by email at least 30 days before. The new price starts when your plan renews, never during a month or year you already paid for, and you can cancel before then.',
        'Other payments go through Stripe. If Stripe sells Plus to you in its own name, the checkout says so, and its terms apply to the payment as well.',
      ],
    },
    {
      title: '7. Fair use',
      body: [
        'Please do not:',
        [
          'break the law, or add content that is harmful or that violates the rights of others;',
          "try to get into someone else's account or data, or get around limits or security;",
          'overload the app, copy it in bulk, or use it to build or sell a competing service.',
        ],
        'If someone does, we can limit or close their account. We tell you why, and give you a chance to respond first, unless it is urgent or the law does not allow it.',
      ],
    },
    {
      title: '8. Changes and availability',
      body: [
        'We keep improving Food & Family, so features can change or stop. We work hard to keep it running and your data safe, but cannot promise that it is always available or free of errors. Keep your own copy of anything you cannot afford to lose.',
        'If we stop with Food & Family, or make a change that is clearly worse for you, we tell you in time. If you pay for Plus, you can then cancel and get back what you paid for the time that is left.',
      ],
    },
    {
      title: '9. Our responsibility',
      body: [
        'As far as the law allows, we are not responsible for indirect damage, or for damage caused by relying on a recipe, warning or AI answer without checking it. Our total responsibility is limited to what you paid us in the 12 months before the damage, or 50 euros if that is more.',
        'Nothing in these terms limits our responsibility for intent, gross negligence, death or injury, or anything else that the law does not let us limit. Your rights as a consumer always stay in place.',
      ],
    },
    {
      title: '10. Ending the agreement',
      body: ['You can stop at any time by deleting your account in the app, under Profile. Our [Privacy Policy](/privacy) says what happens to your data.'],
    },
    {
      title: '11. Other rules',
      body: [
        'Dutch law applies. If you are a consumer, you also keep the protection of the law of the country where you live, and you can go to a court there.',
        'If we change these terms in a way that matters to you, we tell you in the app before the change starts. If you do not agree, you can stop using Food & Family.',
        `Questions? Email us at ${EMAIL}.`,
        BUSINESS,
      ],
    },
  ],
}

export const SUPPORT: TextPageCopy = {
  title: 'Support',
  intro: `Do you have a question, or does something not work? Email ${EMAIL}. It helps to say which phone or browser you use and what you tapped. Please do not send passwords or card details. In the app, you can also tap the speech bubble to send us an idea or a problem.`,
  sections: [
    {
      title: 'Connect Claude or ChatGPT',
      body: [
        'Once connected, you can ask Claude or ChatGPT to save a recipe, plan your week or add to your shopping list. You need a Food & Family account.',
        [
          "In Claude: open [our page in Claude's directory](https://claude.ai/directory/food-and-family), add it and press Connect. On a Team or Enterprise plan, an owner adds it first.",
          'In ChatGPT, on the web: go to Plugins, tap the plus button and Add custom MCP server, and paste https://app.foodandfamily.app/api/mcp as the address. ChatGPT only offers this on some paid plans. On Pro it can read your recipes and plans but not save, and on Business, Enterprise and Edu an admin may have to add it.',
          'Sign in to Food & Family and tap Allow.',
        ],
        'Then try: "Save this recipe to Food & Family", "What are we eating this week?" or "Add milk and eggs to our shopping list".',
      ],
    },
    {
      title: 'Disconnect an assistant',
      body: ['Go to your profile, open Claude and ChatGPT, and tap Disconnect. It loses access to your recipes and plans.'],
    },
    {
      title: 'I cannot sign in',
      body: ['You sign in with Google or with a code that we email you. Use the same email address as the first time, because another address starts an empty account. No code? Check your spam folder, or ask for a new one. If it still fails, close the page, open the app again and try once more, or email us.'],
    },
    {
      title: 'Invite someone to my household',
      body: ['Open your household and tap Invite someone. The link is for one person and works for 7 days. Only the owner can invite people. Someone can be in one household at a time.'],
    },
    {
      title: 'Stop sharing a recipe or template',
      body: ['Open the recipe or template, tap Share and then Stop sharing. The link stops working. Copies that people already added stay with them.'],
    },
    {
      title: 'Change or cancel Plus',
      body: ['If you pay for Plus, go to your profile, open Plus and tap Change or cancel. After cancelling, Plus stays on until the end of the time you paid for. If you bought Plus in the App Store, cancel it in the settings of your Apple account. For a question about a payment, email us.'],
    },
    {
      title: 'Get my money back for Plus',
      body: ['Within 14 days after the day you bought Plus, you get back everything you paid. Go to your profile, open Plus, tap "Withdraw from this purchase" and confirm. You get an email, and the money usually arrives in 5 to 10 days. If you bought Plus in the App Store, ask Apple at [reportaproblem.apple.com](https://reportaproblem.apple.com).'],
    },
    {
      title: 'Delete my account',
      body: [
        'Go to your profile and tap Delete account. Your profile and private recipes are gone for good. What you shared with your household stays with the others. If you pay for Plus, it stops right away. If you bought it in the App Store, cancel it in the settings of your Apple account as well.',
        'If you cannot get into the app, email us from the address you sign in with and we will do it for you.',
      ],
    },
    {
      title: 'Privacy and terms',
      body: ['Read our [Privacy Policy](/privacy) and [Terms of Service](/terms).', `Food & Family is made by ${COMPANY}. ${BUSINESS}`],
    },
  ],
}
