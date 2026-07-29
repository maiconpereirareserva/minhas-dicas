# GamePath

GamePath é um PWA estático para organizar guias, missões, progresso, favoritos, anotações, dúvidas pessoais, dicas próprias e perfis de controles para jogos de PC e console. Não exige cadastro, servidor ou banco de dados externo.

## Jogos incluídos

- SnowRunner
- NBA 2K24
- Madden NFL 22
- Euro Truck Simulator 2
- Red Dead Redemption 2
- RoadCraft
- Assassin’s Creed Odyssey
- The Last of Us Part II
- Grand Theft Auto V — GTA V

## Recursos implementados

- Aplicação responsiva para celular, tablet e computador.
- Instalação como PWA em modo standalone.
- Service Worker, cache essencial e página offline.
- Navegação por hash, compatível com subdiretórios do GitHub Pages.
- Apresentação inicial com plataforma, tema, spoilers e jogos favoritos.
- Biblioteca de jogos com pesquisa, filtros, ordenação, favoritos e visualização em cards ou lista.
- Páginas individuais com visão geral, missões, guias, dicas, Minha Dica, controles, notas, favoritos e FAQs.
- Missões com status, objetivos internos, percentual, datas, tempo e observações.
- Guias com modo passo a passo e progresso local.
- Pesquisa global em conteúdos públicos e pessoais.
- Controle de spoilers nos textos marcados.
- Favoritos e coleções personalizadas.
- Notas, dúvidas e dicas pessoais armazenadas localmente.
- Perfis de controle por jogo e dispositivo, com detecção de entradas repetidas.
- Lista completa e editável de comandos do Euro Truck Simulator 2.
- Comparação lado a lado de dois perfis.
- Exportação e importação de backup completo ou parcial em JSON.
- Compartilhamento pela Web Share API ou cópia para a área de transferência.
- Tema claro, escuro ou automático; tamanho de texto e redução de animações.
- Histórico, estatísticas locais e changelog.

## Tecnologias

- HTML5 semântico
- CSS3 responsivo
- JavaScript moderno com módulos ES
- IndexedDB para dados pessoais maiores
- LocalStorage para preferências simples
- Service Worker e Web App Manifest
- Gamepad API quando disponível
- Web Share API quando disponível

Não há dependências de produção, bundler ou framework.

## Executar localmente

Service Workers exigem `localhost` ou HTTPS. Não abra o `index.html` diretamente pelo explorador de arquivos.

```bash
python -m http.server 8080
```

Acesse `http://localhost:8080/`.

Também pode usar:

```bash
npx serve .
```

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie todo o conteúdo desta pasta para a raiz do repositório.
3. Confirme que a branch principal se chama `main`.
4. Abra **Settings → Pages**.
5. Em **Build and deployment**, escolha **GitHub Actions**.
6. O workflow `.github/workflows/pages.yml` validará e publicará o projeto.
7. Após a publicação, atualize `robots.txt` e `sitemap.xml`, substituindo `SEU-USUARIO` e `SEU-REPOSITORIO`.

Os caminhos do aplicativo são relativos e funcionam em endereços como:

```text
https://usuario.github.io/nome-do-repositorio/
```

## Publicação manual

Em **Settings → Pages**, também é possível escolher **Deploy from a branch**, selecionar `main` e a pasta `/root`.

## Domínio personalizado

1. Configure o domínio em **Settings → Pages → Custom domain**.
2. Adicione o arquivo `CNAME` na raiz com o domínio, por exemplo `app.exemplo.com`.
3. Ajuste o DNS conforme as instruções apresentadas pelo GitHub.
4. Atualize as URLs do sitemap e Open Graph quando necessário.

## Estrutura

```text
/
├── index.html
├── 404.html
├── offline.html
├── manifest.json
├── service-worker.js
├── robots.txt
├── sitemap.xml
├── README.md
├── LICENSE
├── assets/
│   ├── css/styles.css
│   ├── js/app.js
│   ├── js/db.js
│   ├── js/utils.js
│   ├── icons/
│   └── images/covers/
├── data/
│   ├── games.json
│   ├── categories.json
│   ├── guides.json
│   ├── missions.json
│   ├── tips.json
│   ├── controls.json
│   ├── control-presets.json
│   ├── faq.json
│   └── changelog.json
├── docs/
└── .github/workflows/pages.yml
```

## Como adicionar um jogo

1. Acrescente um objeto em `data/games.json` com `id` único, nome, plataformas, dispositivos, categorias, cores e capa.
2. Adicione a capa em `assets/images/covers/`.
3. Acrescente as categorias em `data/categories.json`.
4. Crie uma entrada correspondente em `data/controls.json`.
5. Adicione guias, missões, dicas e FAQs usando o mesmo `gameId`.
6. Altere a versão em `service-worker.js`, `assets/js/app.js` e `data/changelog.json`.
7. Teste e publique.

### Modelo mínimo de jogo

