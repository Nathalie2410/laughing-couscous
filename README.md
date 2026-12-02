# Boerman Training & Coaching

Een statische Nederlandstalige website. HTML, CSS en JavaScript; geen packagebeheer, backend of bouwstap. De geoptimaliseerde bronfoto’s en lettertypen worden lokaal geladen. De uitklapnavigatie gebruikt JavaScript; zonder JavaScript blijven de links zichtbaar.

## Lokaal bekijken

Start in de projectmap `python3 -m http.server 8000 --directory public` en bezoek `http://localhost:8000`. De gewone lokale server past de Azure-routering en HTTP-headers niet toe.

## Publiceren via Azure Static Web Apps

1. Zet de inhoud van dit project in de hoofdmap van een GitHub-repository met branch `main`. Neem de verborgen map `.github` mee.
2. Maak in het Azure-portaal een **Static Web App** aan. Kies je abonnement, resourcegroep, naam en gewenste regio/abonnementstype. Kies bij **Deployment source** voor **Other (Overig)**: dit project bevat al de GitHub Actions-workflow. Gebruik de **deployment token** als autorisatiemethode.
3. Open de resource en kies **Manage deployment token**. Kopieer het token naar de repository onder **Settings → Secrets and variables → Actions → New repository secret**. Gebruik exact de naam `AZURE_STATIC_WEB_APPS_API_TOKEN`. Voeg dit token nooit toe aan de bronbestanden.
4. Start **Publiceer op Azure Static Web Apps** in het tabblad **Actions**, of push een wijziging naar `main`. De workflow uploadt `public/` rechtstreeks (`app_location: public`, `skip_app_build: true`, lege API- en outputlocaties). Er is geen SPA-router of fallback nodig: de links verwijzen naar ankers in één document.
5. Open de Azure-URL uit **Overview**. Controleer de pagina en open een niet-bestaand pad om de aangepaste 404 te controleren. Probeer ook de mail- en telefontoepassing op een echt toestel: de browser draagt deze acties over aan een geschikte app en verstuurt niets automatisch.
6. Voor een eigen domein: open **Custom domains** bij de Static Web App, voeg het domein toe en gebruik de exacte DNS-records die Azure geeft. Voor `www` is dit doorgaans een CNAME naar het Azure-adres; een hoofddomein kan aparte validatie en een door je provider ondersteund record vereisen. Azure levert HTTPS automatisch na succesvolle domeinvalidatie. Controleer de eigen HTTPS-URL na DNS-propagatie.

Microsoft Learn: https://learn.microsoft.com/azure/static-web-apps/build-configuration · https://learn.microsoft.com/azure/static-web-apps/custom-domain

## Inhoud aanpassen

- `public/index.html`: teksten, tarieven, links en volgorde van de secties.
- `public/assets/styles.css`: kleuren, typografie, beeldverhoudingen en responsive indeling.
- `public/assets/menu.js`: alleen het mobiele uitklapmenu.
- `public/assets/img/`: SVG-logo, watermerk, iconen en responsive WebP-foto’s.
- `public/staticwebapp.config.json`: beveiligingsheaders en 404-pagina.

## Vóór publicatie: tekstpunten ter bevestiging

De ontwerptekst en prijzen zijn overgenomen zonder de onderstaande punten op eigen initiatief te verbeteren:

- Bij **02. Personal training** eindigt een zin op “We besteden aandacht aan je voeding en”. De volgende alinea begint met een vergelijkbare uitleg over betrokkenheid buiten de trainingen. Lever desgewenst de juiste eindtekst aan.
- De kop “Soepeler bewegen en weken aan je mobiliteit” lijkt “werken” te bedoelen.
- In het afsluitende tekstblok staat “samen kijken jullie wat bij jou past”; controleer of je hier “samen kijken we” bedoelt.
- De vermelding “inclusief 9% BTW” en alle bedragen volgen het ontwerp. Controleer vóór livegang of de btw-vermelding zo moet blijven en of je bij de pakketprijzen een betaalperiode wilt vermelden.
- Fontnamen zijn niet aangeleverd; Anton en Montserrat zijn lokaal gebundelde benaderingen. Licenties staan in `public/assets/fonts/`.
