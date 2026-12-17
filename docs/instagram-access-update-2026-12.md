# Instagram access: what is new by 16 December 2026

An update to `docs/instagram-auth-research-2026-10.md`. The question was whether there is a new API, open source project or other way to get a person's photos out of Instagram.

**Answer:** we found no new API that reads personal accounts, and no open source project we would build a paid product on. The export ZIP stays the default. Two official routes are worth following up: a link that opens Instagram's export page with the choices already made, and becoming a transfer destination in Meta's export tool.

## The routes

| Route | What we found | Verdict |
| --- | --- | --- |
| Instagram API | No announcement found. The newest [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) entry we saw is from 30 July 2026. That log never mentioned that Instagram Login closed to new apps, so silence there proves little. The API [still needs a professional account](https://developers.facebook.com/documentation/instagram-platform/overview.md). | Nothing new |
| Captions over Unified Login | The [media reference](https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media.md) still says `caption` is for Facebook Login only. Developers report that media reads work with the new tokens ([example](https://github.com/marcorieser/statamic-instagram/issues/29)), but none of the reports we read says whether captions arrive. | Our own test decides (`docs/meta-app-setup.md`, step 3) |
| Export link with choices made | [Documented by Meta](https://developers.facebook.com/documentation/data-portability/deep-link-guide). See below. | Test |
| Transfer to the person's Dropbox or Google Drive | Meta's [2026 DMA summary](https://ppc.land/content/files/2026/03/Non-confidential-Public-Summary-of-Meta-s-DMA-Compliance-Report--2026.pdf) says everything that can be downloaded can also be sent to storage such as Dropbox. We found no first-hand report of which files arrive. We need no approval from Meta for this route. | No to Dropbox: too complicated for customers. See "Why we won't add Dropbox". |
| Transfer straight to Inbunden | Open to companies in the DTI Data Trust Registry. See below. | Ask Meta, apply |
| [Instaloader](https://github.com/instaloader/instaloader/releases), [instagrapi](https://github.com/subzeroid/instagrapi/releases), [gallery-dl](https://github.com/mikf/gallery-dl/releases) | All had releases between 29 November and 4 December 2026, with frequent fixes when Instagram changes something. They use Instagram's private endpoints. | No: breaks Instagram's terms and puts accounts at risk |
| [kept](https://github.com/shakibbinkabir/kept) (MIT, 2 stars) | A browser extension that saves your own posts with captions and dates, private accounts included. It uses your logged-in session, and its author says Instagram changes the private API "every few weeks". | No, for the same reason |

## A link that opens the export page

Meta documents links to its export page that set the account type, format, media quality and date range. The link we use in the export guide:

```
https://accountscenter.instagram.com/info_and_permissions/dyi?source=external&account_type=1&format=JSON&quality=HIGH&date_range=ALL_TIME
```

What we know:

- `import_service`, the cloud destination, is marked as required in the guide, but the link works without it and offers "Export to device".
- **Do not add `sections`.** With `IG_MEDIA`, and also with the documented `IG_COMMENTS`, every category was ticked and locked, so the person would export everything, messages included. Without `sections` they can choose. They still have to clear eight groups and tick their posts by hand.
- `source=external` is needed. Without it Instagram opens the ordinary first page of the export tool.
- People with several Instagram accounts are asked which one to export.
- The [list of values for `sections`](https://developers.facebook.com/documentation/data-portability/deep-link-params) has none for Instagram posts. `IG_MEDIA` is the name of that category in Meta's [schema file](https://www.facebook.com/dyi/schema-bundle/?format=ig) (a ZIP), but the link ignored it.
- The guide does not say who may use the links, or what happens in the mobile app.

| Test | Result |
| --- | --- |
| 16 Dec 2026, computer, logged out | Instagram asks for a login and keeps every parameter in the return address |
| 16 Dec 2026, computer, logged in, Swedish, no `import_service` | Works. All time, JSON and higher quality are set and locked. Posts are called "Medieobjekt". |
| 17 Dec 2026, computer, logged in, `import_service=Dropbox` | The link skips the choice of destination and keeps all time, JSON and higher quality. The first time, Meta lost the connection after the Dropbox login. The second time it worked. |
| Phone, button in the export guide | Works, reported 17 Dec 2026. Phone model, and whether the Instagram app was installed, not noted. |
| Real export to device: `posts_1.json` or `posts.json`, captions, dates, label language | Works. Requested 16 Dec 2026 through the link (media only, JSON, Swedish account), tested 17 Dec. One ZIP of 617 MB with both `posts_1.json` and `posts.json`. Our importer found all 497 posts: 858 photos and 30 videos, no photo missing, 496 captions, 111 carousels, dates from 2012 to 2026. Labels are in Swedish in `posts.json` only. See "Our ZIP importer". |
| Real transfer to Dropbox: ZIP or loose files, `posts_1.json` or `posts.json`, captions, dates, label language | Tried 17 Dec 2026, result unknown. A few minutes after the password step, Meta did not list the transfer and no files had arrived. |
| Real transfer to Google Drive | Not tested |

## Why we won't add Dropbox

Decided on 17 December 2026: we will not build an import from Dropbox. It is too complicated for customers, and the export ZIP is simpler.

To send their posts through Dropbox, a person has to:

1. Have a Dropbox account with enough free space. Our test export was 617 MB.
2. Log in to Dropbox and let Meta's app "Transfer Your Information" write to the folder Apps › Meta.
3. Clear eight groups and tick their posts, the same as for the ZIP.
4. Type their Meta password and wait for the files.
5. Connect Dropbox once more, this time to Inbunden.

In our test Meta also lost the connection once, so we had to start over.

## Sending photos straight to Inbunden

Meta's export tool can push a person's data to an approved service, with no ZIP. To be approved, a service must be in the [Data Trust Registry](https://dt-reg.org/registry/), which has [nearly 40 services](https://dtinit.org/blog/2026/11/24/dtr-approaches-40).

My Social Book, a direct competitor, [is in the registry](https://dt-reg.org/registry/services/131) under Photos, with a trust period from 25 September 2026. [Its own page](https://www.mysocialbook.com/blogs/ideas/best-photo-book-from-instagram), updated 30 November, still says a personal account won't work, so we found no sign that its transfer is live.

| | Level 1: photos and posts | Level 2: full archive |
| --- | --- | --- |
| The registry asks for | [A registered company, a home page, a privacy policy and a security contact](https://dt-reg.org/submission-guide/) | Also an interview and a security audit (SOC 2, ISO 27001 or App Defense Alliance) |
| Captions | Unconfirmed. The [open spec](https://github.com/dtinit/data-transfer-project/blob/master/extensions/data-transfer/portability-data-transfer-generic/README.md) has an optional `description` for photos and a `content` text for posts. Meta does not say what it fills in for Instagram. | Meta's schema lists a Caption field |
| Dates | Unconfirmed. Photos have an optional `uploadedTime`. | Meta's schema lists a creation time |
| Image files | Photos are sent as files. In the spec's example, posts only carry a link to the image. | Sent as files |
| Like counts | None | None for your own posts |

Meta [also asks for](https://developers.facebook.com/documentation/data-portability/onboarding-guide) a verified business (done), a Data Transfer app, an OAuth 2.0 login on our side, an import API and test transfers with its engineers. We found no published fee or review time, and Meta says there is no formal SLA.

Our Google Photos route gets neither captions nor reliable dates. If Level 1 turns out the same, it adds little for us.

## Our ZIP importer

No change needed today, but keep an eye on it. Newer exports can hold a `posts.json` next to `posts_1.json`. We read `posts_1.json`, which is the better file. We compared the two in a real export with 497 posts on 17 December 2026:

| | `posts_1.json` | `posts.json` |
| --- | --- | --- |
| Posts | 497 | 497, the same ones |
| Dates | Match the month in the folder name for all 489 files that have one | More than a day off for 67 posts. The oldest is from 2015, though the account has posts from 2012. |
| Captions | 496 | The same text |
| Carousels | All photos (we did not compare the order with Instagram) | All photos, plus an extra cover image for each of the 111 carousels |
| Field names | English, also for this Swedish account | In the account's language ("Bildtext", "Skapades") |

[An earlier analysis of an export with 211 posts](https://gist.github.com/JoeGermuska/5e0f91b6bee8fb2ee943b141214b9582) also found wrong dates in `posts.json`, but only one image per carousel. We did not see that.

Meta's schema file only lists `posts.json`, though. If Meta stops including `posts_1.json`, our upload will say "No posts in this export". `posts.json` could then work as a fallback, with wrong dates on some older posts and field names in many languages to handle. Check which files a fresh export contains whenever we run a real one.

## Next steps

1. Done: the link tests and a real export to device. Dropbox is ruled out, see above.
2. Done: a button in the export guide, on phones and computers, and a link in the email with the steps. The text still sends people to the manual steps if the link doesn't open the export page.
3. Send the questions below to Meta and apply to the registry.
4. Decide on our own import API when the answers are in.

## Drafts

### Email to dataportability@meta.com

> Subject: Questions before onboarding as an Instagram transfer destination
>
> Hello,
>
> Venueve AB is a Swedish company. We run Inbunden (https://inbunden.com), where people turn their own Instagram posts into a photo book. Our business is verified in Meta Business Manager. We would like to become a destination in Export Your Information for photos and posts, and have a few questions before we build the import API.
>
> 1. When someone transfers Instagram posts as Photos or Media, do you send the caption (for example in `description`) and the original posting date (in `uploadedTime`)?
> 2. When they are sent as Social Posts, is the caption in `content`? Do you send the image files, or links to them? How long do the links work?
> 3. How do you send a post with several photos, so that we can keep them together and in order?
> 4. Is this open to personal and private Instagram accounts, and in which countries?
> 5. How long does onboarding usually take once we are in the Data Trust Registry at Level 1?
>
> Kind regards,
> Venueve AB
> hello@inbunden.com

### Data Trust Registry, Level 1

The [application](https://dt-reg.org/application-guide/) starts with an account on a company email address. Then you create the service and choose "Upgrade Trust Level".

| Field | Text |
| --- | --- |
| Service | Inbunden |
| Company | Venueve AB, Sweden. Have the organisation number ready, plus the LEI or DUNS number if you have one. |
| Home page | https://inbunden.com |
| Privacy policy | https://inbunden.com/privacy |
| Security contact | hello@inbunden.com |
| Data | Photos and social posts, incoming only |
| Description | Inbunden turns a person's own Instagram posts into a photo book they can edit, preview and download as a PDF. We use the photos, captions and dates only to make that person's book. Photos are kept for 3 months after an import, and each new book extends that by 3 months. People can delete them at any time. |

Before applying, check that the privacy policy covers how we collect, use, share, protect and delete the data, since the registry asks for all five.