```json
{
  "id": "novo-jogo",
  "name": "Novo Jogo",
  "shortName": "Novo Jogo",
  "platforms": ["PC"],
  "devices": ["Teclado", "Mouse", "Controle"],
  "color": "#22d3ee",
  "accent": "#155e75",
  "description": "Descrição curta.",
  "cover": "assets/images/covers/novo-jogo.svg",
  "categories": ["Início", "Missões", "Controles"]
}
```

## Como adicionar um guia

Edite `data/guides.json` e use um identificador único:

```json
{
  "id": "novo-jogo-guia-1",
  "gameId": "novo-jogo",
  "title": "Título do guia",
  "summary": "Resumo",
  "category": "Início",
  "platforms": ["PC"],
  "difficulty": "Fácil",
  "spoiler": false,
  "updated": "2026-07-28",
  "steps": [
    {"title": "Etapa 1", "text": "Instrução"}
  ],
  "alerts": [],
  "commonErrors": []
}
```

## Como adicionar uma missão

Edite `data/missions.json`:

```json
{
  "id": "novo-jogo-missao-1",
  "gameId": "novo-jogo",
  "name": "Nome da missão",
  "chapter": "Capítulo",
  "region": "Região",
  "type": "Principal",
  "description": "Descrição",
  "prerequisites": [],
  "rewards": [],
  "difficulty": "Médio",
  "estimatedMinutes": 30,
  "spoiler": false,
  "objectives": ["Objetivo 1"],
  "steps": ["Passo 1"],
  "commonErrors": []
}
```

## Como cadastrar comandos e dispositivos

Edite `data/controls.json`. Cada jogo possui `devices` e `actions`.

```json
{
  "gameId": "novo-jogo",
  "devices": ["Teclado", "Controle"],
  "actions": [
    {"id": "acelerar", "name": "Acelerar", "required": true}
  ]
}
```

O aplicativo apenas registra a associação informada pelo usuário. Não cria macros, não executa scripts e não altera arquivos do jogo.

## Atualizar o PWA

Em toda versão publicada:

1. Altere `VERSION` em `service-worker.js`.
2. Altere a versão do objeto `APP` em `assets/js/app.js`.
3. Adicione uma entrada em `data/changelog.json`.
4. Faça commit e publique.
5. O Service Worker removerá caches antigos durante a ativação.

Para forçar uma limpeza durante desenvolvimento, abra DevTools → Application → Storage → Clear site data. Em produção, evite pedir que usuários apaguem dados, pois isso também remove IndexedDB.

## Backup e restauração

Abra **Minha área → Backups**.

- **Exportar tudo** cria um JSON com versão, data, identificador e dados.
- Backups parciais podem conter somente dicas, controles, progresso ou notas.
- A importação pode mesclar ou substituir.
- O importador verifica o identificador do aplicativo e ignora lojas desconhecidas.
- Nenhum script é executado.

## Armazenamento local

IndexedDB contém:

- favoritos
- progresso
- anotações
- dicas pessoais
- dúvidas pessoais
- perfis de controle
- histórico
- coleções
- marcações offline
- rascunhos

LocalStorage contém preferências simples, como tema, plataforma e spoilers.

## Solução de problemas

### O botão Instalar não aparece

O navegador só dispara o evento de instalação quando o site está em HTTPS, possui Manifest válido, Service Worker ativo e ainda não foi instalado. No iPhone, use o menu Compartilhar do Safari.

### O conteúdo antigo continua aparecendo

Altere a versão do cache, publique novamente e recarregue a página. Em desenvolvimento, remova o Service Worker antigo pelas ferramentas do navegador.

### O PWA não abre em um subdiretório

Mantenha os caminhos relativos. Não troque `./service-worker.js` ou `data/*.json` por caminhos iniciados em `/`.

### A importação falhou

Confirme que o arquivo é JSON, contém `appId: "br.com.gamepath.pwa"` e um objeto `data`.

### Dados foram apagados

Restaure o último backup JSON. Dados locais não são sincronizados automaticamente entre aparelhos.

## Limitações atuais

- O projeto inclui conteúdo inicial demonstrativo e uma arquitetura pronta para expansão; não contém um banco editorial completo de todas as missões oficiais dos nove jogos.
- Imagens anexadas a notas e dicas não foram ativadas nesta versão para evitar consumo excessivo de armazenamento e complexidade de backup binário.
- PDF e imagem de compartilhamento dependem da impressão do navegador; não há gerador interno de PDF.
- A Gamepad API varia conforme navegador, sistema e permissões.
- O iOS possui regras próprias de instalação, armazenamento e atualização de PWAs.
- Não existe sincronização em nuvem, colaboração ou painel administrativo, por decisão de arquitetura.

## Checklist antes de publicar

Consulte `docs/CHECKLIST-TESTES.md`.

## Licença

MIT. Marcas e nomes de jogos pertencem aos respectivos titulares. As capas incluídas são composições abstratas originais, sem artes oficiais.
