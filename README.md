# Vigoris – app instalável

Casca do app do Vigoris para instalar no celular (PWA). Ela carrega a página dos alunos de cada personal, que roda no Google Apps Script.

Link do aluno: `https://felipesb750.github.io/vigoris-app/?p=<código do personal>` (o código é criado pela planilha em "2. Conectar a página" e guardado no servidor de atualizações). Também aceita `?d=<código da implantação>`.

No iPhone: abrir no Safari > Compartilhar > Adicionar à Tela de Início.

## Dois apps, duas pastas

- `aluno/` – app do aluno (Vigoris). `manifest.webmanifest`, escopo `./aluno/`.
- `prof/` – app do professor (Vigoris Prof). `manifest-prof.webmanifest`, escopo `./prof/`.
- `index.html` na raiz só redireciona: link com `?prof=` vai para `prof/`, o resto para `aluno/`. Links antigos continuam valendo.

No Android o Chrome separa os apps instalados pela pasta (escopo). Se os dois ficarem na mesma pasta, o Chrome acha que o app do aluno "já está instalado" quando o do professor está, e vice-versa.
