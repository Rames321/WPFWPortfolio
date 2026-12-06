Mijn werkwijze gaat als volgt zijn.

Ik ga een 
Index.html
Projecten.html
blog.html
README.md
CSS/
    style.css
Images/
    Projecten/
    Blog/

DIt zal voornu opdracht 1 mijn begin zijn.

------------

Voor opdracht 3
Heb ik de volgende keuzes gemaakt:
.net versie 10
ASP.NET web API met controllers
SWAGGER

- Ik ga controllers gebruiken 
omdat ik dit vorig jaar heb gehad en de lagenmodel hier goed op aansluiten. Bij controllers staat alles netjes gegroepeerd en niet klat onderelkaar zoals minimal api. En bij de controllers is de validatie automatisch terwijl bij minimal api je dat zelf moet toevoegen. 


- Ik kies voor migratie en niet voor ensurecreated 
omdat bij ensurecreate de database bij een nieuwveld alles verwijderd en opnieuw erin doet. Terwijl bij migratie je alle data bewaart en bij een nieuw veld hij de data houd maar de nieuwe erbij voegt. De vaste waardes bij migratie herinnnert die waardoor het niet verwijderd word. Dit is veel beter omdat ik dan niet alle blogposts en projects kwijt ben bij een nieuw veld.


- En nu beginnen aan de API bouwen.

- Hoe zou je migratie kunnen gebruiken: stel je doet kolum toevoegen in project.cs dan doe je 
dotnet ef migrations add (verzinnaam)
dotnet ef database update

- uitleg van de backend:
Wanneer persoon bij swagger iets aanklikt gaat het eerst naar de controller.
De controller stuurt de melding door naar de service en van service naar Data en dan naar de DTO / SQL server. 

- Mijn lagen:
 /Controllers: Hier komen de handelingen binnen en ook weer naar buiten met codes bv 404
 /Services: Hier zit de logica is de schakel tussen de database en client
 /Data: Hier word er contact gemaakt met de SQL server om alles duidelijk door tegeven
 /Models: Zijn de tabellen in de SQL server
 /Dto's: CRUD word hier gedaan per type dto
 /Migraties: Hier worden migraties en versies bijgehouden 
 /program.cs: Hier word alles geactiveerd bv swagger.

 - Hoe starten
 Stap 1: 
 Start de docker SQL server. Ik gebruik migraties dus de data blijft bestaan.

 Stap 2:
 cd backend/Api
dotnet user-secrets set "ConnectionStrings:Default" 'Server=localhost,1433;Database=PortfolioDb;User Id=sa;Password=WACHTWOORD;TrustServerCertificate=True'
Daarna vul je dat in terminal in met je docker wachtwoord

Stap 3: 
dotnet ef database update (Word de database aangemaakt)

Stap 4:
Dotnet run
http://localhost:5064/swagger Kun je dan openen en is het klaar.

- Nieuwe veld toevoegen:
1.Veld toevoegen in models
2.`dotnet ef migrations add (Naam)
3.`dotnet ef database update
4.Het veld ook toevoegen aan de DTO's en de mapping in de service

-------------

Opdracht 4

- Rechten: 
Ik heb gast editor en admin gast mag GET alleen editor en admin alles.
Nieuwe gebruiker krijgt gast.

Hoe start zie hierboven opdracht 3.

Hoe maak je editor of admin?
- Eerst maak je een post via register min 6 letters wachtwoord

- Ga naar DBeaver  voer deze query's uit.

