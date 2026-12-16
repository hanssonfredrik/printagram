import type { GuideKey } from '@/seo/routes';
import type { Faq, Feature } from '@/seo/text';

/**
 * Guide pages (/guides/...): long-form how-tos. Facts must match the product. Text may contain
 * `[text](pageKey)` links to other public pages, and `{price}` for the PDF price.
 */

export interface GuideSection {
  title: string;
  paragraphs?: string[];
  /** Numbered steps. */
  steps?: { title: string; text: string }[];
  /** A bullet with `when` only shows while that feature flag is on (or off). */
  bullets?: (string | { text: string; when: Feature })[];
  /** A comparison table: the first column is the row label. */
  table?: { caption: string; head: string[]; rows: string[][]; note?: string };
  /** Renders the Instagram export steps from exportFlow.guide.steps (one source for both). */
  exportSteps?: 'mobile' | 'desktop';
}

export interface Guide {
  /** H1 and page title. */
  title: string;
  /** Meta description and the card text on the guides index. */
  description: string;
  /** The answer in two or three sentences, right under the H1. */
  lead: string;
  sections: GuideSection[];
  faq: Faq[];
  /** The first N sections are the steps of a how-to: adds HowTo markup (seo/jsonld.ts). */
  howToSteps?: number;
}

export interface GuidesMessages {
  index: { title: string; lead: string; read: string; updated: (date: string) => string };
  breadcrumb: string;
  breadcrumbLabel: string;
  updated: (date: string) => string;
  faqTitle: string;
  related: string;
  cta: { title: string; text: string; button: string };
  items: Record<GuideKey, Guide>;
}

