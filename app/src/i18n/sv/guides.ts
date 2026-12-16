import type { Messages } from '../en';

export const guides: Messages['guides'] = {
  index: {
    title: 'Guider för fotobok',
    lead: 'Så gör du en fotobok av ditt Instagram, från att få ut bilderna ur Instagram till att hålla den tryckta boken.',
    read: 'Läs guiden',
    updated: (date) => `Uppdaterad ${date}`,
  },
  breadcrumb: 'Guider',
  breadcrumbLabel: 'Brödsmulor',
  updated: (date) => `Uppdaterad ${date}`,
  faqTitle: 'Frågor',
  related: 'Fler guider',
  cta: {
    title: 'Redo att göra din egen?',
    text: 'Hämta in dina bilder, välj de du vill ha och se varje sida innan du betalar.',
    button: 'Skapa din bok',
  },
  items: {
    guideInstagramBook: {
      title: 'Fotobok av Instagram med bildtexter: så gör du',
      description:
        'Gör en fotobok av dina Instagram-inlägg, med bildtexter och datum: få ut bilderna, välj inläggen, justera layouten och ladda ner en tryckfärdig PDF.',
      lead: 'För att göra en fotobok av Instagram behöver du tre saker: bilderna ut ur Instagram, ett sätt att välja inläggen och en layout som håller i tryck. Med Inbunden laddar du upp din Instagram-export, bockar för inläggen du vill ha och laddar ner en tryckfärdig PDF för {price}, med bildtexter och datum under bilderna om du vill. Själva boken gör du på under en timme. Innan dess behöver Instagram några timmar till ett par dagar för att ta fram exporten.',
      howToSteps: 5,
      sections: [
        {
          title: 'Steg 1: Få ut bilderna ur Instagram',
          paragraphs: [
            'Instagram har ingen knapp för att trycka en bok, så bilderna måste ut först. Inget av sätten nedan kräver ditt Instagram-lösenord:',
          ],
          bullets: [
            'Dataexport: be Instagram om en kopia av dina inlägg och ladda upp ZIP-filen du får via mejl. Det fungerar för alla konton, även privata, och det är den enda vägen som tar med bildtexterna och de riktiga publiceringsdatumen. Instagram behöver några timmar till ett par dagar för att ta fram den. [Så laddar du ner din Instagram-data](guideInstagramExport) visar varje steg.',
            {
              text: 'Google Foto: be Instagram skicka en kopia av dina inlägg till Google Foto och välj dem sedan i Googles egen bildväljare. Det går fortare, men bildtexterna följer inte med. Se [guiden om Google Foto](guideGooglePhotos).',
              when: 'googlePhotos',
            },
            {
              text: 'Att ansluta ditt Instagram-konto direkt kommer snart. Vi väntar på att Instagram ska godkänna Inbunden.',
              when: 'noConnect',
            },
            {
              text: 'Anslut Instagram: logga in på Instagrams egen sida så dyker dina inlägg upp direkt. Det kräver ett kreatörs- eller företagskonto.',
              when: 'connect',
            },
          ],
        },
        {
          title: 'Steg 2: Välj inläggen',
          paragraphs: [
            'En bok blir bäst med ett tema: [ett år](guideYearBook), en resa, ett barns första år. Inbunden grupperar dina inlägg per månad och år, så att du kan bocka för hela perioder på en gång eller välja enstaka bilder. Karusellinlägg följer med, med alla bilder i dem.',
            'En bok rymmer upp till 999 bilder. PDF:en har inget minsta eller högsta antal sidor, och priset är detsamma oavsett hur många sidor det blir.',
          ],
        },
        {
          title: 'Steg 3: Kolla layouten och justera den',
          paragraphs: [
            'Inbunden lägger ut sidorna åt dig i datumordning, med en till fyra bilder per sida, utfallande eller med marginal. Sedan kan du ändra allt:',
          ],
          bullets: [
            'layouten på varje sida: en, två, tre eller fyra bilder, eller utfallande',
            'ordningen, genom att dra bilder mellan sidor',
            'textsidor för en titel, ett datum eller några ord',
            'omslagsbild, titel och format: kvadratiskt (21 × 21 cm) eller stående (21 × 28 cm)',
            'bildtexter och datum under bilderna, av eller på',
          ],
        },
        {
          title: 'Steg 4: Ladda ner den tryckfärdiga PDF:en',
          paragraphs: [
            'Förhandsvisningen är exakt det som trycks. När du är nöjd betalar du {price} en gång och laddar ner en högupplöst PDF. Varje sida har 4 mm utfall och en trimbox. Bilderna bäddas in som originalfilerna, utan omkomprimering, och färgerna är märkta som sRGB, så att ett tryckeri kan trycka filen som den är.',
            'Instagram sparar bilder i upp till 1080 pixlars bredd. Det ser bra ut när en bild tar en halv eller en kvarts sida, men kan bli mjukt över en hel sida. Förhandsvisningen varnar för bilder som är för små för sin plats, innan du betalar.',
          ],
        },
        {
          title: 'Steg 5: Tryck den',
          paragraphs: [
            'Ta PDF:en till valfritt tryckeri eller en tjänst på nätet som trycker böcker från PDF. Guiden om att [trycka en fotobok från PDF](guidePrint) nämner tryckerier vid namn och går igenom vilka inställningar du ska be om. Tryckta böcker från Inbunden kommer snart.',
          ],
        },
        {
          title: 'Ett exempel: ett år på 120 bilder',
          paragraphs: [
            'Säg att du lade upp 120 bilder förra året. Du begär exporten en söndagskväll och mejlet från Instagram kommer nästa morgon. Du laddar upp ZIP-filen, bockar för de tolv månaderna och bockar ur ett dussin bilder som inte hör hemma i en bok.',
            'Inbunden lägger ut resten i datumordning. Med en till fyra bilder per sida blir det ungefär 40 till 60 sidor. Du gör varje årstids bästa bild till en helsida, lägger till en textsida med årtalet efter omslaget och slår på bildtexterna. En halvtimme senare betalar du {price} och laddar ner PDF:en. Ett år med 300 bilder hade kostat lika mycket.',
          ],
        },
        {
          title: 'Med bildtexter, eller utan',
          paragraphs: [
            'Bildtexterna är det som skiljer en bok av Instagram från en hög med bilder: de berättar vilka som var med och vad du tänkte. Dataexporten innehåller bildtext och datum för varje inlägg, och Inbunden kan trycka dem under bilderna. Ett reglage slår av eller på dem för hela boken, så du kan jämföra båda varianterna i förhandsvisningen innan du bestämmer dig.',
            'En bildtext får upp till två rader under sin bild, och längre texter kapas där. Hashtaggar följer med som du skrev dem, så läs igenom förhandsvisningen om du taggar mycket.',
          ],
        },
        {
          title: 'Ingen app att installera',
          paragraphs: [
            'Inbunden körs i webbläsaren, i mobilen eller på datorn. Du kan begära exporten i Instagram-appen, ladda ner ZIP-filen på en dator och bygga boken där. Börjar du på en enhet och vill fortsätta på en annan ber du om en återvändarlänk via mejl och fortsätter där du slutade.',
          ],
        },
        {
          title: 'Om något går fel',
          bullets: [
            'Exporten kom som HTML, eller saknar inlägg: formatet ska vara JSON och Medieobjekt ska vara ibockat. [Problem med Instagram-exporten](guideExportProblems) går igenom varje fall.',
            'Mejlet från Instagram kom aldrig: titta under Tillgängliga nedladdningar i Exportera din information, och i skräpposten.',
            'En bild ser mjuk ut i förhandsvisningen: ge den en mindre plats, till exempel en sida med två eller fyra bilder.',
            'Ordningen är fel: dra bilderna eller sidorna på plats. Exporten behåller publiceringsdatumen, så det händer mest med bilder som valts från Google Foto.',
          ],
        },
        {
          title: 'Vad det kostar',
          paragraphs: [
            'PDF:en kostar {price} per bok, oavsett antal bilder och sidor, utan prenumeration. Trycket betalar du till det tryckeri du väljer, och priset beror på format, sidantal och bindning. [Priser](pricing) har detaljerna, och [jämförelsen](guideCompare) visar vad andra fotobokstjänster för Instagram tar.',
          ],
        },
      ],
      faq: [
        {
          q: 'Kan jag göra en fotobok av ett privat Instagram-konto?',
          a: 'Ja. Inbunden fungerar med privata konton, och du behöver inte göra kontot offentligt. Du laddar ner dina egna inlägg med Instagrams dataexport och laddar upp filen.',
        },
        {
          q: 'Kan jag få en fotobok med text under bilderna?',
          a: 'Ja. Ladda upp Instagrams dataexport och slå på bildtexter. Varje bildtext trycks under sin bild, med datum om du vill.',
        },
        {
          q: 'Behöver jag ett kreatörs- eller företagskonto?',
          a: 'Nej. Dataexporten fungerar även för personliga konton. Tjänster som ansluter direkt till Instagram kräver ett kreatörs- eller företagskonto, eftersom Instagram inte längre låter appar läsa personliga konton. Se [varför importen från Instagram slutade fungera](guideImportStopped).',
        },
        {
          q: 'Hur lång tid tar det att göra en fotobok av Instagram?',
          a: 'Själva boken tar under en timme. Innan dess behöver Instagram några timmar, ibland en dag eller två, för att ta fram exporten.',
        },
        {
          q: 'Hur många bilder får plats i boken?',
          a: 'Upp till 999 bilder i en bok. PDF:en kostar lika mycket med 30 bilder som med 900.',
        },
        {
          q: 'Fungerar videor?',
          a: 'En bok är tryckt, så Inbunden använder dina bilder. Videor och Reels kommer inte med i boken.',
        },
        {
          q: 'Kan jag göra en bok av någon annans Instagram?',
          a: 'Bara om personen begär exporten från sitt eget konto och skickar ZIP-filen till dig. Instagram låter dig bara ladda ner dina egna inlägg.',
        },
      ],
    },
    guideInstagramExport: {
      title: 'Ladda ner alla dina bilder från Instagram',
      description:
        'Steg för steg: begär en kopia av dina Instagram-inlägg i Kontocenter, välj rätt format och kvalitet och ladda ner ZIP-filen när Instagram mejlar dig.',
      lead: 'Du kan ladda ner allt du har lagt upp på Instagram via Kontocenter → Din information och dina behörigheter → Exportera din information. Välj Medieobjekt, hela perioden, JSON och högsta mediekvalitet. Instagram mejlar sedan en nedladdningslänk, oftast inom några timmar. Länken fungerar i fyra dagar. Inbunden läser ZIP-filen som den är och gör en fotobok av dina inlägg.',
      sections: [
        {
          title: 'Innan du börjar',
          bullets: [
            'Det fungerar för alla konton: personliga, privata, kreatörs- och företagskonton.',
            'Instagram kan be om ditt lösenord för att bekräfta begäran. Du skriver det hos Instagram, aldrig hos Inbunden.',
            'Välj bara Medieobjekt. Filen blir mycket mindre, och det är bara dina inlägg Inbunden behöver.',
          ],
        },
        { title: 'I mobilen (Instagram-appen)', exportSteps: 'mobile' },
        { title: 'På en dator (instagram.com)', exportSteps: 'desktop' },
        {
          title: 'Varför JSON och högsta kvalitet?',
          paragraphs: [
            'JSON behåller datum, bildtexter och ordningen i karuseller i en form som program kan läsa säkert. HTML är tänkt för att läsas i en webbläsare. Högsta mediekvalitet ger dig de största kopior Instagram har sparat, och det är dem du vill ha i tryck.',
          ],
        },
        {
          title: 'Vad händer sedan?',
          paragraphs: [
            'Instagram tar fram filen och mejlar dig när den är klar. Det brukar ta några timmar, ibland en dag eller två, och officiellt kan det ta upp till 30 dagar. Nedladdningslänken fungerar bara i fyra dagar, så ladda ner ZIP-filen så fort mejlet kommer. Inget mejl? Kolla skräpposten, eller titta under Tillgängliga nedladdningar i Exportera din information.',
            'Ladda sedan upp ZIP-filen till Inbunden utan att packa upp den. Inbunden läser inläggen direkt ur filen och visar dem grupperade per månad.',
            'Fel format, inga inlägg eller en länk som har gått ut? Se [problem med Instagram-exporten och hur du löser dem](guideExportProblems).',
            'Vill du hellre ha kopior på papper än en bok? Se [framkalla bilder från Instagram](guidePrintPhotos). Vill du ha allt i en fil? Se [Instagram till PDF](guideInstagramPdf).',
          ],
        },
      ],
      faq: [
        {
          q: 'Hur laddar man ner sin Instagram-data?',
          a: 'Öppna Kontocenter i Instagram, gå till Din information och dina behörigheter och välj Exportera din information. Välj Medieobjekt, hela perioden, JSON och högsta mediekvalitet. Instagram mejlar en länk till en ZIP-fil.',
        },
        {
          q: 'Kan jag ladda ner alla bilder från Instagram på en gång?',
          a: 'Ja. Exporten ger dig alla bilder du har lagt upp i en ZIP-fil, med bildtexter och datum.',
        },
        {
          q: 'Varför fungerar inte Instagram-exporten?',
          a: 'Oftast var formatet HTML i stället för JSON, Medieobjekt var inte ibockat eller så hade länken gått ut efter fyra dagar. [Problem med Instagram-exporten](guideExportProblems) går igenom varje fall.',
        },
        {
          q: 'Hur lång tid tar Instagrams dataexport?',
          a: 'Oftast några timmar, ibland en dag eller två. Instagram säger att det kan ta upp till 30 dagar.',
        },
        {
          q: 'Följer gilla-markeringarna med i exporten?',
          a: 'Nej. Du får bilderna, bildtexten och datumet för varje inlägg, men inte hur många gilla-markeringar inlägget fick. Gilla-markeringarna i exporten är de du själv har gett andra.',
        },
        {
          q: 'Hur stor blir ZIP-filen?',
          a: 'Det beror på hur mycket du har lagt upp. Med bara Medieobjekt blir den ofta från några hundra megabyte till några gigabyte. Inbunden tar emot exporter på upp till 8 GB.',
        },
        {
          q: 'Är det säkert att ladda upp min export?',
          a: 'Inbunden läser bara inläggen i filen. Dina bilder sparas i 3 månader så att du kan göra fler böcker, och du kan radera dem när du vill.',
        },
      ],
    },
    guideGooglePhotos: {
      title: 'Fotobok från Google Foto: pris och alternativ',
      description:
        'Vad Googles egna fotoböcker kostar, vilka format som finns och om de går att beställa i Sverige, och hur du i stället gör en tryckfärdig PDF av bilderna.',
      lead: 'Google Foto säljer egna fotoböcker: en häftad bok på 7 tum eller en inbunden på 9 tum med 20 till 140 sidor. Du beställer i Tryckbutiken, och Sverige är ett av 30 länder dit Google skickar. Priset visas när du påbörjar en beställning. Vill du ha fler sidor, ett annat format eller en fil du kan trycka var som helst väljer du bilderna i Googles bildväljare och låter Inbunden göra en tryckfärdig PDF för {price}.',
      sections: [
        {
          title: 'Googles egna fotoböcker: format, sidor och pris',
          table: {
            caption: 'Fotoböcker från Google Foto, kontrollerat 18 november 2026',
            head: ['', 'Häftad', 'Inbunden'],
            rows: [
              ['Format', '7 tum kvadratisk (ungefär 18 cm)', '9 tum kvadratisk (ungefär 23 cm)'],
              ['Sidor', '20 till 140', '20 till 140'],
              ['Titel på ryggen', 'Bara över 48 sidor', 'Ja'],
              [
                'Pris',
                'Visas när du påbörjar en beställning. Google har sagt att häftade böcker börjar på 9,99 dollar',
                'Visas när du påbörjar en beställning',
              ],
            ],
            note: 'Format och sidantal kommer från [Googles hjälpsida](https://support.google.com/photos/answer/9079710) den 18 november 2026. Hjälpsidan säger bara att priset varierar och listar inga priser, så uppgiften om häftade böcker är från ett blogginlägg från Google 2021 och kan ha ändrats.',
          },
        },
        {
          title: 'Var du kan beställa och hur lång tid det tar',
          paragraphs: [
            'Googles hjälpsida listar 30 länder: USA, Kanada, Storbritannien och 27 EU-länder, bland dem Sverige, Danmark och Finland. Norge och Island finns inte med.',
            'Tryckningen tar 2 till 4 arbetsdagar. Frakten tar sedan 9 till 11 arbetsdagar med Economy eller 4 till 7 med Priority, och Google garanterar inte datumen. Du kan avbeställa inom två timmar.',
          ],
        },
        {
          title: 'Så beställer du, och var utkasten hamnar',
          paragraphs: [
            'En bok du har påbörjat sparas som utkast när du trycker på Klar. Utkast och tidigare beställningar finns i Tryckbutiken. Ett utkast som du inte har ändrat på 90 dagar raderas automatiskt.',
          ],
          steps: [
            {
              title: 'Öppna Tryckbutiken',
              text: 'På webben: photos.google.com, sedan Tryckbutik och Fotoböcker. I Android-appen: Skapa, sedan Fotoböcker, utskrifter med mera. Menyerna kan heta lite olika beroende på version.',
            },
            {
              title: 'Välj minst 20 bilder',
              text: 'Välj att skapa en fotobok och bocka för bilderna, eller utgå från ett album.',
            },
            {
              title: 'Välj format och omslag och gå till kassan',
              text: 'Välj häftad eller inbunden, bekräfta adress och frakt och betala med Google Pay eller kort. Här visas priset.',
            },
          ],
        },
        {
          title: 'När en PDF från Inbunden passar bättre',
          bullets: [
            'Du vill ha fler än 140 sidor i en bok. En bok från Inbunden rymmer upp till 999 bilder och hur många sidor som helst.',
            'Du vill ha en större bok: 21 × 21 cm eller 21 × 28 cm, tryckt på det papper och med den bindning du väljer.',
            'Du vill ha dina Instagram-inlägg i datumordning med bildtexter under bilderna. Använd [Instagram-exporten](guideInstagramExport) för det.',
            'Du vill ha filen innan du trycker. Hos Google kan du ladda ner en PDF av boken först när du har beställt den.',
          ],
        },
        {
          title: 'Två sätt bilder hamnar i Google Foto',
          paragraphs: [
            'De flesta har redan Google Foto som säkerhetskopierar mobilen. Det är originalen: full storlek, med dagen bilden togs. De trycks skarpare än något som laddats ner från Instagram.',
            'Instagram kan också kopiera dina inlägg till Google Foto. Metas överföringsverktyg skickar de publicerade versionerna (upp till 1080 pixlar breda) till ett album som heter Dataöverföring (Data Transfer). Den vägen tar du när bilderna du vill ha bara finns på Instagram, eller när du vill ha inläggen precis som du publicerade dem.',
          ],
        },
        {
          title: 'Skicka dina Instagram-inlägg till Google Foto',
          paragraphs: [
            'Det här sker inne i Instagram, inte i Inbunden. Det tar två minuter att starta, och Instagram kopierar i bakgrunden. Det fungerar för alla konton, även privata.',
          ],
          steps: [
            {
              title: 'Öppna Kontocenter',
              text: 'I Instagram-appen: profil → meny (☰) → Inställningar och aktivitet → Kontocenter → Din information och dina behörigheter.',
            },
            {
              title: 'Överför en kopia av din information',
              text: 'Tryck på Överför en kopia av din information (äldre versioner: Ladda ner eller överför information → Överför till en destination). Välj din Instagram-profil.',
            },
            {
              title: 'Välj Google Foto',
              text: 'Välj Inlägg, alla eller ett datumintervall, och sedan Google Foto som destination. Logga in på Google när du blir ombedd och tillåt överföringen.',
            },
            {
              title: 'Vänta på Instagram',
              text: 'Instagram kopierar dina bilder i bakgrunden, oftast inom en timme, ibland längre. Google Foto visar dem i en mapp eller ett album som heter Dataöverföring.',
            },
          ],
        },
        {
          title: 'Välj bilderna och gör boken',
          bullets: [
            {
              text: 'I Inbunden väljer du Via Google Foto och loggar in med Google. Du loggar in på Googles egen sida; Inbunden ser aldrig ditt lösenord.',
              when: 'googlePhotos',
            },
            {
              text: 'Google Foto öppnas i en ny flik med sin bildväljare. Bocka för bilderna du vill ha (albumet Dataöverföring för Instagram-inlägg, eller vad som helst annat i ditt bibliotek) och tryck på Klar. Google delar bara de bilder du bockat för.',
              when: 'googlePhotos',
            },
            {
              text: 'Inbunden kopierar ditt urval i full storlek, lägger ut sidorna i datumordning och visar dig varje sida. Ändra layouter, flytta bilder, lägg till textsidor, välj omslag och ladda sedan ner PDF:en för {price}.',
              when: 'googlePhotos',
            },
            {
              text: 'Inbundens åtkomst till Google Foto upphör av sig själv inom en timme. Dina kopierade bilder finns kvar i ditt Inbunden-bibliotek i 3 månader så att du kan göra fler böcker.',
              when: 'googlePhotos',
            },
            {
              text: 'Inbundens import från Google Foto är pausad just nu. Använd Instagram-exporten i stället: [så laddar du ner din Instagram-data](guideInstagramExport).',
              when: 'noGooglePhotos',
            },
          ],
        },
        {
          title: 'Vad som följer med, och vad som inte gör det',
          bullets: [
            'Bilderna, i den storlek Google Foto har dem. Säkerhetskopior från mobilen är i full storlek; Instagram-överföringar är upp till 1080 pixlar breda, bra för en halv eller en fjärdedels sida, mjuka över en hel sida. Förhandsvisningen varnar för bilder som är för små för sin plats.',
            'Datumen kommer från Google Foto. För Instagram-överföringar är datumet ofta dagen för överföringen, inte dagen du publicerade, så den automatiska ordningen kan bli fel. Du kan dra sidor och bilder i rätt ordning innan du betalar.',
            'Bildtexter och gilla-markeringar stannar på Instagram. Vill du ha bildtexter under bilderna, använd [Instagram-exporten](guideInstagramExport) i stället: den tar med bildtext och datum för varje inlägg. Antal gilla-markeringar finns inte heller i exporten.',
            'Videor hoppas över. En bok rymmer upp till 999 bilder.',
          ],
        },
        {
          title: 'Tips för en bättre bok',
          bullets: [
            'Gör ett album i Google Foto först, till exempel ”Boken 2026”, och gå igenom det på en stor skärm. Att välja ur ett album i bildväljaren går fortare än att skrolla hela biblioteket.',
            'Använd Googles sökning för att hitta det du behöver: ett år, en plats, en person. Välj sedan bland träffarna.',
            'Har du både Instagram-versionen och originalet av en bild, välj originalet. Det trycks skarpare.',
            'Tema slår mängd: [ett år i bilder](guideYearBook), en resa, ett barns första år. Femtio bra bilder blir en bättre bok än trehundra.',
          ],
        },
        {
          title: 'Andra sätt att trycka från Google Foto',
          paragraphs: [
            'Utöver Googles egna böcker tar de flesta fotobokstjänster emot bilder som laddas upp från Google Foto eller mobilen, och du bygger boken i deras redigerare.',
            'Inbunden ger dig en tryckfärdig PDF: du väljer var den ska tryckas, och priset är detsamma oavsett antal sidor. [Guiden om att trycka](guidePrint) nämner tryckerier som tar emot en PDF, och [jämförelsen](guideCompare) går igenom de andra tjänsterna.',
          ],
        },
      ],
      faq: [
        {
          q: 'Vad kostar en fotobok från Google Foto?',
          a: 'Google har ingen offentlig prislista. Hjälpsidan säger att priset varierar, och det visas när du påbörjar en beställning. Google har sagt att häftade böcker börjar på 9,99 dollar. Kontrollerat 18 november 2026.',
        },
        {
          q: 'Går det att beställa Googles fotobok i Sverige?',
          a: 'Ja. Sverige är ett av de 30 länder Google listar, liksom Danmark och Finland. Norge finns inte med.',
        },
        {
          q: 'Var hittar jag mina utkast till fotoböcker i Google Foto?',
          a: 'I Tryckbutiken i Google Foto, tillsammans med dina tidigare beställningar. Ett utkast som inte ändras på 90 dagar raderas automatiskt.',
        },
        {
          q: 'Kan jag ladda ner en fotobok från Google som PDF?',
          a: 'Bara en bok du har beställt: öppna den under Tidigare beställningar i Tryckbutiken på en dator och välj att ladda ner bokens PDF. Vill du ha en PDF att trycka var du vill utan att först beställa från Google gör du boken med Inbunden.',
        },
        {
          q: 'Ser Inbunden hela mitt Google Foto-bibliotek?',
          a: 'Nej. Googles bildväljare delar bara de bilder du bockar för. Inbunden kan inte bläddra, söka eller lista något annat, och åtkomsten upphör av sig själv inom en timme.',
        },
        {
          q: 'Behöver jag Google Foto för att använda Inbunden?',
          a: 'Nej. Instagram-exporten fungerar för alla konton och tar med bildtexter och datum. Google Foto är den snabbare vägen när du redan har bilderna där eller inte vill hantera en ZIP-fil.',
        },
        {
          q: 'Varför är datumen på mina Instagram-bilder fel?',
          a: 'När Instagram kopierar inlägg till Google Foto får filerna ofta datumet för överföringen i stället för dagen du publicerade. Inbunden kan bara läsa det datum Google Foto ger. Dra sidorna i rätt ordning, eller använd Instagram-exporten, som behåller de ursprungliga datumen.',
        },
        {
          q: 'Fungerar överföringen för ett privat Instagram-konto?',
          a: 'Ja. Du startar överföringen inne i ditt eget Instagram-konto, så den fungerar för privata och personliga konton lika väl. Inget ändras på ditt konto och inget publiceras.',
        },
        {
          q: 'Hur lång tid tar överföringen från Instagram?',
          a: 'Oftast under en timme, ibland några timmar för stora konton. Leta efter albumet Dataöverföring i Google Foto. Logga in på Inbunden när bilderna finns där.',
        },
      ],
    },
    guidePrint: {
      title: 'Trycka fotobok från PDF: så skriver du ut den',
      description:
        'Var du kan trycka en fotobok från en egen PDF, även i ett enda exemplar, vad det kostar och vad tryckeriet behöver veta om format, utfall och omslag.',
      lead: 'Du kan trycka en fotobok från en egen PDF i ett enda exemplar hos till exempel Printhub, BoD eller PrintItEasy, som levererar till Sverige. I Sverige tar Fotoklok (minst 3 exemplar), Crimson och Solentro emot egna filer, och det gör många digitaltryckerier på orten också. En PDF från Inbunden är tryckfärdig som den är: varje sida har det färdiga formatet (210 × 210 mm eller 210 × 280 mm) plus 4 mm utfall, och färgerna är märkta som sRGB. Berätta för tryckeriet vilket format det är, att utfallet redan finns med, och vilket papper och vilken bindning du vill ha.',
      sections: [
        {
          title: 'Tryckerier i Sverige som tar emot en egen PDF',
          paragraphs: [
            'De här tre skriver på sina webbplatser att de trycker fotoböcker från kundens egen PDF. Inget av dem har 210 × 210 mm som standardformat, så läs avsnittet om format nedan innan du beställer.',
          ],
          table: {
            caption: 'Trycka fotobok från egen PDF, kontrollerat 18 november 2026',
            head: ['Tryckeri', 'Minsta antal', 'Pris', 'Leveranstid', 'Format och filkrav'],
            rows: [
              [
                '[Fotoklok](https://fotoklok.se/fotobok/fotobok-egen-pdf/)',
                '3 exemplar',
                '200 × 200 mm: häftad 239 kr med 28 sidor, inbunden 279 kr med 20 sidor, sedan 6 kr per sida',
                'Produktion 2 till 5 arbetsdagar plus frakt. Frakt 49 till 79 kr, eller hämta i Skene',
                '200 × 200 eller 200 × 280 mm. Sidantalet ska vara delbart med 4, högst 200 sidor. Omslaget gör du i deras redigerare',
              ],
              [
                '[Crimson](https://crimson.se/produkter/fotobocker/fotobok-eget-tryckoriginal)',
                'Anges inte',
                'Offert utifrån format, material och antal',
                'Anges inte. Gratis att hämta i Hägersten, Stockholm',
                'Mallar för 20 × 20, 28 × 28, A4 och A5. RGB och utfall på 2 mm',
              ],
              [
                '[Solentro](https://www.solentro.se/)',
                'Anges inte',
                'Offert för eget material',
                'Normalt 1 till 2 veckor. Frakt 79 kr för en bok',
                '18,5 × 18,5 cm, 20 × 27 cm eller eget format. PDF med enkelsidor och utfall på 5 mm (3 mm godtas)',
              ],
            ],
            note: 'Uppgifterna kommer från varje tryckeris egen webbplats den 18 november 2026. Priserna är per exemplar utan frakt och ändras. Fråga tryckeriet innan du beställer, särskilt om format och omslag.',
          },
        },
        {
          title: 'Trycka ett enda exemplar',
          paragraphs: [
            'De här tre trycker utomlands och skriver att de trycker från ett exemplar. Priset ser du i deras kalkylatorer innan du beställer. Printhub och BoD har 21 × 21 cm bland sina format, så den kvadratiska boken från Inbunden behöver inte skalas om där.',
          ],
          table: {
            caption: 'Trycka en fotobok i ett exemplar, kontrollerat 16 december 2026',
            head: ['Tryckeri', 'Minsta antal', 'Format', 'Filkrav', 'Trycks i'],
            rows: [
              [
                '[Printhub](https://www.printhub.se/Tryckning-av-bocker)',
                '1 med mjuk pärm, 2 med hård pärm',
                '210 × 210 mm, A4 med flera',
                'PDF med utfall på 2 mm. Omslaget görs efter deras mall. Klammerhäftat går från 4 till 56 sidor',
                'Polen, leverans i hela Europa',
              ],
              [
                '[BoD](https://www.bod.se/trycka-en-bok)',
                '1',
                '21 × 21 cm, 21 × 29,7 cm med flera',
                'Två PDF-filer, en för sidorna och en för omslaget. Mjuk eller hård pärm från 24 sidor, häfte från 4 till 48 sidor',
                'Tyskland',
              ],
              [
                '[PrintItEasy](https://printiteasy.eu/sv/boktryck/fotobok-2/)',
                '1',
                'Väljs i deras kalkylator',
                'PDF i CMYK med utfall på 3 mm. Omslaget är en egen fil',
                'Nederländerna, leverans i hela Europa',
              ],
            ],
            note: 'Uppgifterna kommer från varje tryckeris egen webbplats den 16 december 2026. Vi har inte provtryckt hos dem.',
          },
        },
        {
          title: 'Fråga om omslaget och färgen',
          paragraphs: [
            'PDF:en från Inbunden har omslaget som första sida, sRGB-färg och 4 mm utfall. Tryckerierna ovan vill ofta ha omslaget som en egen fil, och PrintItEasy vill ha CMYK. Fråga dem om de kan anpassa filen, eller gör omslaget i deras eget verktyg.',
          ],
        },
        {
          title: 'Få formatet att stämma',
          paragraphs: [
            'Sidorna i PDF:en är 210 × 210 mm eller 210 × 280 mm efter skärning. Många tryckerier har 200 mm eller A4 som standard. Det finns tre sätt att lösa det:',
          ],
          bullets: [
            'Be om eget format. Ett digitaltryckeri kan ofta skära till 210 × 210 mm eller 210 × 280 mm, och då trycks filen i 100 %.',
            'Skala den kvadratiska boken till 200 × 200 mm. Be tryckeriet skala sidorna till 95 %. Proportionerna är desamma, så inget beskärs, och utfallet räcker fortfarande.',
            'Den stående boken (210 × 280 mm) har samma bredd som A4, så ett tryckeri som trycker A4 kan skära ner höjden. Den passar däremot inte 200 × 280 mm utan att beskäras, så fråga först.',
          ],
        },
        {
          title: 'Vad PDF:en innehåller',
          bullets: [
            'En PDF-sida per boksida, i läsordning, med omslaget som första sida.',
            'Skuret format 210 × 210 mm (kvadratiskt) eller 210 × 280 mm (stående), plus 4 mm utfall runt om. Trimboxen i filen visar var det ska skäras.',
            'Bilderna inbäddade som originalfilerna, utan omkomprimering. Text ligger minst 10 mm innanför skärkanten.',
            'Färg: RGB-bilder med en sRGB-profil (output intent), så att tryckeriet konverterar färgerna förutsägbart.',
          ],
        },
        {
          title: 'Vad du ska säga till tryckeriet',
          steps: [
            {
              title: 'Format och utfall',
              text: '"Skuret format 210 × 210 mm (eller 210 × 280 mm), 4 mm utfall ingår, trimbox satt." Om de skalar, be dem skala lika mycket på bredden och höjden.',
            },
            {
              title: 'Färg',
              text: '"RGB med sRGB-profil. Konvertera gärna till er tryckprofil." De flesta fototryckerier gör det automatiskt.',
            },
            {
              title: 'Sidantal',
              text: 'Fråga om sidantalet måste vara delbart med 4. Lägg i så fall till en eller ett par textsidor i Inbunden innan du laddar ner PDF:en.',
            },
            {
              title: 'Bindning',
              text: 'Häftning (klammerhäftning) fungerar för tunna böcker, oftast upp till omkring 48 till 64 sidor. Limbindning passar tjockare böcker. Layflat-bindning gör att uppslagen öppnar sig helt.',
            },
            {
              title: 'Papper',
              text: 'För bilder är ett bestruket papper på runt 150 till 200 g/m² en bra början. Silk eller matt papper ger mindre reflexer än blankt.',
            },
            {
              title: 'Omslag',
              text: 'Omslaget är första sidan i PDF:en. För en inbunden bok med tryckt omslag runt pärmarna behöver många tryckerier en separat omslagsfil med rygg, eller så gör du omslaget i deras eget verktyg. Fråga vad de behöver.',
            },
          ],
        },
        {
          title: 'Trycka i Stockholm, Göteborg eller Malmö',
          paragraphs: [
            'Vill du ha boken fort och slippa frakten kan du gå till ett digitaltryckeri där du bor. Sök på "digitaltryck" eller "trycka bok" och din stad, mejla PDF:en och be om pris på ett exemplar. I Stockholm kan du hämta beställningar hos Crimson i Hägersten. Fotoklok har utlämning i Skene i Västergötland.',
            'Tryckerier som mest trycker för företag tar ofta en startkostnad, så ett enda exemplar kan kosta mer än hos en fotobokstjänst. Be om pris på två eller tre exemplar också.',
          ],
        },
        {
          title: 'Skriva ut PDF:en hemma som häfte',
          paragraphs: [
            'En tunn bok går att skriva ut själv om skrivaren klarar dubbelsidig utskrift. I Adobe Acrobat väljer du Skriv ut och sedan Häfte (Booklet) bland valen för sidstorlek och hantering. Då läggs sidorna i rätt ordning för att vikas och häftas i ryggen. På Mac kan utskriftsdialogen ha ett val för att skriva ut som häfte, om skrivaren skriver ut dubbelsidigt.',
            'Hemskrivare skriver sällan ut ända ut i kanten, så utfallande bilder får en vit ram och sidorna blir mindre än 21 cm. För en bok du vill spara ger ett tryckeri ett betydligt bättre resultat. Tryckta böcker från Inbunden kommer snart.',
            'Vill du hellre ha lösa kopior än en bok? Se [framkalla bilder från Instagram](guidePrintPhotos). Osäker på vilken tjänst du ska välja? Se [fotobokstjänster för Instagram jämförda](guideCompare).',
          ],
        },
      ],
      faq: [
        {
          q: 'Var kan jag trycka en fotobok från en egen PDF?',
          a: 'Printhub, BoD och PrintItEasy trycker från ett exemplar (kontrollerat 16 december 2026). Fotoklok, Crimson och Solentro skriver att de trycker fotoböcker från kundens egen PDF (kontrollerat 18 november 2026). Ett digitaltryckeri där du bor kan också göra det. Fråga alltid om format, sidantal och omslag först.',
        },
        {
          q: 'Vad kostar det att trycka en fotobok från PDF?',
          a: 'Hos Fotoklok kostar en häftad bok i 200 × 200 mm 239 kr med 28 sidor och sedan 6 kr per sida, och minsta beställning är 3 exemplar. Crimson och Solentro lämnar offert. Kontrollerat 18 november 2026.',
        },
        {
          q: 'Kan jag trycka bara ett exemplar?',
          a: 'Ja. Printhub, BoD och PrintItEasy skriver att de trycker från ett exemplar. Hos Printhub gäller det böcker med mjuk pärm, för hård pärm är minsta antalet 2. Fotoklok kräver minst 3 exemplar för en egen PDF.',
        },
        {
          q: 'Kan jag trycka PDF:en på vilket tryckeri som helst?',
          a: 'PDF:en följer de vanliga trycknormerna (trimbox, utfall, inbäddade bilder, sRGB-profil), så tryckerier som tar emot PDF-filer kan trycka den. Det som skiljer sig åt är vilka format de erbjuder och hur de vill ha omslaget.',
        },
        {
          q: 'Varför blir det vita eller avskurna kanter?',
          a: 'Oftast har sidorna skalats för att passa ett annat format. Be tryckeriet skära vid trimboxen. De 4 mm utfall är till för att skäras bort.',
        },
        {
          q: 'Blir mina Instagram-bilder skarpa i tryck?',
          a: 'Instagram sparar bilder i upp till 1080 pixlars bredd. De blir bra på en halv eller en kvarts sida, men kan bli mjuka över en hel sida. Förhandsvisningen varnar för bilder som skulle bli oskarpa i tryck.',
        },
      ],
    },
    guideExportProblems: {
      title: 'Instagram-exporten fungerar inte? Så löser du det',
      description:
        'Kom Instagram-exporten som HTML, saknar den inlägg, går den inte att öppna eller är den för stor? Vad varje problem betyder och hur du löser det.',
      lead: 'De flesta problem med Instagrams dataexport beror på tre inställningar: formatet ska vara JSON, Medieobjekt ska vara ibockat och ZIP-filen ska laddas ner inom fyra dagar. Om något av det blev fel begär du en ny export med rätt inställningar. Det tar bara ett par minuter att be om.',
      sections: [
        {
          title: 'Exporten är i HTML-format',
          paragraphs: [
            'Instagram har två format: HTML för att läsa i en webbläsare och JSON för program. Inbunden behöver JSON för att kunna läsa datum, bildtexter och ordningen i karuseller. Begär exporten igen och välj Format: JSON. Stegen finns i [så laddar du ner din Instagram-data](guideInstagramExport).',
          ],
        },
        {
          title: 'Det finns inga inlägg i exporten',
          paragraphs: [
            'ZIP-filen gick att öppna, men det fanns inget i den. Det händer när Medieobjekt inte var ibockat. Under Anpassa information bockar du ur allt och bockar i Medieobjekt under Din Instagram-aktivitet. I vissa versioner av appen heter det Inlägg. Kolla också att du valde din Instagram-profil och inte bara ett Facebook-konto.',
          ],
        },
        {
          title: 'Filen går inte att öppna',
          paragraphs: [
            'Nedladdningen avbröts troligen, eller så hade länken redan gått ut. Länken i mejlet från Instagram fungerar i fyra dagar. Ladda ner ZIP-filen igen från mejlet, eller under Tillgängliga nedladdningar i Exportera din information. Har länken gått ut begär du en ny export.',
          ],
        },
        {
          title: 'Exporten kommer i flera delar',
          paragraphs: [
            'Stora konton får exporten uppdelad i flera ZIP-filer. Ladda ner alla och släpp dem på uppladdningssidan samtidigt. Inbunden läser dem som en export. Packa inte upp dem först.',
          ],
        },
        {
          title: 'Filen är för stor',
          paragraphs: [
            'Inbunden tar emot exporter på upp till 8 GB. Är din större begär du den igen med ett eget datumintervall, till exempel ett år i taget, eller med lägre mediekvalitet. Att bara välja Medieobjekt i stället för all din information gör också filen mycket mindre.',
          ],
        },
        {
          title: 'Mejlet kom aldrig',
          bullets: [
            'Kolla skräpposten och den mejladress som Instagram visade när du startade exporten.',
            'Titta under Tillgängliga nedladdningar i Exportera din information. Filen dyker upp där när den är klar.',
            'Vänta lite till. Det brukar ta några timmar, ibland en dag eller två, och Instagram säger att det kan ta upp till 30 dagar.',
          ],
        },
        {
          title: 'Några bilder hoppades över',
          paragraphs: [
            'Instagram-exporter innehåller normalt JPEG- och WebP-filer. Använder en bild ett annat format hoppar Inbunden över just den bilden och importerar resten. Videor och Reels kommer aldrig med, eftersom en bok är tryckt.',
          ],
        },
      ],
      faq: [
        {
          q: 'Ska jag välja HTML eller JSON för Instagram-exporten?',
          a: 'JSON. Det behåller datum, bildtexter och ordningen i karuseller i en form som program kan läsa. HTML är bara till för att titta på i en webbläsare.',
        },
        {
          q: 'Hur länge gäller nedladdningslänken från Instagram?',
          a: 'I fyra dagar. Efter det får du begära en ny export.',
        },
        {
          q: 'Måste jag packa upp exporten innan jag laddar upp den?',
          a: 'Nej. Ladda upp ZIP-filen som den är. Finns det flera delar släpper du alla samtidigt.',
        },
      ],
    },
    guidePrintPhotos: {
      title: 'Framkalla bilder från Instagram: format och pris',
      description:
        'Vilket format och vilken storlek som blir skarp när du framkallar Instagram-bilder, vad kvadratiska kopior kostar hos svenska fotolabb och när en bok är bättre.',
      lead: 'För att framkalla bilder från Instagram laddar du först ner dem, antingen en och en från mobilen eller alla på en gång med Instagrams dataexport. Instagram sparar bilderna 1080 pixlar breda, vilket blir skarpt i 10 × 10 cm och bra upp till ungefär 13 × 13 cm. Kvadratiska kopior i 10 × 10 cm kostar från ungefär 1,40 till 4 kr styck hos svenska fotolabb, plus frakt. Är det fler än en handfull bilder är en fotobok lättare att spara än en hög med kopior.',
      sections: [
        {
          title: 'Steg 1: Få ut bilderna ur Instagram',
          paragraphs: [
            'Instagram har ingen knapp för att framkalla eller skriva ut, och hos de flesta fotolabb laddar du upp bilderna själv från mobilen eller datorn.',
            'Gäller det några få bilder hittar du dem ofta redan i mobilens bildmapp som heter Instagram. Vill du ha alla dina bilder är dataexporten det säkra sättet: Instagram mejlar dig en ZIP-fil med allt du har lagt upp. [Så laddar du ner alla dina bilder från Instagram](guideInstagramExport) visar varje steg.',
            'Har du kvar originalbilderna i mobilen eller kameran, använd dem till stora förstoringar. De har oftast betydligt fler pixlar än kopiorna Instagram sparar.',
          ],
        },
        {
          title: 'Steg 2: Välj en storlek som passar Instagrams format',
          paragraphs: [
            'En kopia blir skarp vid ungefär 300 pixlar per tum och ser fortfarande bra ut vid ungefär 200. Instagram sparar bilder med högst 1080 pixlars bredd, och höjden beror på formatet du valde när du lade upp bilden:',
          ],
          table: {
            caption: 'Instagrams bildformat och hur stort de går att framkalla',
            head: ['Format', 'Pixlar', 'Skarpt (300 ppi)', 'Bra (200 ppi)', 'Passar kopia'],
            rows: [
              ['Kvadrat 1:1', '1080 × 1080', '9 × 9 cm', '14 × 14 cm', '10 × 10 eller 13 × 13 cm'],
              [
                'Stående 4:5',
                '1080 × 1350',
                '9 × 11 cm',
                '14 × 17 cm',
                '10 × 13 eller 13 × 18 cm, beskärs lite',
              ],
              ['Stående 3:4', '1080 × 1440', '9 × 12 cm', '14 × 18 cm', '10 × 13 cm, 9 × 12 cm'],
              [
                'Liggande 1,91:1',
                '1080 × 566',
                '9 × 5 cm',
                '14 × 7 cm',
                '10 × 15 cm med vit kant eller beskärning',
              ],
            ],
            note: 'Måtten är avrundade. 3:4 finns på Instagram sedan maj 2025. En kopia i 10 × 10 cm av en kvadratisk Instagram-bild får ungefär 274 pixlar per tum, och en i 13 × 13 cm ungefär 211.',
          },
        },
        {
          title: 'Steg 3: Jämför fotolabben',
          paragraphs: [
            'Alla labben nedan framkallar kvadratiska bilder som du laddar upp själv. Priserna gäller den minsta kvadratiska storleken och sjunker ofta när du beställer fler.',
          ],
          table: {
            caption: 'Kvadratiska kopior hos svenska fotolabb, kontrollerat 18 november 2026',
            head: ['Fotolabb', 'Kvadratiska storlekar', 'Pris', 'Frakt'],
            rows: [
              [
                '[Smartphoto](https://www.smartphoto.se/bilder-fotoforstoring-fotohaften/kvadratiska-bilder)',
                '10 × 10, 11 × 11, 13 × 13 cm',
                '10 × 10: 1,49 kr styck vid 10 till 49 bilder, 1,39 kr vid 50 till 99',
                '49 till 59 kr',
              ],
              [
                '[Önskefoto](https://www.onskefoto.se/framkalla-bilder)',
                '10 × 10, 13 × 13 cm',
                '10 × 10 från 1,59 kr styck',
                '65 kr',
              ],
              [
                '[OdenLab](https://www.odenlab.se/digitala-fotokopior/kvadratiska-bilder/)',
                '10 × 10 upp till 30 × 30 cm',
                '10 × 10: 4 kr styck från 2 bilder, 3,50 kr vid 100',
                'Inte kontrollerat',
              ],
              [
                '[ifolor](https://www.ifolor.se/)',
                '10 × 10 cm',
                '99 kr för 24 bilder (ungefär 4 kr styck)',
                'Inte kontrollerat',
              ],
              [
                '[Pixum](https://www.pixum.se/)',
                '10 × 10 och 13 × 13 cm som retrobilder',
                'Set om 25 bilder från 289 kr',
                '69 kr',
              ],
              [
                '[CEWE](https://www.cewe.se/bilder/framkalla-instagram-bilder.html)',
                '12,7 × 12,7 cm',
                'Set om 16 bilder från 159 kr',
                'Tillkommer',
              ],
            ],
            note: 'Priserna är från varje labbs egen webbplats den 18 november 2026, inklusive moms, och ändras ofta. Kampanjer är inte medräknade. Kolla hos labbet innan du beställer.',
          },
        },
        {
          title: 'Lösa kopior eller en bok?',
          paragraphs: [
            'Lösa kopior passar när du ska rama in några bilder, sätta upp dem på väggen eller fylla ett album. Kvadratiska kopior i 10 × 10 cm passar Instagrams kvadratiska inlägg utan beskärning.',
            'För ett års inlägg, en resa eller ett barns första år håller en fotobok ordning på allt, med datum och bildtexter. Inbunden gör en bok av din Instagram-export och ger dig en tryckfärdig PDF för {price}, oavsett antal sidor, som du kan [trycka på ett tryckeri](guidePrint). Med en till fyra bilder per sida får varje bild en storlek där den blir skarp. Se [så gör du en fotobok av Instagram](guideInstagramBook).',
          ],
        },
      ],
      faq: [
        {
          q: 'Vilket format ska jag välja när jag framkallar Instagram-bilder?',
          a: 'Kvadratiska inlägg passar 10 × 10 cm eller 13 × 13 cm. Stående inlägg (4:5 eller 3:4) passar 10 × 13 cm bäst. Liggande inlägg behöver en vit kant eller beskärning för att passa 10 × 15 cm.',
        },
        {
          q: 'Hur stort kan jag framkalla en Instagram-bild?',
          a: 'Instagram sparar bilder i upp till 1080 pixlars bredd. Det blir skarpt i ungefär 9 till 10 cm bredd och ser bra ut upp till ungefär 13 cm. Större än så kan bilden se mjuk ut på nära håll.',
        },
        {
          q: 'Vad kostar det att framkalla bilder från Instagram?',
          a: 'Kvadratiska kopior i 10 × 10 cm kostar från ungefär 1,40 till 4 kr styck hos de svenska fotolabb vi kollade den 18 november 2026, plus frakt på 49 till 69 kr.',
        },
        {
          q: 'Kan fotolabbet hämta bilderna direkt från Instagram?',
          a: 'Ofta inte. Hos de flesta labb vi kollade laddar du upp bilderna från mobilen eller datorn. Ladda ner dem från Instagram först.',
        },
        {
          q: 'Kan jag framkalla bilder från någon annans Instagram?',
          a: 'Bara med deras tillåtelse, och de behöver skicka bilderna till dig. Dataexporten fungerar bara för ditt eget konto.',
        },
        {
          q: 'Framkallar Inbunden lösa bilder?',
          a: 'Nej. Inbunden gör fotoböcker som tryckfärdig PDF. Du kan trycka PDF:en på vilket tryckeri som helst.',
        },
      ],
    },
    guideYearBook: {
      title: 'Så gör du en årsbok av ditt Instagram',
      description:
        'Gör en fotobok av ditt år från dina Instagram-inlägg: när du ska börja, hur du väljer bilderna och hur det blir en tradition varje år.',
      lead: 'En årsbok samlar årets Instagram-inlägg i en fotobok. Begär din Instagram-export, kryssa för året i Inbunden och ladda ner boken som tryckfärdig PDF. PDF:en kostar lika mycket oavsett hur många sidor året blir, så ett fullt år kostar inte mer än ett lugnt.',
      sections: [
        {
          title: 'Steg 1: Begär exporten i god tid',
          paragraphs: [
            'Instagram behöver några timmar, ibland en dag eller två, för att ta fram exporten. Be om den i början av januari, eller en vecka innan du vill ha boken. Välj hela perioden och JSON, och välj sedan året i Inbunden. [Så laddar du ner din Instagram-data](guideInstagramExport) visar varje steg.',
          ],
        },
        {
          title: 'Steg 2: Kryssa för året och rensa',
          paragraphs: [
            'Inbunden grupperar dina inlägg per månad, så att du kan kryssa för årets tolv månader med några klick. Kryssa sedan ur det som inte hör hemma: dubbletter, skärmdumpar och sådant du lade upp för någon annans skull.',
            'En bok rymmer upp till 999 bilder. Som riktmärke, med en till fyra bilder per sida, blir 100 bilder ungefär 35 till 50 sidor och 300 bilder ungefär 100 till 150.',
          ],
        },
        {
          title: 'Steg 3: Ge varje månad en början',
          bullets: [
            'Lägg till en textsida för varje månad eller årstid, med namnet och några ord.',
            'Använd en utfallande sida för månadens bästa bild.',
            'Slå på datum under bilderna så att boken läses som en dagbok.',
            'Sätt en bild från december, eller årets bästa, på omslaget och skriv en titel, till exempel "2026".',
          ],
        },
        {
          title: 'Steg 4: Gör det till en tradition',
          paragraphs: [
            'Behåll samma format varje år, kvadratiskt 21 × 21 cm eller stående 21 × 28 cm, så att böckerna ser bra ut tillsammans i bokhyllan. Inbunden sparar dina bilder i 3 månader, och varje ny bok ger 3 månader till, så du kan göra en bok till varje familjemedlem, eller ett extra exemplar, utan att importera igen.',
            'När boken är klar [trycker du PDF:en](guidePrint) var du vill. Många familjer ger årsboken som [julklapp](guideChristmas) till mormor och farmor.',
          ],
        },
      ],
      faq: [
        {
          q: 'Hur många bilder får plats i en årsbok?',
          a: 'Upp till 999 bilder i en bok. Med en till fyra bilder per sida blir 200 bilder ungefär 70 till 100 sidor.',
        },
        {
          q: 'Kostar en tjockare bok mer?',
          a: 'Inte PDF:en. Den har ett pris oavsett antal sidor. Att trycka den kostar mer ju fler sidor den har.',
        },
        {
          q: 'Kan jag göra boken innan året är slut?',
          a: 'Ja. Gör en för första halvåret i sommar och en för andra halvåret i januari.',
        },
      ],
    },
    guideGift: {
      title: 'En fotobok från Instagram i present',
      description:
        'Gör en fotobok av ditt Instagram i present till mor- och farföräldrar, en partner eller en vän: idéer, hur lång tid det tar och hur du hinner i tid.',
      lead: 'En fotobok av ditt Instagram är en enkel och personlig present: bilderna är redan valda och daterade. Räkna med några dagar totalt. Instagram behöver några timmar till en dag eller två för exporten, själva boken tar under en timme och tryckningen beror på tryckeriet. PDF:en från Inbunden kostar {price} oavsett antal sidor.',
      sections: [
        {
          title: 'Idéer som fungerar bra',
          bullets: [
            'Familjens år till mormor och morfar eller farmor och farfar, med datum under bilderna.',
            'Ert år tillsammans till en partner, med en textsida för varje årstid.',
            'Ett barns första år, månad för månad.',
            'En resa eller en sommar, som en tunn bok med stora bilder.',
            'En födelsedagsbok till en vän, av inläggen ni har delat genom åren.',
          ],
        },
        {
          title: 'Hur lång tid det tar',
          steps: [
            {
              title: 'Begär Instagram-exporten',
              text: 'Ungefär två minuter, sedan behöver Instagram några timmar, ibland en dag eller två. Se [så laddar du ner din Instagram-data](guideInstagramExport).',
            },
            {
              title: 'Gör boken',
              text: 'Välj bilderna, justera layouten och lägg till en textsida med en hälsning. Oftast under en timme.',
            },
            {
              title: 'Tryck den',
              text: 'Ett tryckeri i närheten kan ofta trycka på några dagar. Fotobokstjänster på nätet behöver oftast en vecka eller mer, så kolla leveranstiderna före jul. [Utskriftsguiden](guidePrint) går igenom vad du ska be om.',
            },
          ],
        },
        {
          title: 'Ont om tid?',
          paragraphs: [
            'PDF:en går att ladda ner direkt efter att du har betalat. Du kan ge den som fil, eller skriva ut en enda sida som kort och lämna över boken senare.',
          ],
        },
        {
          title: 'Vems bilder kan du använda?',
          paragraphs: [
            'Instagrams dataexport fungerar bara för ditt eget konto. För att göra en bok av någon annans inlägg behöver den personen begära exporten och skicka ZIP-filen till dig, och då är överraskningen förstörd. En bok med dina egna bilder av personen fungerar lika bra.',
          ],
        },
      ],
      faq: [
        {
          q: 'Hur lång tid tar det att göra en fotobok av Instagram?',
          a: 'Räkna med några dagar: Instagram-exporten tar några timmar till en dag eller två, boken under en timme och tryckningen beror på tryckeriet.',
        },
        {
          q: 'Kan jag skriva en hälsning i boken?',
          a: 'Ja. Lägg till en textsida var som helst i boken, till exempel direkt efter omslaget.',
        },
        {
          q: 'Kan jag ge bort PDF:en utan att trycka den?',
          a: 'Ja. PDF:en är din att dela eller trycka, och den går att ladda ner från ditt Inbunden-konto.',
        },
      ],
    },
    guideSaveInstagram: {
      title: 'Radera Instagram? Spara dina bilder först',
      description:
        'Ladda ner en kopia av dina Instagram-bilder, bildtexter och datum innan du raderar eller inaktiverar kontot, och vad du kan göra med filerna sedan.',
      lead: 'Innan du raderar Instagram laddar du ner din data under Kontocenter → Din information och dina behörigheter → Exportera din information. Välj hela perioden, JSON och högsta mediekvalitet, och vänta på mejlet med nedladdningslänken. Spara ZIP-filen på ett säkert ställe. När kontot är raderat kan Instagram inte skicka en ny kopia.',
      sections: [
        {
          title: 'Radera eller inaktivera?',
          paragraphs: [
            'Inaktiverar du kontot göms profilen tills du loggar in igen. Inläggen finns kvar hos Instagram och kommer tillbaka när du gör det. Raderar du kontot försvinner det och allt i det för gott. Instagram ger dig 30 dagar att ångra dig efter att du har begärt radering, sedan raderas kontot.',
            'Ladda ner din data först, vilket du än väljer. Det är gratis och tar ett par minuter att begära.',
          ],
        },
        {
          title: 'Vad du ska ta med',
          bullets: [
            'Allt: låt all information vara ibockad om du också vill ha meddelanden, kommentarer, stories och följare. Filen blir stor, men det är den enda fullständiga kopian du får.',
            'Bara bilderna: bocka bara i Medieobjekt. Filen blir mycket mindre, och det är allt du behöver för en fotobok.',
            'Hela perioden, JSON och högsta mediekvalitet, oavsett vad du tar med. JSON håller ihop datum och bildtext med varje bild.',
          ],
        },
        {
          title: 'Begär exporten i mobilen',
          paragraphs: [
            'Stegen nedan väljer bara Medieobjekt, vilket räcker för en fotobok. Vill du ha en fullständig kopia hoppar du över steg 5 och låter allt vara ibockat.',
          ],
          exportSteps: 'mobile',
        },
        {
          title: 'Ladda ner den i tid',
          paragraphs: [
            'Instagram mejlar dig när exporten är klar, oftast inom några timmar, ibland en dag eller två. Nedladdningslänken fungerar bara i fyra dagar. Vänta tills du har ZIP-filen på din egen enhet innan du raderar kontot.',
            'Gick något fel? Se [problem med Instagram-exporten och hur du löser dem](guideExportProblems).',
          ],
        },
        {
          title: 'Spara den säkert',
          bullets: [
            'Lägg ZIP-filen på två ställen, till exempel datorn och en molntjänst eller en extern hårddisk.',
            'Du behöver inte packa upp eller sortera den. ZIP-filen är originalet, och verktyg som Inbunden läser den som den är.',
            'Instagram sparar kopior av dina bilder med högst 1080 pixlars bredd. Har du kvar originalen i mobilen eller kameran, spara dem också. De blir skarpare i tryck.',
          ],
        },
        {
          title: 'Gör en bok av arkivet',
          paragraphs: [
            'En ZIP-fil på en hårddisk glöms lätt bort. Vill du se bilderna igen kan du ladda upp exporten till Inbunden, välja de år du vill ha och ladda ner en tryckfärdig PDF för {price}. Du kan göra boken långt efter att kontot är borta, så länge du har ZIP-filen. Se [så gör du en fotobok av ditt Instagram](guideInstagramBook), eller [Instagram till PDF](guideInstagramPdf) om vad filen innehåller.',
          ],
        },
      ],
      faq: [
        {
          q: 'Kan jag få tillbaka mina bilder efter att jag har raderat Instagram?',
          a: 'Bara under de 30 dagarna innan raderingen går igenom, genom att logga in igen. Sedan är kontot och bilderna borta, så ladda ner din data innan du raderar.',
        },
        {
          q: 'Följer bildtexter och datum med i exporten?',
          a: 'Ja. I JSON-format har varje inlägg sitt datum och sin bildtext. Stories, kommentarer och meddelanden följer bara med om du väljer dem.',
        },
        {
          q: 'Är Inbunden en säkerhetskopia av mitt Instagram?',
          a: 'Nej. Inbunden sparar dina bilder i 3 månader så att du kan göra böcker, sedan raderas de. Spara ZIP-filen själv.',
        },
      ],
    },
    guideChristmas: {
      title: 'En fotobok från ditt Instagram i julklapp',
      description:
        'Gör en fotobok av året på Instagram i julklapp: när du ska börja, hur du hinner före tryckeriernas sista dag och vad du gör om du är sent ute.',
      lead: 'En fotobok av årets Instagram-bilder är en personlig julklapp, och bilderna är redan valda och daterade. Börja senast i slutet av november om du vill ha en tryckt bok. Begär Instagram-exporten först, den tar några timmar till en dag eller två. Själva boken gör du på under en timme, och resten av tiden går till tryckningen.',
      sections: [
        {
          title: 'När du ska börja',
          steps: [
            {
              title: 'Slutet av november: begär Instagram-exporten',
              text: 'Det tar två minuter att begära och några timmar till en dag eller två innan den kommer. Se [så laddar du ner din Instagram-data](guideInstagramExport).',
            },
            {
              title: 'Början av december: gör boken',
              text: 'Välj årets inlägg, kolla layouten och lägg till en textsida med en hälsning efter omslaget. Oftast under en timme.',
            },
            {
              title: 'Första halvan av december: beställ tryckningen',
              text: 'Fotobokstjänster på nätet har egna sista beställningsdagar före jul, ofta i mitten av december, och de har mycket att göra. Ett tryckeri i närheten kan ofta trycka på några dagar. Kolla sista dagen innan du börjar, inte efteråt. PostNords sista inlämningsdag före jul 2026 är den 21 eller 22 december för paket inom Sverige, beroende på tjänst, och den 18 december för 1:a-klassbrev. Kolla PostNords egen lista innan du räknar med ett datum.',
            },
          ],
        },
        {
          title: 'Idéer till boken',
          bullets: [
            'En personlig julklapp till mormor eller farmor: familjens år, med datum och bildtexter under bilderna.',
            'Ert år tillsammans till en partner, med en textsida för varje årstid.',
            'Ett barns år, månad för månad, till resten av släkten.',
            'Årets bästa resa, som en tunn bok med stora bilder.',
          ],
        },
        {
          title: 'Julklappsrim till fotoboken',
          paragraphs: [
            'En fotobok behöver inte många ord. Två rim som får plats på etiketten: ”Tolv månader, hundra bilder, ett år. Bläddra och minns hur fort tiden går.” Eller: ”Ingen skärm och ingen laddare här. Bara bilder på dem du har kär.”',
          ],
        },
        {
          title: 'Sent ute? Ge PDF:en',
          paragraphs: [
            'PDF:en går att ladda ner så fort du har betalat, även på julafton. Skriv ut en sida som kort, lägg den under granen och tryck hela boken efter helgerna när tryckerierna har lugnat ner sig. [Presentguiden](guideGift) har fler idéer.',
          ],
        },
        {
          title: 'Vad det kostar',
          paragraphs: [
            'PDF:en kostar {price} oavsett antal sidor, så ett år med 300 bilder kostar lika mycket som en resa med 30. Tryckningen betalar du till det tryckeri du väljer, och priset beror på format, sidor och bindning. [Utskriftsguiden](guidePrint) går igenom vad du ska be om.',
          ],
        },
      ],
      faq: [
        {
          q: 'När är sista dagen att göra en fotobok i julklapp?',
          a: 'För en tryckt bok beror det på tryckeriet. Fotobokstjänster på nätet slutar ofta ta emot julbeställningar i mitten av december. Själva PDF:en kan du göra och ladda ner vilken dag som helst, även på julafton.',
        },
        {
          q: 'Kan jag göra en fotobok av någon annans Instagram?',
          a: 'Bara med deras export, eftersom Instagram bara låter dig ladda ner ditt eget konto. En bok med dina egna bilder av personen fungerar lika bra och behåller överraskningen.',
        },
        {
          q: 'Hur många bilder ska en fotobok i julklapp ha?',
          a: 'Någonstans mellan 40 och 150 bilder ger en bok som känns fyllig utan att bli tung. En bok rymmer upp till 999 bilder.',
        },
      ],
    },
    guideCompare: {
      title: 'Fotobok från Instagram: 12 tjänster jämförda 2026',
      description:
        'Tolv fotobokstjänster jämförda för bilder från Instagram: hur bilderna kommer in, billigaste boken och vad du får. Kontrollerat 18 november 2026.',
      lead: 'Fotobokstjänster får in Instagram-bilder på fyra olika sätt sedan Meta stängde Instagram Basic Display API i december 2024. MySocialBook ansluter till kreatörs- och företagskonton. LikeBound och PixxiBook skriver att de läser en offentlig profil utifrån användarnamnet. Squared.one och Inkifi skriver att du ansluter ditt Instagram-konto. De flesta andra, som Chatbooks, Once Upon och CEWE, låter dig ladda upp bilderna själv. Inbunden läser Instagrams egen dataexport från alla konton, även privata, och ger dig en tryckfärdig PDF.',
      sections: [
        {
          title: 'Två sorters tjänster',
          paragraphs: [
            'De flesta fotobokstjänster säljer en tryckt bok. Du får in bilderna, placerar dem i deras redigerare och de trycker och skickar boken. Det passar om du vill ha en färdig bok hemskickad.',
            'Inbunden utgår i stället från dina Instagram-inlägg. Tjänsten läser exporten du får från Instagram, gör layouten i datumordning med dina bildtexter och säljer resultatet som en tryckfärdig PDF för {price}. Du bestämmer själv var den ska tryckas. Tryckta böcker från Inbunden kommer snart.',
          ],
        },
        {
          title: 'Snabb översikt',
          table: {
            caption: 'Fotobokstjänster för Instagram-bilder, kontrollerat 18 november 2026',
            head: ['Tjänst', 'Så kommer Instagram-bilderna in', 'Billigaste boken', 'Vad du får'],
            rows: [
              [
                'Inbunden',
                'Ladda upp Instagrams dataexport. Alla konton, även privata. Kontot behöver inte vara offentligt',
                '{price} för PDF:en, oavsett antal sidor',
                'Tryckfärdig PDF med layout från dina inlägg, med bildtexter',
              ],
              [
                '[MySocialBook](https://www.mysocialbook.com/pages/instagram-book-photobook)',
                'Ansluter till Instagram. Bara kreatörs- och företagskonton',
                'Anger från 12 dollar. Böckerna har 25 till 500 sidor',
                'Tryckt bok, mjuk eller hård pärm',
              ],
              [
                '[LikeBound](https://likebound.com/sv-SE/)',
                'Skriver att de läser en offentlig profil utifrån användarnamnet, utan inloggning. Ett privat konto måste göras offentligt en stund',
                'Från 319 kr, inbunden 28 × 21,5 cm',
                'Tryckt bok, trycks i USA, fri frakt',
              ],
              [
                '[PixxiBook](https://pixxibook.com/instagram-book)',
                'Skriver att du anger adressen till ditt Instagram. Bara offentligt innehåll',
                'Från 32,50 euro för en inbunden bok med 50 sidor',
                'Tryckt bok',
              ],
              [
                '[Squared.one](https://www.squared.one/instagram-photo-book)',
                'Skriver att du ansluter ditt Instagram-konto. Kontotyp anges inte',
                'Häftad från 203 kr, minst 20 sidor',
                'Tryckt bok',
              ],
              [
                '[Inkifi](https://inkifi.com/us/photo-books/instagram-photo-book.html)',
                'Skriver att de ansluter direkt till ditt Instagram-konto. Kontotyp anges inte',
                'Häftad från 18,49 pund, 24 till 200 sidor',
                'Tryckt bok',
              ],
              [
                '[Chatbooks](https://chatbooks.com/)',
                'Ingen Instagram-import sedan 2024. Ladda upp från mobilen',
                '26 dollar för en häftad bok på 15 × 15 cm med 20 till 60 sidor',
                'Tryckt bok, skickas till Sverige',
              ],
              [
                '[Once Upon](https://onceupon.photo/sv-se)',
                'Ladda upp från mobil, dator eller Google Foto',
                '210 kr för en häftad bok på 20 × 20 cm med 20 sidor',
                'Tryckt bok',
              ],
              [
                '[ifolor](https://www.ifolor.se/)',
                'Ladda upp från mobil eller dator',
                'Från 99 kr för en presentbok på 13 × 13 cm',
                'Tryckt bok, e-bok (ePub) som tillval. Skriver att de inte har PDF',
              ],
              [
                '[CEWE](https://www.cewe.se/)',
                'Ladda upp. Tipsar om Instagram-mappen i mobilen',
                'Från 99 kr för en bok på 15 × 15 cm med 26 sidor',
                'Tryckt bok',
              ],
              [
                '[Smartphoto](https://www.smartphoto.se/)',
                'Ladda upp från mobil, dator, Google Foto eller Facebook',
                'Från 109 kr (Mini)',
                'Tryckt bok, trycks i Belgien',
              ],
              [
                '[Fotoklok](https://fotoklok.se/)',
                'Ladda upp',
                '199 kr för en häftad bok på 15 × 20 cm med 28 sidor',
                'Tryckt bok, trycks i Sverige. Trycker även din egen PDF',
              ],
            ],
            note: 'Priserna är ordinarie lägsta priser på varje tjänsts egen webbplats den 18 november 2026, utan kampanjkoder och utan frakt. De ändras ofta, så kolla hos tjänsten innan du beställer. ”Skriver” betyder att vi har läst uppgiften på tjänstens webbplats men inte testat den med ett konto.',
          },
        },
        {
          title: 'Så har vi jämfört',
          paragraphs: [
            'Vi gör Inbunden, så läs det här som en jämförelse skriven av en av tjänsterna i den. Den 18 november 2026 läste vi tre saker på varje tjänsts egen webbplats: hur Instagram-bilderna kommer in, ordinarie lägsta pris för en bok utan kampanjkoder och vad du får. Vi har inte beställt böcker eller testat importen med riktiga konton. Tjänsterna säljer olika format och sidantal, så de lägsta priserna är startpunkter och inte en jämförelse av likvärdiga böcker.',
            'Har vi fel eller är något inaktuellt? Mejla hello@inbunden.com så rättar vi det.',
          ],
        },
        {
          title: 'När Inbunden passar dig',
          bullets: [
            'Dina bilder finns på Instagram och du vill ha dem i datumordning, med bildtexter, utan att placera varje bild för hand.',
            'Ditt konto är privat eller personligt, och du vill inte göra det offentligt eller byta kontotyp för att få en bok.',
            'Du vill ha en fil som är din och som du kan trycka var som helst, fler gånger.',
            'Du har många bilder. PDF:en kostar lika mycket med 30 sidor som med 300.',
          ],
        },
        {
          title: 'När en annan tjänst passar bättre',
          bullets: [
            'Du vill få en tryckt bok hemskickad och slippa tryckeriet. Inbunden trycker inte böcker än.',
            'Din profil är offentlig och du vill ha den snabbaste vägen till en tryckt bok: tjänsterna som läser en offentlig profil behöver ingen export.',
            'Dina bästa bilder finns i mobilen eller kameran, inte på Instagram. Originalfiler blir skarpare i tryck än Instagrams kopior.',
            'Du vill ha en mycket liten bok eller ett speciellt format, som en presentbok på 13 × 13 cm.',
            'Du vill ha lösa kopior, inte en bok. Se [framkalla bilder från Instagram](guidePrintPhotos).',
          ],
        },
        {
          title: 'Finns det ett ”bäst i test” för fotobok från Instagram?',
          paragraphs: [
            'Inte som vi har hittat. De svenska tester av fotoböcker som vi har läst jämför tryck, papper och redigerare hos de stora tjänsterna, inte hur du får in bilder från Instagram. Den här sidan är ingen oberoende test: den är skriven av oss som gör Inbunden och visar vad varje tjänst själv uppger. Vill du veta mer om bakgrunden, se [varför importen från Instagram slutade fungera](guideImportStopped).',
          ],
        },
        {
          title: 'Trycka en PDF från Inbunden',
          paragraphs: [
            'PDF:en fungerar på alla tryckerier och tjänster på nätet som tar emot PDF-filer. [Guiden om att trycka](guidePrint) nämner tryckerier vid namn och går igenom vad du ska be om.',
          ],
        },
      ],
      faq: [
        {
          q: 'Vilka fotobokstjänster kan hämta bilder direkt från Instagram?',
          a: 'Den 18 november 2026 ansluter MySocialBook till kreatörs- och företagskonton. LikeBound och PixxiBook skriver att de läser offentliga profiler utifrån användarnamnet. Squared.one och Inkifi skriver att du ansluter ditt Instagram-konto, utan att ange vilka kontotyper som fungerar. Chatbooks slutade 2024. Inbunden använder Instagrams dataexport, som fungerar för alla konton.',
        },
        {
          q: 'Vilken fotobok från Instagram fungerar med ett privat konto?',
          a: 'Inbunden fungerar med privata konton, och du behöver inte göra kontot offentligt. Du laddar ner din egen data från Instagram och laddar upp den. Tjänster som läser en offentlig profil ber dig göra kontot offentligt en stund, och tjänster som ansluter via Instagrams API kräver ett kreatörs- eller företagskonto.',
        },
        {
          q: 'Vad är billigaste sättet att göra en fotobok av Instagram?',
          a: 'De billigaste tryckta böckerna börjar på ungefär 99 kr för en liten bok. PDF:en från Inbunden kostar {price} oavsett antal sidor, och tryckningen betalar du till det tryckeri du väljer.',
        },
        {
          q: 'Kan jag få min fotobok som PDF?',
          a: 'Inbunden säljer boken som PDF. ifolor har en e-bok i ePub-format och skriver att de inte har PDF. På de andra tjänsternas boksidor hittade vi inget PDF-alternativ.',
        },
      ],
    },
    guideImportStopped: {
      title: 'Därför slutade importen från Instagram fungera',
      description:
        'Meta stängde Instagram Basic Display API den 4 december 2024, så fotoboksappar kan inte längre läsa personliga konton. Det här fungerar fortfarande 2026.',
      lead: 'Fotoboksappar förlorade sin import från Instagram den 4 december 2024, när Meta stängde Instagram Basic Display API. Sedan dess låter Instagram bara utomstående appar läsa kreatörs- och företagskonton. Inbunden påverkas inte, eftersom vi läser din egen dataexport, och det fungerar med alla konton, även privata. Ett personligt konto har fortfarande tre vägar till en bok: ladda ner din egen data från Instagram, skicka inläggen till Google Foto eller använda en tjänst som läser offentliga profiler.',
      sections: [
        {
          title: 'Vad som hände',
          paragraphs: [
            'Fram till 2024 kunde en fotoboksapp be dig logga in på Instagram och sedan hämta dina bilder via Instagram Basic Display API. Den 4 september 2024 [meddelade Meta](https://developers.facebook.com/blog/post/2024/09/04/update-on-instagram-basic-display-api/) att det skulle stängas, och den 4 december 2024 stängdes det. Meta erbjöd ingen ersättning för personliga konton.',
            'Kvar finns Instagrams API för professionella konton. Enligt Metas dokumentation måste de som använder en app som bygger på det ha ett professionellt Instagram-konto, alltså ett kreatörs- eller företagskonto.',
            'Chatbooks, som hade hämtat bilder från Instagram, skrev till sina kunder i oktober 2024 att de inte längre kunde hämta bilder, bildtexter och datum från Instagram. Nu utgår de från uppladdade bilder.',
          ],
        },
        {
          title: 'Det här fungerar 2026',
          table: {
            caption: 'Sätt att få in Instagram-bilder i en fotobok, kontrollerat 18 november 2026',
            head: ['Väg', 'Fungerar för', 'Bildtexter och datum', 'Bra att veta'],
            rows: [
              [
                'Din egen dataexport',
                'Alla konton, även privata',
                'Ja, båda',
                'Instagram behöver några timmar till ett par dagar för att ta fram filen. Inbunden läser den som den är',
              ],
              [
                'Överföring till Google Foto',
                'Alla konton, även privata',
                'Inga bildtexter. Datumet kan bli dagen för överföringen',
                'Går fortare än exporten, men inläggen kommer fram som vanliga bilder',
              ],
              [
                'Anslut ett professionellt konto',
                'Kreatörs- och företagskonton',
                'Beror på tjänsten',
                'Så fungerar MySocialBook. Byter du från ett personligt konto kan det inte längre vara privat',
              ],
              [
                'Offentlig profil via användarnamn',
                'Offentliga konton',
                'Beror på tjänsten',
                'LikeBound, PixxiBook och BlookUp skriver att de fungerar så. Ett privat konto måste göras offentligt först',
              ],
              [
                'Ladda upp bilderna själv',
                'Alla',
                'Nej',
                'Fungerar hos alla fotobokstjänster. Du placerar och sorterar bilderna för hand',
              ],
            ],
            note: 'Vi läste varje tjänsts egen webbplats den 18 november 2026 och har inte testat importen med riktiga konton.',
          },
        },
        {
          title: 'Väg 1: Din egen dataexport',
          paragraphs: [
            'Alla Instagram-konton kan ladda ner en kopia av sina egna inlägg. Det är din rätt till din egen data och ingen appkoppling, så API-ändringen påverkade den inte. Du begär exporten i Kontocenter, Instagram mejlar en ZIP-fil och filen innehåller varje bild med bildtext och datum. [Så laddar du ner alla dina bilder från Instagram](guideInstagramExport) visar varje steg.',
            'Inbunden är byggt kring den filen. Du laddar upp ZIP-filen, bockar för inläggen du vill ha och får en tryckfärdig PDF för {price}, i datumordning och med bildtexter om du vill. Se [så gör du en fotobok av Instagram](guideInstagramBook).',
          ],
        },
        {
          title: 'Väg 2: Överföring till Google Foto',
          paragraphs: [
            'Instagram kan kopiera dina inlägg direkt till Google Foto. Det går fort och fungerar för privata konton, men bildtexterna följer inte med och bilderna får ofta datumet för överföringen. [Guiden om Google Foto](guideGooglePhotos) förklarar hur.',
          ],
        },
        {
          title: 'Väg 3: Byt till ett professionellt konto',
          paragraphs: [
            'Du kan byta ett personligt konto till kreatörs- eller företagskonto i Instagrams inställningar, och byta tillbaka senare. Ett professionellt konto kan inte vara privat, så dina inlägg är offentliga så länge bytet gäller. Är kontot privat av en anledning är dataexporten den bättre vägen.',
          ],
          bullets: [
            {
              text: 'Inbunden kan också ansluta direkt till ett kreatörs- eller företagskonto. Du loggar in på Instagrams egen sida.',
              when: 'connect',
            },
          ],
        },
        {
          title: 'Väg 4: Tjänster som läser offentliga profiler',
          paragraphs: [
            'Vissa tjänster ber bara om ditt användarnamn och läser det som syns offentligt på profilen. Det kräver ingen inloggning, men fungerar inte för privata konton om du inte gör dem offentliga en stund. [Jämförelsen](guideCompare) visar vilka tjänster som skriver att de fungerar så och vad deras böcker kostar.',
          ],
        },
      ],
      faq: [
        {
          q: 'Varför kan jag inte ansluta mitt Instagram till en fotoboksapp längre?',
          a: 'För att Meta stängde Instagram Basic Display API den 4 december 2024. Appar kan nu bara läsa kreatörs- och företagskonton via Instagrams API, inte personliga konton.',
        },
        {
          q: 'Går det inte att göra en fotobok av Instagram längre?',
          a: 'Jo. Du kan ladda ner din egen data från Instagram och ladda upp den till en tjänst som läser den, till exempel Inbunden. Det fungerar för alla konton, även privata.',
        },
        {
          q: 'Måste jag göra kontot offentligt eller byta till kreatörskonto?',
          a: 'Inte om du använder dataexporten. Anslutning via Instagrams API kräver ett kreatörs- eller företagskonto, och tjänster som läser profilen via användarnamn kräver att den är offentlig.',
        },
        {
          q: 'Har Chatbooks slutat med Instagram?',
          a: 'Ja. Chatbooks skrev i oktober 2024 att de inte längre kunde hämta bilder från Instagram efter att Meta stängt API:et. Nu utgår de från uppladdade bilder.',
        },
      ],
    },
    guideInstagramPdf: {
      title: 'Instagram till PDF: spara dina inlägg i en fil',
      description:
        'Fyra sätt att göra en PDF av Instagram-inlägg: skriv ut ett inlägg från webbläsaren, skriv ut exporten, använd ett tillägg eller få en färdig bok som PDF.',
      lead: 'Instagram har ingen knapp för att spara som PDF. Gäller det ett enda inlägg öppnar du det i en webbläsare och skriver ut det till PDF. Gäller det allt du har lagt upp laddar du ner din Instagram-data och gör en PDF av den. Inbunden gör det sista steget åt dig: tjänsten läser exporten och ger dig en PDF, upplagd som en bok i datumordning med bildtexter och datum, för {price}.',
      sections: [
        {
          title: 'Fyra sätt att få en PDF',
          table: {
            caption: 'Sätt att göra en PDF av Instagram-inlägg',
            head: ['Metod', 'Passar för', 'Vad du får'],
            rows: [
              [
                'Skriv ut ett inlägg från webbläsaren',
                'Ett enstaka inlägg',
                'Öppna inlägget på instagram.com, välj Skriv ut och sedan Spara som PDF. Du får sidan som den ser ut på skärmen',
              ],
              [
                'Skriv ut din dataexport',
                'En enkel förteckning över allt',
                'Begär exporten i HTML-format, öppna sidan med inlägg i en webbläsare och skriv ut den till PDF. Lång, oformaterad och med små bilder',
              ],
              [
                'Ett webbläsartillägg',
                'Några inlägg med gilla-markeringar och kommentarer',
                'Vissa tillägg sparar inlägg eller ett flöde som PDF-sidor. De behöver åtkomst till ditt inloggade Instagram, så läs vad de ber om',
              ],
              [
                'En bok som PDF från Inbunden',
                'Ett år, en resa eller hela kontot, som du vill spara eller trycka',
                'En PDF med omslag, en till fyra bilder per sida, bildtexter och datum, i 21 × 21 cm eller 21 × 28 cm',
              ],
            ],
          },
        },
        {
          title: 'Så gör du boken som PDF',
          steps: [
            {
              title: 'Ladda ner din Instagram-data',
              text: 'Exportera dina inlägg som JSON med högsta mediekvalitet i Kontocenter. Instagram mejlar en ZIP-fil inom några timmar till ett par dagar. Se [så laddar du ner alla dina bilder från Instagram](guideInstagramExport).',
            },
            {
              title: 'Ladda upp ZIP-filen och välj inläggen',
              text: 'Inbunden visar dina inlägg per månad och år. Bocka för hela perioder eller enstaka bilder, upp till 999 bilder i en PDF.',
            },
            {
              title: 'Kolla varje sida',
              text: 'Sidorna läggs ut åt dig i datumordning. Byt layout, flytta bilder, lägg till textsidor och slå av eller på bildtexter och datum.',
            },
            {
              title: 'Ladda ner PDF:en',
              text: 'Betala {price} en gång och ladda ner filen. Du kan ladda ner den igen senare och dela en länk till den.',
            },
          ],
        },
        {
          title: 'Vad PDF:en innehåller',
          bullets: [
            'En sida per boksida, med omslaget först.',
            'Dina bilder som originalfilerna från exporten, utan omkomprimering.',
            'Bildtext och datum under varje bild, om du vill. Videor, kommentarer och antal gilla-markeringar följer inte med.',
            'Tryckfärdiga sidor med 4 mm utfall och trimbox, så samma fil fungerar på skärmen och hos ett tryckeri. Se [trycka fotobok från PDF](guidePrint).',
          ],
        },
        {
          title: 'En PDF som minne innan du raderar Instagram',
          paragraphs: [
            'Ska du lämna Instagram är en PDF lättare att öppna om tio år än en ZIP-fil med lösa filer. Spara ZIP-filen också, eftersom den är det fullständiga originalet. [Spara dina Instagram-bilder innan du raderar kontot](guideSaveInstagram) går igenom i vilken ordning du gör sakerna.',
          ],
        },
      ],
      faq: [
        {
          q: 'Hur gör jag en PDF av mina Instagram-inlägg?',
          a: 'För ett inlägg öppnar du det i en webbläsare och skriver ut till PDF. För många inlägg laddar du ner din Instagram-data och laddar upp ZIP-filen till Inbunden, som lägger ut inläggen som en PDF med bildtexter och datum.',
        },
        {
          q: 'Kan jag få hela mitt Instagram-konto som en PDF?',
          a: 'Ja, upp till 999 bilder per PDF med Inbunden. Har du fler gör du en PDF per år eller period. Varje PDF kostar {price}.',
        },
        {
          q: 'Följer bildtexter och kommentarer med?',
          a: 'Bildtexter och datum gör det, om du slår på dem. Kommentarer och antal gilla-markeringar gör det inte, eftersom boken görs av dina egna inlägg i dataexporten.',
        },
        {
          q: 'Behöver jag lämna ut mitt Instagram-lösenord?',
          a: 'Nej. Du laddar själv ner din data från Instagram och laddar upp filen. Inbunden loggar aldrig in på ditt konto.',
        },
      ],
    },
  },
};