- (alle id's zien)
SELECT Id, Email FROM AspNetUsers;

- (Id betekenissen)
Geef de rol (`'2'` = Editor, `'3'` = Admin):

- (Admin/editor maken)
INSERT INTO AspNetUserRoles (UserId, RoleId)
VALUES ('ID_VAN_DE_GEBRUIKER', '3');

- (editor/admin verwijderen)
DELETE FROM AspNetUserRoles
WHERE UserId = 'ID_VANGEBRUIKER'
  AND RoleId = '3';


- Opnieuw inloggen en dan is het goed

Ik heb de coverage gemeten met coverlet via dotnet test. Ik tel de API-code mee,
maar niet de gegenereerde migraties, omdat die geen eigen logica bevatten.

Resultaat: 98,6% van de regels en 92,5% van de takken.

Alle CRUD-routes, controllers en de project- en blogpostservices zijn volledig gedekt.
Niet gedekt zijn drie veiligheidspaden in AuthService:
- het terugdraaien van een account als het toekennen van de rol Gast mislukt;
- een gebruiker die niet gevonden wordt in GetByEmailAsync;
- een gebruiker zonder e-mailadres.

Deze paden zijn via een normaal HTTP-verzoek niet te bereiken. Ze vangen alleen
onverwachte fouten op, dus ik heb er geen kunstmatige tests voor geschreven.

Een hoge coverage bewijst niet dat er geen fouten zijn. Daarom controleren mijn tests
ook de response, de data in de database en geweigerde verzoeken.

Migratie:
dotnet ef migrations add AddIdentity

dotnet ef database update

Tests:
- dotnet test backend/Portfolio.slnx


- rm -rf /tmp/portfolio-coverage

dotnet test Portfolio.slnx --collect:"XPlat Code Coverage" --results-directory /tmp/portfolio-coverage -- DataCollectionRunSettings.DataCollectors.DataCollector.Configuration.ExcludeByFile="**/Migrations/*.cs"

reportgenerator -reports:"/tmp/portfolio-coverage/*/coverage.cobertura.xml" -targetdir:/tmp/portfolio-coverage/report -reporttypes:Html

open /tmp/portfolio-coverage/report/index.html

-------------

Opdracht 5

- Wat:
Een React-frontend (Vite, JavaScript) in de map frontend/ die mijn eigen API gebruikt.
Projecten en blogposts komen uit SQL Server via de API, niet meer uit projectendata.js.
Extra library: alleen react-router.

- Mappen in frontend/src:
 /api: alle fetch-aanroepen (request.js, projects.js, blogposts.js, auth.js). Componenten doen zelf geen fetch.
 /components: herbruikbare stukken (Layout, kaarten, formulieren, Veld, Melding, ApiFoutMelding, AlleenBewerkers)
 /pages: één component per route
 /context: GebruikerContext, hier staat wie er ingelogd is en met welke rol

- Hoe starten (2 terminals):
Stap 1: Docker SQL server starten (container portfolio-sql).

Stap 2 (terminal 1, de API):
cd backend/Api
dotnet ef database update
dotnet run
De API draait dan op http://localhost:5064 (Swagger op /swagger).

Stap 3 (terminal 2, React):
cd frontend
npm install
npm run dev
Open http://localhost:5173

- Routes in React:
/projecten, /projecten/:id, /projecten/nieuw, /projecten/:id/bewerken
/blog, /blog/:id, /blog/nieuw, /blog/:id/bewerken
/inloggen, /registreren
alles wat niet bestaat -> pagina niet gevonden

- Nieuwe routes in de API voor opdracht 5:
GET /api/auth/me      -> wie is er ingelogd + rollen (401 als niemand)
POST /api/auth/logout -> uitloggen (204)
Hiermee weet React na verversen (F5) nog steeds wie er ingelogd is.

- Testrollen:
Gast: alles bekijken, niks wijzigen. Elk nieuw account is Gast.
Editor en Admin: ook toevoegen, wijzigen en verwijderen.
Editor/Admin maken gaat met de SQL hierboven bij opdracht 4. Daarna opnieuw inloggen.

- Hoe werkt de proxy:
In frontend/vite.config.js staat dat alles wat met /api begint door Vite wordt doorgestuurd naar http://localhost:5064.
React doet dus fetch('/api/projects') en de browser denkt dat alles van localhost:5173 komt.
Daardoor heb ik geen CORS nodig en wordt de login-cookie gewoon meegestuurd (credentials: 'include').
De proxy werkt alleen bij npm run dev, niet in productie.

- Login en cookies:
Inloggen geeft een HttpOnly-cookie van ASP.NET Identity. JavaScript kan die niet lezen.
Ik sla niks op in localStorage, geen wachtwoord en geen token.
De knoppen voor toevoegen/wijzigen/verwijderen verbergen is alleen voor de gebruiker,
de echte beveiliging is [Authorize(Policy = KanBewerken)] in de API (401 = niet ingelogd, 403 = verkeerde rol).

- Waar je op moet letten bij deployment (cookies en CSRF):
1. Zet frontend en API het liefst op hetzelfde domein (bv. de API onder /api via een reverse proxy, net als de Vite-proxy nu).
   Dan blijft de cookie "same-site" en heb je geen CORS nodig.
2. Draait de frontend op een ander domein, dan moet de API CORS toestaan voor alleen dat domein met AllowCredentials,
   en moet de cookie SameSite=None en Secure krijgen. Dan wordt CSRF wel een risico.
3. Altijd HTTPS gebruiken en de cookie op Secure zetten, anders kan iemand de cookie onderscheppen.
4. CSRF: omdat inloggen met een cookie werkt, stuurt de browser die cookie automatisch mee, ook als een andere site een verzoek doet.
   Nu beschermt SameSite=Lax (standaard) tegen POST/PUT/DELETE vanaf andere sites. Bij SameSite=None moet je
   antiforgery-tokens van ASP.NET Core toevoegen. Daarnaast verandert GET bij mij nooit data, dat helpt ook.
5. Geen geheimen in de frontend: de connection string staat in user-secrets en hoort in productie in omgevingsvariabelen.

- Testen:
dotnet test backend/Portfolio.slnx  (58 tests, ook voor /me en /logout)
cd frontend && npm run build
cd frontend && npm run lint