export const guides: GuidesMessages = {
  index: {
    title: 'Photo book guides',
    lead: 'How to turn your Instagram into a photo book, from getting the photos out of Instagram to holding the printed book.',
    read: 'Read the guide',
    updated: (date) => `Updated ${date}`,
  },
  breadcrumb: 'Guides',
  breadcrumbLabel: 'Breadcrumb',
  updated: (date) => `Updated ${date}`,
  faqTitle: 'Questions',
  related: 'More guides',
  cta: {
    title: 'Ready to make yours?',
    text: 'Bring in your photos, pick the ones you want and preview every page before you pay.',
    button: 'Start your book',
  },
  items: {
    guideInstagramBook: {
      title: 'How to make an Instagram photo book with captions',
      description:
        'Make a photo book from your Instagram posts, with captions and dates: get the photos out, pick the posts, adjust the layout and download a print-ready PDF.',
      lead: 'To make a photo book from Instagram you need three things: your photos out of Instagram, a way to choose the posts, and a layout that prints well. With Inbunden you upload your Instagram export, tick the posts you want and download a print-ready PDF for {price}, with your captions and dates under the photos if you like. Making the book takes under an hour. Instagram needs a few hours to a couple of days to prepare the export first.',
      howToSteps: 5,
      sections: [
        {
          title: 'Step 1: Get your photos out of Instagram',
          paragraphs: [
            'Instagram has no "print a book" button, so the photos have to come out first. Neither way below asks for your Instagram password:',
          ],
          bullets: [
            'Data export: ask Instagram for a copy of your posts and upload the ZIP it emails you. It works for every account, private ones included, and it is the only route that brings your captions and the real posting dates. Instagram needs a few hours to a couple of days to prepare it. [How to download your Instagram data](guideInstagramExport) shows every step.',
            {
              text: 'Google Photos: ask Instagram to send a copy of your posts to Google Photos, then pick them in Google’s own picker. It is quicker, but captions stay behind. See [the Google Photos guide](guideGooglePhotos).',
              when: 'googlePhotos',
            },
            {
              text: 'Connecting your Instagram account directly is coming soon. We’re waiting for Instagram to approve Inbunden.',
              when: 'noConnect',
            },
            {
              text: 'Connect Instagram: sign in on Instagram’s own page and your posts show up straight away. This needs a Creator or Business account.',
              when: 'connect',
            },
          ],
        },
        {
          title: 'Step 2: Choose the posts',
          paragraphs: [
            'A book works best with a theme: [a year](guideYearBook), a trip, a child’s first year. Inbunden groups your posts by month and year, so you can tick whole periods at once or pick single photos. Carousel posts come with every photo in them.',
            'A book holds up to 999 photos. The PDF has no minimum or maximum page count, and the price stays the same whatever the number of pages.',
          ],
        },
        {
          title: 'Step 3: Check the layout and adjust it',
          paragraphs: [
            'Inbunden lays out the pages for you in date order, with one to four photos per page, full-bleed or framed. Then you can change anything:',
          ],
          bullets: [
            'the layout of each page: one, two, three or four photos, or full-bleed',
            'the order, by dragging photos between pages',
            'text pages for a title, a date or a few words',
            'the cover photo, the title and the format: square (21 × 21 cm) or portrait (21 × 28 cm)',
            'captions and dates under the photos, on or off',
          ],
        },
        {
          title: 'Step 4: Download the print-ready PDF',
          paragraphs: [
            'The preview is exactly what prints. When you are happy, you pay {price} once and download a high-resolution PDF. Every page has 4 mm of bleed and a trim box. Your photos are embedded as the original files, never re-compressed, and the colour is tagged as sRGB, so a print shop can print the file as it is.',
            'Instagram stores photos at up to 1080 pixels wide. That looks good when a photo takes half or a quarter of a page, but can look soft across a full page. The preview warns you about any photo that is too small for its spot, before you pay.',
          ],
        },
        {
          title: 'Step 5: Print it',
          paragraphs: [
            'Take the PDF to any print shop or online book printer that accepts PDF files. The guide to [printing a photo book from a PDF](guidePrint) names printers and lists the settings to ask for. Printed books from Inbunden are coming soon.',
          ],
        },
        {
          title: 'A worked example: a year in 120 photos',
          paragraphs: [
            'Say you posted 120 photos last year. You request the export on a Sunday evening and the email from Instagram arrives the next morning. You upload the ZIP, tick the twelve months and untick a dozen photos that don’t belong in a book.',
            'Inbunden lays the rest out in date order. With one to four photos per page that comes to roughly 40 to 60 pages. You make the best photo of each season a full page, add a text page with the year after the cover and turn captions on. Half an hour later you pay {price} and download the PDF. A 300-photo year would have cost the same.',
          ],
        },
        {
          title: 'With captions, or without',
          paragraphs: [
            'Captions are what make an Instagram book different from a pile of photos: they say who was there and what you were thinking. The data export carries the caption and date of every post, and Inbunden can print them under the photos. One switch turns them on or off for the whole book, so you can compare both versions in the preview before you decide.',
            'A caption gets up to two lines under its photo, and longer ones are cut off there. Hashtags come along as you wrote them, so read through the preview if you tag a lot.',
          ],
        },
        {
          title: 'No app to install',
          paragraphs: [
            'Inbunden runs in the browser, on a phone or a computer. You can request the export in the Instagram app, download the ZIP on a computer and build the book there. If you start on one device and want to finish on another, ask for a return link by email and carry on where you left off.',
          ],
        },
        {
          title: 'If something goes wrong',
          bullets: [
            'The export came as HTML, or has no posts in it: the format has to be JSON and Posts has to be ticked. [Instagram export problems and how to fix them](guideExportProblems) goes through each case.',
            'The email from Instagram never came: look under Available downloads in Export your information, and in your spam folder.',
            'A photo looks soft in the preview: give it a smaller spot, for example a page with two or four photos.',
            'The order is wrong: drag the photos or pages into place. The export keeps the posting dates, so this mostly happens with photos picked from Google Photos.',
          ],
        },
        {
          title: 'What it costs',
          paragraphs: [
            'The PDF costs {price} per book, whatever the number of photos or pages, with no subscription. Printing is paid to the printer you choose and depends on size, page count and binding. [Pricing](pricing) has the details, and [the comparison](guideCompare) shows what other Instagram photo book services charge.',
          ],
        },
      ],
      faq: [
        {
          q: 'Can I make a photo book from a private Instagram account?',
          a: 'Yes. Inbunden works with private accounts, and you don’t have to make yours public. You download your own posts with Instagram’s data export and upload the file.',
        },
        {
          q: 'Can I print my Instagram photos with captions?',
          a: 'Yes. Upload the Instagram data export and turn captions on. Each caption prints under its photo, with the date if you want it.',
        },
        {
          q: 'Do I need a Creator or Business account?',
          a: 'No. The data export works for personal accounts too. Services that connect straight to Instagram need a Creator or Business account, because Instagram no longer lets apps read personal accounts. See [why Instagram import stopped working](guideImportStopped).',
        },
        {
          q: 'How long does it take to make a photo book from Instagram?',
          a: 'The book itself takes under an hour. Before that Instagram needs a few hours, sometimes a day or two, to prepare your export.',
        },
        {
          q: 'How many photos can the book have?',
          a: 'Up to 999 photos in one book. The price of the PDF is the same for 30 photos or 900.',
        },
        {
          q: 'Do videos work?',
          a: 'A book is printed, so Inbunden uses your photos. Videos and Reels are left out of the book.',
        },
        {
          q: 'Can I make a book from someone else’s Instagram?',
          a: 'Only if they request the export from their own account and send you the ZIP. Instagram only lets you download your own posts.',
        },
      ],
    },
    guideInstagramExport: {
      title: 'Download all your Instagram photos and posts',
      description:
        'Step by step: request a copy of your Instagram posts in Accounts Center, choose the right format and quality, and download the ZIP Instagram emails you.',
      lead: 'You can download everything you have posted on Instagram from Accounts Center → Your information and permissions → Export your information. Choose Posts, All time, JSON and the highest media quality. Instagram then emails you a download link, usually within a few hours. The link works for four days. Inbunden reads that ZIP as it is and turns your posts into a photo book.',
      sections: [
        {
          title: 'Before you start',
          bullets: [
            'It works for every account: personal, private, Creator and Business.',
            'Instagram may ask for your password to confirm the request. You type it in Instagram, never on Inbunden.',
            'Choose Posts only. The file gets much smaller, and your posts are all Inbunden needs.',
          ],
        },
        { title: 'On your phone (Instagram app)', exportSteps: 'mobile' },
        { title: 'On a computer (instagram.com)', exportSteps: 'desktop' },
        {
          title: 'Why JSON and the highest quality?',
          paragraphs: [
            'JSON keeps the dates, captions and carousel order in a form software can read reliably. HTML is meant for reading in a browser. The highest media quality gives you the largest copies Instagram has kept, which is what you want in print.',
          ],
        },
        {
          title: 'What happens next',
          paragraphs: [
            'Instagram prepares the file and emails you when it is ready. That usually takes a few hours, sometimes a day or two, and officially it can take up to 30 days. The download link only works for four days, so download the ZIP as soon as the email arrives. No email? Check your spam folder, or look under Available downloads in Export your information.',
            'Then upload the ZIP to Inbunden without unpacking it. Inbunden reads the posts straight from the file and shows them grouped by month.',
            'Wrong format, no posts or a link that has expired? See [Instagram export problems and how to fix them](guideExportProblems).',
            'Want prints rather than a book? See [printing Instagram photos](guidePrintPhotos). Want everything in one file? See [Instagram to PDF](guideInstagramPdf).',
          ],
        },
      ],
      faq: [
        {
          q: 'Can I download all my Instagram photos at once?',
          a: 'Yes. Export your information in Accounts Center gives you every photo you have posted in one ZIP, with captions and dates. Choose Posts, All time, JSON and the highest media quality.',
        },
        {
          q: 'Why is my Instagram export not working?',
          a: 'Most often the format was HTML instead of JSON, Posts was not ticked, or the download link had expired after four days. [Instagram export problems and how to fix them](guideExportProblems) goes through each case.',
        },
        {
          q: 'How long does the Instagram data export take?',
          a: 'Usually a few hours, sometimes a day or two. Instagram says it can take up to 30 days.',
        },
        {
          q: 'Does the export include likes?',
          a: 'No. You get the photos, the caption and the date of every post, but not how many likes each post got. The likes in the export are the ones you gave to other people.',
        },
        {
          q: 'How big is the ZIP?',
          a: 'It depends on how much you have posted. With Posts only it is often a few hundred megabytes to a few gigabytes. Inbunden accepts exports up to 8 GB.',
        },
        {
          q: 'Is it safe to upload my export?',
          a: 'Inbunden reads only the posts in the file. Your photos are kept for 3 months so you can make more books, and you can delete them at any time.',
        },
      ],
    },
    guideGooglePhotos: {
      title: 'Google Photos photo book: prices and alternatives',
      description:
        'What Google’s own photo books cost, their sizes and which countries can order, and how to turn photos in Google Photos into a print-ready PDF instead.',
      lead: 'Google Photos sells its own photo books: a 7-inch softcover or a 9-inch hardcover with 20 to 140 pages, ordered in the Print store and shipped to 30 countries. Google shows the price when you start an order. If you want more pages, another size or a file you can print anywhere, pick the photos in Google’s picker and let Inbunden lay them out as a print-ready PDF for {price}.',
      sections: [
        {
          title: 'Google’s own photo books: sizes, pages and price',
          table: {
            caption: 'Google Photos photo books, checked 18 November 2026',
            head: ['', 'Softcover', 'Hardcover'],
            rows: [
              ['Size', '7 inches square (about 18 cm)', '9 inches square (about 23 cm)'],
              ['Pages', '20 to 140', '20 to 140'],
              ['Title on the spine', 'Only above 48 pages', 'Yes'],
              [
                'Price',
                'Shown when you start an order. Google has said softcovers start at $9.99',
                'Shown when you start an order',
              ],
            ],
            note: 'Sizes and page counts are from [Google’s help page](https://support.google.com/photos/answer/9079710) on 18 November 2026. The help page says "Pricing varies" and lists no prices, so the softcover figure is from a Google blog post from 2021 and may have changed.',
          },
        },
        {
          title: 'Where you can order, and how long it takes',
          paragraphs: [
            'Google’s help page lists 30 countries: the United States, Canada, the United Kingdom and 27 EU countries, Sweden, Denmark and Finland among them. Norway and Iceland are not on the list. Books ordered in the US or Canada only ship within that country.',
            'Printing takes 2 to 4 business days. Shipping then takes 9 to 11 business days with Economy or 4 to 7 with Priority, and Google does not guarantee the dates. You can cancel within two hours of ordering.',
          ],
        },
        {
          title: 'How to order one, and where drafts go',
          paragraphs: [
            'A book you have started is saved as a draft when you tap Done. Drafts and past orders are listed in the Print store. A draft you have not edited for 90 days is deleted automatically.',
          ],
          steps: [
            {
              title: 'Open the Print store',
              text: 'On the web: photos.google.com, then Print store and Photo books. In the Android app: Create, then Photo books, prints and more.',
            },
            {
              title: 'Pick at least 20 photos',
              text: 'Choose Make a photo book and tick the photos, or start from an album.',
            },
            {
              title: 'Choose size and cover, then check out',
              text: 'Pick softcover or hardcover, confirm the address and the shipping, and pay with Google Pay or a card. The price appears here.',
            },
          ],
        },
        {
          title: 'When a PDF from Inbunden suits you better',
          bullets: [
            'You want more than 140 pages in one book. An Inbunden book holds up to 999 photos and any number of pages.',
            'You want a larger book: 21 × 21 cm or 21 × 28 cm, printed on the paper and with the binding you choose.',
            'You live where Google does not ship photo books.',
            'You want your Instagram posts in date order with captions under the photos. Use the [Instagram export](guideInstagramExport) for that.',
            'You want the file before you print. Google lets you download a PDF of a book only after you have ordered it.',
          ],
        },
        {
          title: 'Two ways photos end up in Google Photos',
          paragraphs: [
            'Most people already have Google Photos backing up their phone. Those are the originals: full size, with the day the photo was taken. They print sharper than anything downloaded from Instagram.',
            'Instagram can also copy your posts to Google Photos. Meta’s transfer tool sends the posted versions (up to 1080 pixels wide) into an album called Data Transfer. That is the route to take when the photos you want are only on Instagram, or when you want the posts exactly as you published them.',
          ],
        },
        {
          title: 'Send your Instagram posts to Google Photos',
          paragraphs: [
            'This happens inside Instagram, not in Inbunden. It takes two minutes to start, and Instagram copies in the background. It works for every account, private ones too.',
          ],
          steps: [
            {
              title: 'Open Accounts Center',
              text: 'In the Instagram app: profile → menu (☰) → Settings and activity → Accounts Center → Your information and permissions.',
            },
            {
              title: 'Transfer a copy of your information',
              text: 'Tap Transfer a copy of your information (older versions: Download or transfer information → Transfer to a destination). Pick your Instagram profile.',
            },
            {
              title: 'Choose Google Photos',
              text: 'Choose Posts, all of them or a date range, then Google Photos as the destination. Sign in to Google when asked and allow the transfer.',
            },
            {
              title: 'Wait for Instagram',
              text: 'Instagram copies your photos in the background, usually within an hour, sometimes longer. Google Photos shows them in a folder or album called Data Transfer.',
            },
          ],
        },
        {
          title: 'Pick the photos and make the book',
          bullets: [
            {
              text: 'In Inbunden, choose Via Google Photos and sign in with Google. You sign in on Google’s own page; Inbunden never sees your password.',
              when: 'googlePhotos',
            },
            {
              text: 'Google Photos opens in a new tab with its picker. Tick the photos you want (the Data Transfer album for Instagram posts, or anything else in your library) and tap Done. Google only shares the photos you tick.',
              when: 'googlePhotos',
            },
            {
              text: 'Inbunden copies your selection at full size, lays out the pages in date order and shows you every page. Change layouts, move photos, add text pages, pick a cover, then download the PDF for {price}.',
              when: 'googlePhotos',
            },
            {
              text: 'Inbunden’s access to Google Photos ends by itself within an hour. Your copied photos stay in your Inbunden library for 3 months so you can make more books.',
              when: 'googlePhotos',
            },
            {
              text: 'Inbunden’s Google Photos import is paused at the moment. Use the Instagram export instead: [how to download your Instagram data](guideInstagramExport).',
              when: 'noGooglePhotos',
            },
          ],
        },
        {
          title: 'What comes along, and what does not',
          bullets: [
            'The photos, at the size Google Photos has them. Phone backups are full size; Instagram transfers are up to 1080 pixels wide, fine for a half or quarter page, soft across a full page. The preview warns about any photo that is too small for its spot.',
            'Dates come from Google Photos. For Instagram transfers the date is often the day of the transfer, not the day you posted, so the automatic order can be off. You can drag pages and photos into the right order before you pay.',
            'Captions and like counts stay on Instagram. If you want captions under the photos, use the [Instagram export](guideInstagramExport) instead: it carries the caption and date of every post. Like counts are not in the export either.',
            'Videos are skipped. A book holds up to 999 photos.',
          ],
        },
        {
          title: 'Tips for a better book',
          bullets: [
            'Make an album in Google Photos first, for example “Book 2026”, and go through it on a big screen. Picking from an album in the picker is quicker than scrolling the whole library.',
            'Use Google’s search to find what you need: a year, a place, a person. Then pick from the results.',
            'If you have both the Instagram version and the original of a photo, pick the original. It prints sharper, and you keep the caption-free look either way.',
            'Theme beats quantity: [a year in review](guideYearBook), a trip, a child’s first year. Fifty good photos make a better book than three hundred.',
          ],
        },
        {
          title: 'Other ways to print from Google Photos',
          paragraphs: [
            'Besides Google’s own books, most photo book services accept photos uploaded from Google Photos or from your phone, and you build the book in their editor.',
            'Inbunden gives you a print-ready PDF: you choose where to print it, and the price is the same whatever the number of pages. The [printing guide](guidePrint) names printers that accept a PDF, and [the comparison](guideCompare) goes through the other services.',
          ],
        },
      ],
      faq: [
        {
          q: 'How much does a Google Photos photo book cost?',
          a: 'Google does not publish a price list. Its help page says pricing varies, and the price is shown when you start an order. Google has said softcover books start at $9.99. Checked 18 November 2026.',
        },
        {
          q: 'Can I get a Google photo book as a softcover?',
          a: 'Yes. The softcover is 7 inches square and the hardcover 9 inches square. Both take 20 to 140 pages.',
        },
        {
          q: 'Can I order a Google photo book in my country?',
          a: 'Google lists 30 countries: the US, Canada, the UK and 27 EU countries. Sweden, Denmark and Finland are included. Norway is not.',
        },
        {
          q: 'Where are my Google photo book drafts?',
          a: 'In the Print store in Google Photos, together with your past orders. A draft that is not edited for 90 days is deleted automatically.',
        },
        {
          q: 'Can I download a Google photo book as a PDF?',
          a: 'Only a book you have ordered: open it under Past orders in the Print store on a computer and choose Download PDF of book. For a PDF you can print anywhere without ordering from Google first, make the book with Inbunden.',
        },
        {
          q: 'Does Inbunden see my whole Google Photos library?',
          a: 'No. Google’s picker only shares the photos you tick. Inbunden cannot browse, search or list anything else, and its access ends by itself within an hour.',
        },
        {
          q: 'Do I need Google Photos to use Inbunden?',
          a: 'No. The Instagram export works for every account and brings captions and dates along. Google Photos is the quicker route when you already have the photos there or when you do not want to handle a ZIP file.',
        },
        {
          q: 'Why are the dates on my Instagram photos wrong?',
          a: 'When Instagram copies posts to Google Photos, the files often get the date of the transfer instead of the day you posted. Inbunden can only read the date Google Photos gives it. Drag the pages into the right order, or use the Instagram export, which keeps the original dates.',
        },
        {
          q: 'Does the transfer work for a private Instagram account?',
          a: 'Yes. You start the transfer inside your own Instagram account, so it works for private and personal accounts alike. Nothing changes on your account and nothing is posted.',
        },
        {
          q: 'How long does the transfer from Instagram take?',
          a: 'Usually under an hour, sometimes a few hours for large accounts. Look for the Data Transfer album in Google Photos. Sign in to Inbunden once the photos are there.',
        },
      ],
    },
    guidePrint: {
      title: 'Print a photo book from a PDF: where and how',
      description:
        'Where to print a photo book from your own PDF, what it costs at Blurb, Lulu and PrestoPhoto, what the printer needs to know and how to print it at home.',
      lead: 'You can print a photo book from a PDF at a book printer that accepts ready-made files, such as Blurb, Lulu or PrestoPhoto, or at a local digital print shop. An Inbunden PDF is ready to print as it is: every page is the finished size (210 × 210 mm or 210 × 280 mm) plus 4 mm of bleed, and the colour is tagged as sRGB. Tell the printer the trim size, that bleed is included, and which paper and binding you want.',
      sections: [
        {
          title: 'Printers that accept your own PDF',
          paragraphs: [
            'These printers say on their websites that they print books from a PDF you upload. Their sizes are in inches and none matches 210 mm exactly, so read the section on size below before you order.',
          ],
          table: {
            caption: 'Printing a photo book from your own PDF, checked 18 November 2026',
            head: ['Printer', 'Price', 'Closest sizes', 'File requirements'],
            rows: [
              [
                '[Blurb (PDF to Book)](https://www.blurb.com/pdf-to-book)',
                '7 × 7 in: softcover $17, hardcover $32. 8 × 10 in: softcover $24, hardcover $41. Extra pages cost more',
                '7 × 7 in (18 × 18 cm), 8 × 10 in (20 × 25 cm), 12 × 12 in',
                'An even number of pages',
              ],
              [
                '[Lulu](https://www.lulu.com/create/print-books)',
                '8.5 × 8.5 in hardcover from $14.76',
                '8.5 × 8.5 in (216 × 216 mm)',
                'The cover is a separate one-page PDF with back, spine and front. Bleed of 0.125 in',
              ],
              [
                '[PrestoPhoto](https://www.prestophoto.com/)',
                'A base price per book plus a price per page',
                '8 × 8, 8.5 × 8.5, 8.5 × 11 in and A4 portrait',
                'sRGB recommended, bleed of 1/8 in. The first page can be the cover',
              ],
            ],
            note: 'From each printer’s own website on 18 November 2026. Prices are per copy without shipping and change. Check the printer’s current file specification before you upload.',
          },
        },
        {
          title: 'Square 21 cm books in Europe',
          paragraphs: [
            '[Printhub](https://www.printhub.eu/own-books-square21-printing) in Poland lists 210 × 210 mm as a standard size, so the square Inbunden book does not have to be scaled there. It prints softcovers from 1 copy and hardcovers from 2, and delivers across Europe. It asks for a bleed of 2 mm and a cover made from its own template. Ask how they want the file, since the Inbunden PDF has 4 mm of bleed and the cover as its first page. Checked 16 December 2026. We have not printed a test copy there.',
          ],
        },
        {
          title: 'In Sweden',
          paragraphs: [
            'Fotoklok, Crimson and Solentro say they print photo books from your own PDF. Fotoklok asks for at least 3 copies and prices a 200 × 200 mm softcover at 239 kr with 28 pages, then 6 kr per page. Crimson and Solentro quote a price on request. Checked 18 November 2026. The Swedish version of this guide has the details.',
          ],
        },
        {
          title: 'Making the size fit',
          paragraphs: [
            'The pages in the PDF are 210 × 210 mm or 210 × 280 mm after trimming. Printers often work in 200 mm, inches or A4. There are three ways to deal with that:',
          ],
          bullets: [
            'Ask for a custom size. A digital print shop can often trim to 210 × 210 mm or 210 × 280 mm, and then the file prints at 100%.',
            'Scale the square book. A square page scales to any other square size without cropping: 95% gives 200 × 200 mm, and 8 × 8 inches is about 97%. Ask the printer to scale width and height by the same amount.',
            'The portrait book (210 × 280 mm) is as wide as A4, so a printer that prints A4 can trim the height. It does not fit 8 × 10 inches or 8.5 × 11 inches without cropping or white edges, so ask first.',
          ],
        },
        {
          title: 'What is in the PDF',
          bullets: [
            'One PDF page per book page, in reading order, with the cover as the first page.',
            'Trim size 210 × 210 mm (square) or 210 × 280 mm (portrait), plus 4 mm of bleed on every side. The trim box in the file marks where to cut.',
            'Photos embedded as the original files, never re-compressed. Text stays at least 10 mm inside the trim.',
            'Colour: RGB photos with an sRGB output intent, so the printer converts the colour predictably.',
          ],
        },
        {
          title: 'What to tell the print shop',
          steps: [
            {
              title: 'Trim size and bleed',
              text: '"Finished size 210 × 210 mm (or 210 × 280 mm), 4 mm bleed included, trim box set." If they scale the pages, ask them to scale width and height equally.',
            },
            {
              title: 'Colour',
              text: '"RGB with an sRGB output intent. Please convert to your printing profile." Most photo printers do this automatically.',
            },
            {
              title: 'Page count',
              text: 'Ask whether the page count has to be even or a multiple of 4. If so, add a text page or two in Inbunden before you download the PDF.',
            },
            {
              title: 'Binding',
              text: 'Stapled binding (saddle stitch) works for thin books, usually up to about 48 to 64 pages. Glued binding (perfect binding) suits thicker books. Lay-flat binding lets spreads open fully.',
            },
            {
              title: 'Paper',
              text: 'For photos, coated paper of around 150 to 200 g/m² is a good start. Silk or matte paper shows fewer reflections than gloss.',
            },
            {
              title: 'Cover',
              text: 'The cover is the first page of the PDF. For a hardcover with a printed wrap-around cover, many printers need a separate cover file with a spine, or have you build the cover in their own tool. Ask them what they need.',
            },
          ],
        },
        {
          title: 'Print the PDF at home as a booklet',
          paragraphs: [
            'A thin book can be printed at home if your printer prints on both sides. In Adobe Acrobat, choose Print and then Booklet under Page Sizing & Handling. The pages are then arranged so the sheets can be folded and stapled in the spine. On a Mac the print dialog may offer Print as Booklet if the printer prints two-sided.',
            'Home printers rarely print to the edge, so full-bleed photos get a white frame and the pages come out smaller than 21 cm. For a book you will keep, a print shop gives a far better result. Printed books from Inbunden are coming soon.',
            'Want loose prints instead of a book? See [printing Instagram photos](guidePrintPhotos). Not sure which service to use? See [photo book services compared](guideCompare).',
          ],
        },
      ],
      faq: [
        {
          q: 'Where can I print a photo book from a PDF?',
          a: 'Blurb, Lulu and PrestoPhoto say they print books from a PDF you upload, and so do Fotoklok, Crimson and Solentro in Sweden (checked 18 November 2026). A local digital print shop can do it too. Ask about size, page count and cover first.',
        },
        {
          q: 'What does it cost to print a photo book from a PDF?',
          a: 'On 18 November 2026 Blurb listed a 7 × 7 inch softcover at $17 and a hardcover at $32, with extra pages on top, and Lulu listed an 8.5 × 8.5 inch hardcover from $14.76. Shipping is extra.',
        },
        {
          q: 'Can I print the PDF at any print shop?',
          a: 'The PDF follows the usual print conventions (trim box, bleed, embedded photos, sRGB output intent), so printers that accept PDF files can print it. What differs is which sizes they offer and how they want the cover.',
        },
        {
          q: 'Can I print a PDF as a book at home?',
          a: 'Yes, as a stapled booklet if your printer prints two-sided. Use Booklet in Acrobat’s print dialog. The pages will have white edges and come out smaller than the PDF’s size.',
        },
        {
          q: 'Why are there white or cut-off edges?',
          a: 'Usually the pages were scaled to fit another size. Ask the printer to trim at the trim box. The 4 mm of bleed is meant to be cut off.',
        },
        {
          q: 'Will my Instagram photos be sharp in print?',
          a: 'Instagram stores photos at up to 1080 pixels wide. They look good at half or quarter page, but can look soft across a full page. The preview warns you about any photo that would print soft.',
        },
      ],
    },
    guideExportProblems: {
      title: 'Instagram export not working? How to fix it',
      description:
        'The Instagram data export came as HTML, has no posts, will not open or is too big? What each problem means and how to fix it in a few minutes.',
      lead: 'Most problems with the Instagram data export come from three settings: the format must be JSON, Posts must be ticked, and the ZIP must be downloaded within four days. If one of them was wrong, request a new export with the right settings. It only takes a couple of minutes to ask for.',
      sections: [
        {
          title: 'The export is in HTML format',
          paragraphs: [
            'Instagram offers two formats: HTML for reading in a browser and JSON for software. Inbunden needs JSON to read the dates, captions and the order of carousel photos. Request the export again and set Format to JSON. The steps are in [how to download your Instagram data](guideInstagramExport).',
          ],
        },
        {
          title: 'There are no posts in the export',
          paragraphs: [
            'The ZIP opened, but nothing was in it. That happens when Posts was not ticked. Under Customize information, untick everything and tick Posts under Your Instagram activity. Some versions of the app call it Media. Also check that you picked your Instagram profile and not only a Facebook account.',
          ],
        },
        {
          title: 'The file will not open',
          paragraphs: [
            'The download was probably cut short, or the link had already expired. The link in Instagram’s email works for four days. Download the ZIP again from the email, or from Available downloads under Export your information. If the link has expired, request a new export.',
          ],
        },
        {
          title: 'The export comes in several parts',
          paragraphs: [
            'Large accounts get the export split into several ZIP files. Download all of them and drop them on the upload page at the same time. Inbunden reads them as one export. Don’t unpack them first.',
          ],
        },
        {
          title: 'The file is too large',
          paragraphs: [
            'Inbunden takes exports up to 8 GB. If yours is bigger, request it again with a custom date range, for example one year at a time, or with a lower media quality. Choosing Posts only, instead of all your information, also makes the file much smaller.',
          ],
        },
        {
          title: 'The email never arrived',
          bullets: [
            'Check your spam folder and the email address Instagram showed when you started the export.',
            'Look under Available downloads in Export your information. The file appears there when it is ready.',
            'Wait a little longer. It usually takes a few hours, sometimes a day or two, and Instagram says it can take up to 30 days.',
          ],
        },
        {
          title: 'Some photos were skipped',
          paragraphs: [
            'Instagram exports normally contain JPEG and WebP files. If a photo uses another format, Inbunden skips that one photo and imports the rest. Videos and Reels are always left out, because a book is printed.',
          ],
        },
      ],
      faq: [
        {
          q: 'Should I choose HTML or JSON for the Instagram export?',
          a: 'JSON. It keeps the dates, captions and carousel order in a form software can read. HTML is only for looking at in a browser.',
        },
        {
          q: 'How long is the Instagram download link valid?',
          a: 'Four days. After that, request a new export.',
        },
        {
          q: 'Do I need to unzip the export before uploading it?',
          a: 'No. Upload the ZIP as it is. If there are several parts, drop them all at once.',
        },
      ],
    },
    guidePrintPhotos: {
      title: 'Print Instagram photos: sizes, formats and prices',
      description:
        'Which print size suits each Instagram format, how large the photos stay sharp, where to order square prints and when a book is the better choice.',
      lead: 'To print your Instagram photos, first download them, one by one from your phone or all at once with Instagram’s data export. Instagram keeps photos 1080 pixels wide, which prints sharply at 4 × 4 inches (10 × 10 cm) and looks good up to about 5 × 5 inches (13 × 13 cm). For more than a handful of photos, a photo book is easier to keep than a pile of prints.',
      sections: [
        {
          title: 'Step 1: Get the photos out of Instagram',
          paragraphs: [
            'Instagram has no print button, and most photo labs have you upload the photos from your phone or computer.',
            'For a few photos, look in the Instagram folder in your phone’s gallery. For all of them, the reliable way is the data export: Instagram emails you a ZIP with every photo you have posted. [How to download all your Instagram photos](guideInstagramExport) shows each step.',
            'If you still have the original photos on your phone or camera, use those for big prints. They usually have far more pixels than the copies Instagram keeps.',
          ],
        },
        {
          title: 'Step 2: Pick a size that suits the format',
          paragraphs: [
            'A print looks sharp at around 300 pixels per inch and still good at around 200. Instagram keeps photos at up to 1080 pixels wide, and the height depends on the format you chose when you posted:',
          ],
          table: {
            caption: 'Instagram photo formats and how large they print',
            head: ['Format', 'Pixels', 'Sharp (300 ppi)', 'Good (200 ppi)', 'Print size that fits'],
            rows: [
              [
                'Square 1:1',
                '1080 × 1080',
                '3.6 × 3.6 in (9 × 9 cm)',
                '5.4 × 5.4 in (14 × 14 cm)',
                '4 × 4 or 5 × 5 in',
              ],
              [
                'Portrait 4:5',
                '1080 × 1350',
                '3.6 × 4.5 in (9 × 11 cm)',
                '5.4 × 6.8 in (14 × 17 cm)',
                '4 × 5 in',
              ],
              [
                'Portrait 3:4',
                '1080 × 1440',
                '3.6 × 4.8 in (9 × 12 cm)',
                '5.4 × 7.2 in (14 × 18 cm)',
                '3 × 4 in, or 4.5 × 6 in',
              ],
              [
                'Landscape 1.91:1',
                '1080 × 566',
                '3.6 × 1.9 in (9 × 5 cm)',
                '5.4 × 2.8 in (14 × 7 cm)',
                '4 × 6 in with a border or a crop',
              ],
            ],
            note: 'Sizes are rounded. Instagram has supported 3:4 since May 2025. A 4 × 4 inch print of a square Instagram photo has about 270 pixels per inch, and a 5 × 5 inch print about 216.',
          },
        },
        {
          title: 'Step 3: Order the prints',
          paragraphs: [
            'Most photo labs sell square prints that suit Instagram’s square posts. These are examples we checked. Prices change often and many labs show a campaign price, so read the totals at checkout.',
          ],
          table: {
            caption: 'Square prints, checked 18 November 2026',
            head: ['Service', 'Square sizes', 'What the site says about price'],
            rows: [
              [
                '[Photobox (UK)](https://www.photobox.co.uk/)',
                '4 × 4 and 5 × 5 in',
                'Priced per print, with £3.99 standard delivery',
              ],
              [
                '[Snapfish (US)](https://www.snapfish.com/)',
                '4 × 4, 5 × 5 and 8 × 8 in',
                'Prints "from $0.25"',
              ],
              [
                '[Social Print Studio (US)](https://socialprintstudio.com/)',
                '4 × 4 and 5 × 5 in',
                'Sold in sets. Says it ships worldwide',
              ],
              [
                '[Mpix (US)](https://www.mpix.com/)',
                '4 × 4 and 5 × 5 in',
                'Print sets starting at $14.00',
              ],
              [
                '[Smartphoto (Sweden)](https://www.smartphoto.se/bilder-fotoforstoring-fotohaften/kvadratiska-bilder)',
                '10 × 10, 11 × 11 and 13 × 13 cm',
                '10 × 10 cm: 1.49 kr each for 10 to 49 prints',
              ],
            ],
            note: 'From each service’s own website on 18 November 2026. We could not see every regular price, so treat this as a list of where to look, not a price comparison.',
          },
        },
        {
          title: 'Loose prints or a book?',
          paragraphs: [
            'Loose prints suit a few photos for frames, a wall or an album. Square 4 × 4 inch prints fit Instagram’s square posts without cropping.',
            'For a year of posts, a trip or a child’s first year, a photo book keeps everything in order with dates and captions. Inbunden lays out a book from your Instagram export and gives you a print-ready PDF for {price}, whatever the number of pages, that you can [print at a print shop](guidePrint). With one to four photos per page, each photo stays at a size where it looks sharp. See [how to make an Instagram photo book](guideInstagramBook).',
          ],
        },
      ],
      faq: [
        {
          q: 'What size should I print Instagram photos?',
          a: 'Square posts suit 4 × 4 or 5 × 5 inches (10 × 10 or 13 × 13 cm). Portrait posts (4:5 or 3:4) suit 4 × 5 inches. Landscape posts need a border or a crop to fit 4 × 6 inches.',
        },
        {
          q: 'How large can I print an Instagram photo?',
          a: 'Instagram keeps photos at up to 1080 pixels wide. That prints sharply at about 4 inches (10 cm) wide and looks good up to about 5 inches (13 cm). Larger than that, the print can look soft close up.',
        },
        {
          q: 'Can a photo lab get the photos straight from Instagram?',
          a: 'Often not. Most labs we checked have you upload photos from your phone or computer, so download them from Instagram first.',
        },
        {
          q: 'Can I print Instagram photos with captions?',
          a: 'Loose prints don’t carry captions. A photo book can: Inbunden prints the caption and date under each photo if you use the Instagram data export.',
        },
        {
          q: 'Can I print photos from someone else’s Instagram?',
          a: 'Only with their permission, and they need to send you the photos. The data export only works for your own account.',
        },
        {
          q: 'Does Inbunden print loose photos?',
          a: 'No. Inbunden makes photo books as a print-ready PDF. You can print the PDF at any print shop.',
        },
      ],
    },
    guideYearBook: {
      title: 'Make a yearly photo book from your Instagram',
      description:
        'Make a photo book of your year from your Instagram posts: when to start, how to choose the photos, and how to make it a yearly tradition.',
      lead: 'A yearly photo book collects the year’s Instagram posts in one book. Request your Instagram data export, tick the year in Inbunden and download the book as a print-ready PDF. The PDF costs the same however many pages the year fills, so a busy year costs no more than a quiet one.',
      sections: [
        {
          title: 'Step 1: Request the export early',
          paragraphs: [
            'Instagram needs a few hours, sometimes a day or two, to prepare the export. Ask for it in early January, or a week before you want the book. Choose All time and JSON, then pick the year in Inbunden. [How to download your Instagram data](guideInstagramExport) shows every step.',
          ],
        },
        {
          title: 'Step 2: Tick the year and trim it',
          paragraphs: [
            'Inbunden groups your posts by month, so you can tick all twelve months in a few clicks. Then untick the photos that don’t belong: duplicates, screenshots, things you posted for someone else.',
            'A book holds up to 999 photos. As a guide, with one to four photos per page, 100 photos make roughly 35 to 50 pages and 300 photos roughly 100 to 150.',
          ],
        },
        {
          title: 'Step 3: Give each month a start',
          bullets: [
            'Add a text page for each month or season, with the name and a few words.',
            'Use a full-bleed page for the best photo of each month.',
            'Turn on dates under the photos so the book reads like a diary.',
            'Put a photo from December, or the whole year’s best, on the cover and set the title, for example "2026".',
          ],
        },
        {
          title: 'Step 4: Make it a tradition',
          paragraphs: [
            'Keep the same format every year, square 21 × 21 cm or portrait 21 × 28 cm, so the books look good together on a shelf. Inbunden keeps your photos for 3 months, and every new book adds 3 more, so you can make a book for each family member, or a second copy, without importing again.',
            'When the book is ready, [print the PDF](guidePrint) wherever you like. Many families make the yearly book a [Christmas gift](guideChristmas) for grandparents.',
          ],
        },
      ],
      faq: [
        {
          q: 'How many photos fit in a yearly photo book?',
          a: 'Up to 999 photos in one book. With one to four photos per page, 200 photos make roughly 70 to 100 pages.',
        },
        {
          q: 'Does a thicker book cost more?',
          a: 'Not the PDF. It has one price whatever the number of pages. Printing it costs more the more pages it has.',
        },
        {
          q: 'Can I make the book before the year is over?',
          a: 'Yes. Make one for the first half of the year in summer, and one for the second half in January.',
        },
      ],
    },
    guideGift: {
      title: 'A photo book from Instagram as a gift',
      description:
        'Make a photo book from your Instagram as a gift for grandparents, a partner or a friend: ideas, how long it takes, and how to give it on time.',
      lead: 'A photo book made from your Instagram is an easy personal gift: the photos are already chosen and dated. Plan for a few days in total. Instagram needs a few hours to a day or two for the export, making the book takes under an hour, and printing depends on the print shop. The PDF from Inbunden costs {price} whatever the number of pages.',
      sections: [
        {
          title: 'Ideas that work well',
          bullets: [
            'The family’s year for grandparents, with dates under the photos.',
            'Your year together for a partner, with a text page for each season.',
            'A child’s first year, month by month.',
            'One trip or one summer, as a thin book with large photos.',
            'A friend’s birthday book from the posts you have shared over the years.',
          ],
        },
        {
          title: 'How long it takes',
          steps: [
            {
              title: 'Request the Instagram export',
              text: 'About two minutes, then Instagram needs a few hours, sometimes a day or two. See [how to download your Instagram data](guideInstagramExport).',
            },
            {
              title: 'Make the book',
              text: 'Pick the photos, adjust the layout and add a text page with a dedication. Usually under an hour.',
            },
            {
              title: 'Print it',
              text: 'A local print shop can often print in a few days. Online photo book printers usually need a week or more, so check their delivery times before the holidays. The [printing guide](guidePrint) lists what to ask for.',
            },
          ],
        },
        {
          title: 'Short on time?',
          paragraphs: [
            'The PDF is ready to download straight after you pay. You can give it as a file, or print a single page as a card and hand over the book later.',
          ],
        },
        {
          title: 'Whose photos can you use?',
          paragraphs: [
            'The Instagram data export only works for your own account. To make a book of someone else’s posts, they need to request the export and send you the ZIP, which spoils the surprise. A book of your own photos of them works just as well.',
          ],
        },
      ],
      faq: [
        {
          q: 'How long does it take to make a photo book from Instagram?',
          a: 'Plan for a few days: the Instagram export takes a few hours to a day or two, making the book under an hour, and printing depends on the print shop.',
        },
        {
          q: 'Can I add a dedication?',
          a: 'Yes. Add a text page anywhere in the book, for example right after the cover.',
        },
        {
          q: 'Can I give the PDF without printing it?',
          a: 'Yes. The PDF is yours to share or print, and it stays downloadable from your Inbunden account.',
        },
      ],
    },
    guideSaveInstagram: {
      title: 'Deleting Instagram? Save your photos first',
      description:
        'Download a full copy of your Instagram photos, captions and dates before you delete or deactivate your account, and what to do with the files afterwards.',
      lead: 'Before you delete Instagram, download your data in Accounts Center → Your information and permissions → Export your information. Choose All time, JSON and the highest media quality, then wait for the email with the download link. Keep the ZIP somewhere safe. Once the account is deleted, Instagram can’t send you another copy.',
      sections: [
        {
          title: 'Delete or deactivate?',
          paragraphs: [
            'Deactivating hides your profile until you log in again. Your posts stay with Instagram and come back when you return. Deleting removes the account and everything in it for good. Instagram gives you 30 days to change your mind after you ask to delete, then the deletion goes through.',
            'Either way, download your data first. It is free and takes a couple of minutes to request.',
          ],
        },
        {
          title: 'What to include',
          bullets: [
            'Everything: keep all the information ticked if you also want your messages, comments, stories and followers. The file gets large, but it is the only complete copy you will have.',
            'Only your photos: tick just Posts. The file is much smaller, and it is all you need for a photo book.',
            'All time, JSON and the highest media quality, whatever you include. JSON keeps the dates and captions next to each photo.',
          ],
        },
        {
          title: 'Request the export on your phone',
          paragraphs: [
            'These steps pick Posts only, which is enough for a photo book. For a full copy, skip step 5 and keep everything ticked.',
          ],
          exportSteps: 'mobile',
        },
        {
          title: 'Download it in time',
          paragraphs: [
            'Instagram emails you when the export is ready, usually within a few hours, sometimes a day or two. The download link only works for four days. Wait until you have the ZIP on your own device before you delete the account.',
            'Something went wrong? See [Instagram export problems and how to fix them](guideExportProblems).',
          ],
        },
        {
          title: 'Keep it safe',
          bullets: [
            'Store the ZIP in two places, for example your computer and a cloud drive or an external disk.',
            'You don’t need to unpack or sort it. The ZIP is the original, and tools like Inbunden read it as it is.',
            'Instagram keeps copies of your photos at up to 1080 pixels wide. If you still have the originals on your phone or camera, keep those too. They print sharper.',
          ],
        },
        {
          title: 'Turn the archive into a book',
          paragraphs: [
            'A ZIP on a hard drive is easy to forget. If you want to look at the photos again, upload the export to Inbunden, pick the years you want and download a print-ready PDF for {price}. You can make the book long after the account is gone, as long as you have the ZIP. See [how to make a photo book from your Instagram](guideInstagramBook), or [Instagram to PDF](guideInstagramPdf) for what the file contains.',
          ],
        },
      ],
      faq: [
        {
          q: 'Can I get my photos back after deleting Instagram?',
          a: 'Only within the 30 days before the deletion goes through, by logging in again. After that the account and its photos are gone, so download your data before you delete.',
        },
        {
          q: 'Does the export include my captions and dates?',
          a: 'Yes. In JSON format every post comes with its date and caption. Stories, comments and messages are only included if you choose them.',
        },
        {
          q: 'Is Inbunden a backup of my Instagram?',
          a: 'No. Inbunden keeps your photos for 3 months so you can make books, then deletes them. Keep the ZIP yourself.',
        },
      ],
    },
    guideChristmas: {
      title: 'A Christmas photo book from your Instagram',
      description:
        'Make a photo book of your year on Instagram as a Christmas present: when to start, how to plan around print deadlines and what to do if you are late.',
      lead: 'A photo book of the year from your Instagram makes a personal Christmas present, and the photos are already chosen and dated. Start by the end of November if you want a printed book. Request your Instagram export first, since that takes a few hours to a day or two. Making the book takes under an hour, and printing takes the rest of the time.',
      sections: [
        {
          title: 'When to start',
          steps: [
            {
              title: 'End of November: request the Instagram export',
              text: 'It takes two minutes to request and a few hours to a day or two to arrive. See [how to download your Instagram data](guideInstagramExport).',
            },
            {
              title: 'Early December: make the book',
              text: 'Pick the year’s posts, check the layout and add a text page with a greeting after the cover. Usually under an hour.',
            },
            {
              title: 'First half of December: order the print',
              text: 'Online photo book printers set their own Christmas deadlines, often in mid-December, and they get busy. A local print shop can often print in a few days. Check the deadline before you start, not after. In Sweden, PostNord’s last posting days before Christmas 2026 are 21 or 22 December for parcels, depending on the service, and 18 December for first-class letters. Check PostNord’s own list before you rely on a date.',
            },
          ],
        },
        {
          title: 'Ideas for the book',
          bullets: [
            'The family’s year for grandparents, with dates and captions under the photos.',
            'Your year together for a partner, with a text page for each season.',
            'A child’s year, month by month, for the rest of the family.',
            'The best trip of the year, as a thin book with large photos.',
          ],
        },
        {
          title: 'A line for the gift tag',
          paragraphs: [
            'A photo book needs few words. Two that fit on a tag: "Twelve months, a hundred photos, one year. Turn the pages and it is all still here." Or: "No screen, no charger. Just the people you love, on paper."',
          ],
        },
        {
          title: 'Late? Give the PDF',
          paragraphs: [
            'The PDF is ready to download as soon as you have paid, even on Christmas Eve. Print one page as a card, put it under the tree, and print the whole book after the holidays when the print shops are quiet. The [gift guide](guideGift) has more ideas.',
          ],
        },
        {
          title: 'What it costs',
          paragraphs: [
            'The PDF costs {price} whatever the number of pages, so a year with 300 photos costs the same as a trip with 30. Printing is paid to the print shop you choose and depends on size, pages and binding. The [printing guide](guidePrint) lists what to ask for.',
          ],
        },
      ],
      faq: [
        {
          q: 'When is the last day to make a Christmas photo book?',
          a: 'For a printed book, it depends on the print shop. Online printers often stop taking Christmas orders in mid-December. The PDF itself can be made and downloaded any day, including Christmas Eve.',
        },
        {
          q: 'Can I make a photo book from someone else’s Instagram?',
          a: 'Only with their export, since Instagram only lets you download your own account. A book of your own photos of them works just as well and keeps the surprise.',
        },
        {
          q: 'How many photos should a Christmas photo book have?',
          a: 'Somewhere between 40 and 150 photos gives a book that feels full without getting heavy. A book can hold up to 999.',
        },
      ],
    },
    guideCompare: {
      title: 'Instagram photo book services compared (2026)',
      description:
        'Twelve photo book services compared for Instagram photos: how the photos get in, the cheapest book and what you get. Checked 18 November 2026.',
      lead: 'Photo book services get Instagram photos in four different ways since Meta closed the Instagram Basic Display API in December 2024. MySocialBook connects to Creator and Business accounts. LikeBound and PixxiBook say they read a public profile from its username. Squared.one and Inkifi say you connect your Instagram account. Most others, such as Chatbooks, Once Upon and CEWE, have you upload the photos yourself. Inbunden reads Instagram’s own data export from any account, private ones included, and gives you a print-ready PDF.',
      sections: [
        {
          title: 'Two kinds of service',
          paragraphs: [
            'Most photo book services sell a printed book. You get photos in, arrange them in their editor and they print and ship the book. That suits you if you want a finished book delivered.',
            'Inbunden starts from your Instagram posts instead. It reads the export Instagram gives you, lays out the pages in date order with your captions, and sells the result as a print-ready PDF for {price}. You decide where to print it. Printed books from Inbunden are coming soon.',
          ],
        },
        {
          title: 'At a glance',
          table: {
            caption: 'Photo book services for Instagram photos, checked 18 November 2026',
            head: ['Service', 'Getting Instagram photos in', 'Cheapest book', 'What you get'],
            rows: [
              [
                'Inbunden',
                'Upload Instagram’s data export. Any account, private ones too. It does not have to be public',
                '{price} for the PDF, any number of pages',
                'Print-ready PDF, laid out from your posts with captions',
              ],
              [
                '[MySocialBook](https://www.mysocialbook.com/pages/instagram-book-photobook)',
                'Connects to Instagram. Creator or Business accounts only',
                'Says from $12. Books have 25 to 500 pages',
                'Printed book, soft or hard cover',
              ],
              [
                '[LikeBound](https://likebound.com/)',
                'Says it reads a public profile from its username, no login. A private account has to be made public for a while',
                'From 319 kr on the Swedish site, hardcover 28 × 21.5 cm',
                'Printed book, printed in the USA, free shipping',
              ],
              [
                '[PixxiBook](https://pixxibook.com/instagram-book)',
                'Says you enter the address of your Instagram. Public content only',
                'From €32.50 for a 50-page hardcover',
                'Printed book',
              ],
              [
                '[Squared.one](https://www.squared.one/instagram-photo-book)',
                'Says you connect your Instagram account. Account type not stated',
                'Softcover from 203 kr on the Swedish site, at least 20 pages',
                'Printed book',
              ],
              [
                '[Inkifi](https://inkifi.com/us/photo-books/instagram-photo-book.html)',
                'Says it connects directly to your Instagram account. Account type not stated',
                'Softcover from £18.49, 24 to 200 pages',
                'Printed book',
              ],
              [
                '[Chatbooks](https://chatbooks.com/)',
                'No Instagram import since 2024. Upload from your phone',
                '$26 for a 6 × 6 inch softcover with 20 to 60 pages',
                'Printed book, ships to Sweden',
              ],
              [
                '[Once Upon](https://onceupon.photo/)',
                'Upload from phone, computer or Google Photos',
                '210 kr for a 20 × 20 cm softcover with 20 pages',
                'Printed book',
              ],
              [
                '[ifolor](https://www.ifolor.se/)',
                'Upload from phone or computer',
                'From 99 kr for a 13 × 13 cm gift book',
                'Printed book, optional e-book (ePub). Says it has no PDF',
              ],
              [
                '[CEWE](https://www.cewe.se/)',
                'Upload. Suggests the Instagram folder on your phone',
                'From 99 kr for a 15 × 15 cm book with 26 pages',
                'Printed book',
              ],
              [
                '[Smartphoto](https://www.smartphoto.se/)',
                'Upload from phone, computer, Google Photos or Facebook',
                'From 109 kr (Mini)',
                'Printed book, printed in Belgium',
              ],
              [
                '[Fotoklok](https://fotoklok.se/)',
                'Upload',
                '199 kr for a 15 × 20 cm softcover with 28 pages',
                'Printed book, printed in Sweden. Also prints your own PDF',
              ],
            ],
            note: 'Prices are the regular starting prices on each service’s own site on 18 November 2026, without campaign codes and without shipping. They change often, so check the service before you order. "Says" marks a claim we read on the service’s site but did not test with an account.',
          },
        },
        {
          title: 'How we compared',
          paragraphs: [
            'We make Inbunden, so read this as a comparison written by one of the services in it. On 18 November 2026 we read each service’s own website for three things: how you get Instagram photos in, the cheapest regular book price without campaign codes, and what you get. We did not order books or test the imports with real accounts. The services sell different sizes and page counts, so the cheapest prices are starting points, not a like-for-like comparison.',
            'Found something wrong or out of date? Email hello@inbunden.com and we’ll fix it.',
          ],
        },
        {
          title: 'When Inbunden suits you',
          bullets: [
            'Your photos are on Instagram and you want them in date order, with captions, without placing every photo by hand.',
            'Your account is private or personal, and you don’t want to make it public or switch account type to get a book.',
            'You want a file you own and can print anywhere, more than once.',
            'You have a lot of photos. The PDF costs the same at 30 pages or 300.',
          ],
        },
        {
          title: 'When another service suits you better',
          bullets: [
            'You want a printed book delivered and don’t want to deal with a print shop. Inbunden doesn’t print books yet.',
            'Your profile is public and you want the quickest route to a printed book: the services that read a public profile need no export.',
            'Your best photos are on your phone or camera, not on Instagram. Original files print sharper than Instagram’s copies.',
            'You want a very small book or special formats, like a 13 × 13 cm gift book.',
            'You want loose prints, not a book. See [printing Instagram photos](guidePrintPhotos).',
          ],
        },
        {
          title: 'A Chatbooks alternative for Instagram',
          paragraphs: [
            'Chatbooks used to import photos, captions and dates from Instagram. It stopped in 2024, when Meta ended the API it relied on, and now works from photos you upload. If you used Chatbooks for the captions and dates of your posts, Inbunden gets you the same thing another way: the Instagram data export carries the caption and date of every post, and the book is laid out from it. [Why Instagram import stopped working](guideImportStopped) has the background.',
          ],
        },
        {
          title: 'Printing an Inbunden PDF',
          paragraphs: [
            'The PDF works at any print shop or online printer that accepts PDF files. The [printing guide](guidePrint) names printers and lists what to ask for.',
          ],
        },
      ],
      faq: [
        {
          q: 'Which photo book services can import directly from Instagram?',
          a: 'On 18 November 2026 MySocialBook connects to Creator and Business accounts. LikeBound and PixxiBook say they read public profiles from the username. Squared.one and Inkifi say you connect your Instagram account, without stating which account types work. Chatbooks stopped in 2024. Inbunden uses Instagram’s data export, which works for every account.',
        },
        {
          q: 'Which Instagram photo book works with a private account?',
          a: 'Inbunden works with private accounts, and you don’t have to make yours public. You download your own data from Instagram and upload it. Services that read a public profile ask you to make the account public for a while, and services that connect through Instagram’s API need a Creator or Business account.',
        },
        {
          q: 'What is the cheapest way to make a photo book from Instagram?',
          a: 'The cheapest printed books start at around 99 kr for a small book. Inbunden’s PDF costs {price} whatever the number of pages, and you pay the print shop of your choice for printing.',
        },
        {
          q: 'Can I get a PDF of my photo book?',
          a: 'Inbunden sells the book as a PDF. ifolor offers an e-book in ePub format and says it has no PDF. We did not find a PDF option on the other services’ book pages.',
        },
      ],
    },
    guideImportStopped: {
      title: 'Why Instagram photo book import stopped working',
      description:
        'Meta closed the Instagram Basic Display API on 4 December 2024, so photo book apps can no longer read personal accounts. What still works in 2026.',
      lead: 'Photo book apps lost their Instagram import on 4 December 2024, when Meta closed the Instagram Basic Display API. Since then Instagram only lets outside apps read Creator and Business accounts. Inbunden is not affected, because we read your own data export, and that works with every account, private ones included. A personal account still has three routes to a book: download your own data from Instagram, send your posts to Google Photos, or use a service that reads public profiles.',
      sections: [
        {
          title: 'What happened',
          paragraphs: [
            'Until 2024, a photo book app could ask you to log in to Instagram and then fetch your photos through the Instagram Basic Display API. On 4 September 2024 [Meta announced](https://developers.facebook.com/blog/post/2024/09/04/update-on-instagram-basic-display-api/) that this API would close, and on 4 December 2024 it did. Meta offered no replacement for personal accounts.',
            'What remains is the Instagram API for professional accounts. Meta’s documentation says the people using an app built on it must have an Instagram professional account, which means Creator or Business.',
            'Chatbooks, which had imported photos from Instagram, told its customers in October 2024 that it could no longer pull their Instagram photos, captions and dates, and now works from uploaded photos.',
          ],
        },
        {
          title: 'What still works in 2026',
          table: {
            caption: 'Ways to get Instagram photos into a photo book, checked 18 November 2026',
            head: ['Route', 'Works for', 'Captions and dates', 'Good to know'],
            rows: [
              [
                'Your own data export',
                'Every account, private ones too',
                'Yes, both',
                'Instagram needs a few hours to a couple of days to prepare the file. Inbunden reads it as it is',
              ],
              [
                'Transfer to Google Photos',
                'Every account, private ones too',
                'No captions. Dates can be the day of the transfer',
                'Quicker than the export, but the posts arrive as plain photos',
              ],
              [
                'Connect a professional account',
                'Creator and Business accounts',
                'Depends on the service',
                'MySocialBook works this way. Switching a personal account means it can no longer be private',
              ],
              [
                'Public profile by username',
                'Public accounts',
                'Depends on the service',
                'LikeBound, PixxiBook and BlookUp say they work this way. A private account has to be made public first',
              ],
              [
                'Upload the photos yourself',
                'Everyone',
                'No',
                'Works with any photo book service. You place and order the photos by hand',
              ],
            ],
            note: 'We read each service’s own website on 18 November 2026 and did not test the imports with real accounts.',
          },
        },
        {
          title: 'Route 1: Your own data export',
          paragraphs: [
            'Every Instagram account can download a copy of its own posts. This is your right to your own data, not an app integration, so the API change did not touch it. You ask for the export in Accounts Center, Instagram emails you a ZIP, and the file holds every photo with its caption and date. [How to download all your Instagram photos](guideInstagramExport) shows each step.',
            'Inbunden is built around this file. You upload the ZIP, tick the posts you want and get a print-ready PDF for {price}, laid out in date order with captions if you want them. See [how to make an Instagram photo book](guideInstagramBook).',
          ],
        },
        {
          title: 'Route 2: Transfer to Google Photos',
          paragraphs: [
            'Instagram can copy your posts straight to Google Photos. It is quick and works for private accounts, but captions do not come along and the photos often get the date of the transfer. [The Google Photos guide](guideGooglePhotos) explains how.',
          ],
        },
        {
          title: 'Route 3: Switch to a professional account',
          paragraphs: [
            'You can switch a personal account to Creator or Business in Instagram’s settings, and switch back later. A professional account cannot be private, so your posts are public for as long as the switch lasts. If your account is private for a reason, the data export is the better route.',
          ],
          bullets: [
            {
              text: 'Inbunden can also connect to a Creator or Business account directly. You sign in on Instagram’s own page.',
              when: 'connect',
            },
          ],
        },
        {
          title: 'Route 4: Services that read public profiles',
          paragraphs: [
            'Some services ask only for your username and read what is publicly visible on your profile. That needs no login, but it does not work for private accounts unless you make them public for a while. [The comparison](guideCompare) lists which services say they work this way and what their books cost.',
          ],
        },
      ],
      faq: [
        {
          q: 'Why can’t I connect my Instagram to a photo book app any more?',
          a: 'Because Meta closed the Instagram Basic Display API on 4 December 2024. Apps can now only read Creator and Business accounts through Instagram’s API, not personal ones.',
        },
        {
          q: 'Is it impossible to make a photo book from Instagram now?',
          a: 'No. You can download your own data from Instagram and upload it to a service that reads it, such as Inbunden. That works for every account, private ones included.',
        },
        {
          q: 'Do I have to make my account public or switch to a Creator account?',
          a: 'Not if you use the data export. Connecting through Instagram’s API needs a Creator or Business account, and services that read your profile by username need it to be public.',
        },
        {
          q: 'Did Chatbooks stop supporting Instagram?',
          a: 'Yes. Chatbooks wrote in October 2024 that it could no longer pull Instagram photos after Meta ended the API, and it now works from uploaded photos.',
        },
      ],
    },
    guideInstagramPdf: {
      title: 'Instagram to PDF: save your posts as one file',
      description:
        'Four ways to turn Instagram posts into a PDF: print one post from the browser, print the export, use an extension, or get a book PDF with captions and dates.',
      lead: 'Instagram has no "save as PDF" button. For a single post, open it in a browser and print it to PDF. For everything you have posted, download your Instagram data and turn that into a PDF. Inbunden does the second part for you: it reads the export and gives you one PDF, laid out as a book in date order with your captions and dates, for {price}.',
      sections: [
        {
          title: 'Four ways to get a PDF',
          table: {
            caption: 'Ways to turn Instagram posts into a PDF',
            head: ['Method', 'Good for', 'What you get'],
            rows: [
              [
                'Print one post from the browser',
                'A single post',
                'Open the post on instagram.com, choose Print and then Save as PDF. You get the page as it looks on screen',
              ],
              [
                'Print your data export',
                'A plain record of everything',
                'Ask for the export in HTML format, open the posts page in a browser and print it to PDF. Long, unformatted and with small photos',
              ],
              [
                'A browser extension',
                'A few posts with likes and comments',
                'Some extensions save posts or a feed as PDF pages. They need access to your logged-in Instagram, so read what they ask for',
              ],
              [
                'A book PDF from Inbunden',
                'A year, a trip or the whole account, meant to be kept or printed',
                'One PDF with a cover, one to four photos per page, captions and dates, at 21 × 21 cm or 21 × 28 cm',
              ],
            ],
          },
        },
        {
          title: 'How to make the book PDF',
          steps: [
            {
              title: 'Download your Instagram data',
              text: 'In Accounts Center, export your posts as JSON with the highest media quality. Instagram emails you a ZIP within a few hours to a couple of days. See [how to download all your Instagram photos](guideInstagramExport).',
            },
            {
              title: 'Upload the ZIP and pick the posts',
              text: 'Inbunden shows your posts by month and year. Tick whole periods or single photos, up to 999 photos in one PDF.',
            },
            {
              title: 'Check every page',
              text: 'The pages are laid out for you in date order. Change layouts, move photos, add text pages and turn captions and dates on or off.',
            },
            {
              title: 'Download the PDF',
              text: 'Pay {price} once and download the file. You can download it again later and share a link to it.',
            },
          ],
        },
        {
          title: 'What is in the PDF',
          bullets: [
            'One page per book page, with the cover first.',
            'Your photos as the original files from the export, not re-compressed.',
            'The caption and date under each photo, if you want them. Videos, comments and like counts are not included.',
            'Print-ready pages with 4 mm of bleed and a trim box, so the same file works on screen and at a print shop. See [printing a photo book from a PDF](guidePrint).',
          ],
        },
        {
          title: 'A PDF as a keepsake before you delete Instagram',
          paragraphs: [
            'If you are leaving Instagram, a PDF is easier to open in ten years than a ZIP of loose files. Keep the ZIP as well, since it is the full original. [Save your Instagram photos before you delete your account](guideSaveInstagram) covers the order to do things in.',
          ],
        },
      ],
      faq: [
        {
          q: 'How do I convert my Instagram posts to a PDF?',
          a: 'For one post, open it in a browser and print to PDF. For many posts, download your Instagram data and upload the ZIP to Inbunden, which lays the posts out as one PDF with captions and dates.',
        },
        {
          q: 'Can I get my whole Instagram account as one PDF?',
          a: 'Yes, up to 999 photos per PDF with Inbunden. For a larger account, make one PDF per year or period. Each one costs {price}.',
        },
        {
          q: 'Are captions and comments included?',
          a: 'Captions and dates are, if you turn them on. Comments and like counts are not, because the book is made from your own posts in the data export.',
        },
        {
          q: 'Do I need to give my Instagram password?',
          a: 'No. You download your data from Instagram yourself and upload the file. Inbunden never logs in to your account.',
        },
      ],
    },
  },
};
