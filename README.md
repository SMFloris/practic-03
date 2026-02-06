Acest repository demonstrează testarea automată a aplicațiilor web folosind Playwright, atât prin scripturi Node.js tradiționale, cât și prin integrarea cu AI prin protocolul MCP (Model Context Protocol).
## Ce este acest repository?

Acest proiect arată două moduri de a testa site-ul JPetStore (un magazin de animale online):

1. Testare clasică - Scripturi Node.js care rulează în mod tradițional
2. Testare cu AI - Folosind OpenCode și MCP pentru a controla browserul prin instrucțiuni naturale

## Structura proiectului

```
practic-03/
├── README.md              # Documentație
├── package.json           # Dependențe (playwright)
├── opencode.json          # Configurație MCP pentru OpenCode
├── test.js                # Test manual (clasic)
├── basic_test.js          # Test generat de AI
└── prompts/
    └── basic_test.md      # Instrucțiuni pentru AI
```

## Cum funcționează?

### Testarea clasică (test.js)

Scriptul tradițional se conectează la un server Playwright care rulează în Docker și execută pași predefiniți:

```
// Se conectează la serverul Playwright din Docker
const browser = await chromium.connect("ws://localhost:3000");
const page = await browser.newPage();
// Navighează pe site
await page.goto('https://petstore.octoperf.com/');
// Interacțiuni cu pagina
await page.getByText("Enter the Store").click();
// ... etc
```

### Testarea cu ajutorul AI-ului

#### Configurația MCP (opencode.json)

Această configurație permite OpenCode să controleze browserul prin AI:
```
{
  mcp: {
    playwright: {
      type: local,
      command: [docker, run, -i, --rm, --init, 
                  --pull=always, mcr.microsoft.com/playwright/mcp],
      enabled: true
    }
  }
}
```

Ce face MCP? MCP (Model Context Protocol) este un protocol care permite modelelor AI (ca mine) să interacționeze direct cu browserul. În loc să scrii cod, poți da instrucțiuni în limbaj natural!

#### Testarea cu AI (prompts/basic_test.md)

Când rulezi opencode . și spui "Follow the instructions in @prompts/basic_test.md", AI-ul:

1. Pornește browserul prin MCP
2. Urmează instrucțiunile în limbaj natural: "Go to https://petstore.octoperf.com"
3. Interacționează cu site-ul: "add in the cart a male dalmatian"
4. Generează automat codul Playwright în basic_test.js
Cum să folosești?
Testare clasică:
# 1. Pornește Playwright în Docker
docker run -p 3000:3000 --rm --init -it --workdir /home/pwuser \
  --user pwuser mcr.microsoft.com/playwright:v1.58.0-noble \
  /bin/sh -c "npx -y playwright@1.58.0 run-server --port 3000 --host 0.0.0.0"
# 2. Instalează dependențele
npm install
# 3. Rulează testul
node test.js
Testare cu AI (OpenCode + MCP):
# 1. Descarcă imaginea MCP
docker pull mcr.microsoft.com/playwright/mcp
# 2. Pornește OpenCode
opencode .
# 3. Spune-i AI-ului:
"Follow the instructions in @prompts/basic_test.md"
# 4. AI-ul va naviga pe site și va genera basic_test.js automat
# 5. Rulează testul generat
node basic_test.js

Fluxul de lucru cu AI
```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Tu spui:      │────▶│   OpenCode      │────▶│  MCP Playwright │
│ "Adaugă un     │     │   (AI)          │     │  (Docker)       │
│  dalmatian în  │     │                 │     │                 │
│  coș"          │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘
                                                        │
                              ┌────────────────────────┘
                              ▼
                       ┌─────────────────┐
                       │ Browser real    │
                       │ (Chromium)      │
                       │ vizibil         │
                       └─────────────────┘
                              │
                              ▼
                       ┌─────────────────┐
                       │ basic_test.js   │
                       │ (cod generat)   │
                       └─────────────────┘
```


## De ce e util?
- Dezvoltatori: Pot scrie rapid teste fără să inspecteze manual elementele HTML
- QA Engineers: Pot descrie testele în limbaj natural
- Product Managers: Pot vedea vizual cum funcționează aplicația prin screenshot-uri
- Colaborare: AI-ul generează cod reproductibil pe care îl poți modifica ulterior

## Concluzie
Acest repository arată cum AI-ul transformă testarea automată: în loc să scrii cod manual pentru fiecare interacțiune, poți pur și simplu descrie ce vrei să testezi, iar AI-ul generează codul Playwright pentru tine!
MCP (Model Context Protocol) este puntea care permite AI-ului să controleze un browser real, făcând testarea mai accesibilă și mai rapidă.
