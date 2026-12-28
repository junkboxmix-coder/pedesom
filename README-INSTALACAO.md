# euDj v1.22 — Peça sua música (jukebox do bar/festa)

Sistema de pedidos de música para bar/festa: o cliente escaneia o QR, pede
pelo celular, o administrador aprova no caixa e a música toca no telão (YouTube
incorporado, sem baixar nada). Três visões só, cada uma com endereço direto: **#cliente**, **#telao** e
**#dono** (ex.: `.../pedesom/#telao`). O sistema se chama **euDj**, mas o
endereço continua `/pedesom/` de propósito, para não quebrar QR já impresso.
O QR do cliente já aponta para
`#cliente`. No telão, o vídeo ocupa a tela inteira na horizontal, com
painel sobreposto à esquerda (tocando agora e lista de espera), QR do
cliente fixo no canto inferior esquerdo e
botões **Tela cheia**, **Ocultar painel** e **Sair**.

Primeiro uso pensado: festa na **VIP Conveniência** — o jukebox toca
**antes, no intervalo e depois** da atração. Ele **não substitui DJ nem
cantor**: durante a atração, o administrador toca em **Pausar pedidos** e a fila
fica guardada.

> Estado desta entrega: **pronto localmente, não publicado e não
> sincronizando**. Sem o `firebaseConfig` preenchido, o sistema abre em
> **modo teste local** (um aparelho só, aviso na tela). Só vira sistema de
> verdade depois dos passos abaixo, com publicação conferida no link.

## Novidades da v1.22 — pacote de acesso fácil (só site + arquivos novos)

- **Atalho na tela inicial (PWA):** no Android/Chrome, quando o navegador
  oferece, aparece o botão discreto **Adicionar euDj à tela inicial** na
  tela do cliente; o atalho abre direto no pedido (#cliente), com ícone
  do equalizador neon. No iPhone/Safari aparece a instrução curta:
  **Compartilhar → Adicionar à Tela de Início**. Nunca aparece no telão
  nem como popup. Arquivos novos para publicar junto: `manifest.webmanifest`,
  `sw.js`, `icone-192.png`, `icone-512.png` e `versao.json`.
- **Service worker sem prender versão velha:** a página e o `versao.json`
  são sempre buscados na rede primeiro; o cache guarda só ícone e
  manifest. Foi cache de versão velha que prendeu a TV — aqui não repete.
- **Nome e mesa lembrados:** o cliente digita uma vez e já vem preenchido
  no próximo pedido, editável a qualquer hora. O link discreto
  **Apagar meu nome e mesa deste aparelho** limpa na hora (aparelho
  emprestado/compartilhado). Nada sensível é guardado.
- **Telão se atualiza sozinho:** a cada 5 minutos o telão confere o
  `versao.json`; havendo versão nova, ele recarrega **só entre músicas**
  (fila vazia/aguardando), nunca no meio de uma música, sem loop de
  recarregamento, e tenta retomar iniciado sozinho — se o navegador
  exigir toque para liberar o som, mostra **Iniciar telão** claro.
  Ao publicar versão nova, subir também o `versao.json` com o número dela.

## Novidades da v1.18

- **Sem pedidos, toca a playlist da casa (só site):** fila de pedidos
  aprovados vazia, o telão toca a **playlist da casa** automaticamente,
  em sequência e sem repetir a mesma em seguida. Com uma música só na
  playlist, ela repete depois de acabar (não fica aguardando); se essa
  única der erro no player, o telão aguarda pelo QR em vez de entrar
  em loop de erro.
- **Pedido aprovado manda:** chegou pedido aprovado enquanto toca a
  casa, o telão **interrompe a playlist e entra o pedido** em segundos.
  Quando a fila de pedidos acaba, a playlist da casa **volta sozinha**,
  continuando da próxima da sequência, sem recomeçar a interrompida e
  sem repetir a última do cliente.
- Playlist cadastrada ou alterada com o telão já aberto também acorda
  o telão ocioso. No painel, o selo discreto **Playlist da casa**
  indica que não é pedido de cliente.
- **Cadastro conferido:** em **Administrador → Playlist da casa**, cole
  o link do YouTube e toque **Adicionar** (repita para montar a lista;
  **Excluir** tira da playlist). Termo bloqueado é recusado no cadastro
  e também fica fora da reprodução. Com a chave da API do YouTube
  salva, o cadastro confere ainda a duração (respeita o **Tamanho
  máximo da música**) e se o vídeo pode tocar incorporado; sem a chave,
  a duração fica desconhecida e quem encerra é o fim do player.
- Playlist vazia ou só com músicas inelegíveis: telão fica
  **aguardando pelo QR**, sem replay de pedido encerrado (v1.17).

## Novidades da v1.17

- **Fila automática sem repetir música (regra de ouro, só site):**
  música acabou no telão, ela **nunca toca de novo** neste aparelho.
  Com próxima aprovada, a próxima entra automática em segundos; sem
  próxima, a atual é marcada como tocada, o player para, o painel
  mostra **Nada tocando agora — peça pelo QR** (ou a playlist da
  casa, sem repetir a mesma em sequência) e, quando um novo pedido
  for aprovado, ele entra sozinho, sem apertar nada.
- **Causa do replay:** ao encerrar sem próxima, o telão limpava a
  música atual e relia o pedido ainda marcado "tocando" no listener
  atrasado, recarregando o mesmo vídeo. Agora o pedido encerrado fica
  marcado no aparelho (pendente até o banco confirmar, confirmado
  depois) e nenhum caminho — listener, vigia, render ou retry —
  volta a tocá-lo. Se o avanço falhar, o player fica parado na tela
  de aguardando enquanto o retry rápido tenta; sem replay.
- A próxima também não recomeça do zero: listener e fim do avanço
  chamando juntos não recarregam a mesma música duas vezes.

## Novidades da v1.16

- **Login do administrador limpo (só site):** saiu o botão chamativo de
  criar administrador da tela de login. O login normal fica em destaque
  e, em instalação nova (sem administrador ainda), aparece só um link
  pequeno e discreto **Primeiro acesso** embaixo do formulário, que abre
  a criação do primeiro administrador e volta com **Voltar para entrar**.
  Com o sistema já instalado, o link nem aparece. A proteção continua no
  banco: depois de instalado, ninguém se promove pelo primeiro acesso.

## Novidades da v1.15

- **Troca de música em segundos (correção do atraso, só site — regras
  v1.13 já aceitam, sem publicar regras novas):** na TV real a fila
  andava, mas a troca demorava até ~90s depois do vídeo acabar, com
  aviso na tela. Causas no caminho antigo: encerrar e promover eram
  **duas escritas em sequência** (a segunda uma transação com leituras,
  sujeita a abortar/repetir com contenção), o retry era fixo de 6s
  dependente de um único timer (TV estrangula timer), e a vigia podia
  disparar cedo quando a duração registrada era menor que a real
  (ex.: 48s num clipe longo), prendendo a fila no estado travado.
- **Correção:** encerrar + promover a próxima + trava num **lote só**
  (uma ida ao banco, sem leitura/transação), tocando a próxima direto;
  retry curto com backoff (0,7s → 1,5s → 3s → 5s), mirando o instante
  em que a guarda de tempo libera quando a recusa é dela; vigia de 1s
  e o listener cobram retry vencido mesmo se o timer atrasar; escrita
  pendurada tem timeout de 6s e flag presa é solta em 12s.
- **Vigia não corta vídeo tocando:** se o player diz que está tocando e
  longe do fim, o relógio não avança — duração registrada menor que a
  real não prende mais a fila. Se a registrada é maior, quem manda é o
  fim do player. A guarda de tempo das regras continua: ninguém pula
  a música dos outros antes da hora (compromisso: se o vídeo real for
  bem mais curto que o registrado, a troca espera a guarda liberar —
  o retry já mira esse instante).
- **Diagnóstico na foto:** o aviso mostra em texto pequeno o código da
  última recusa (ex.: `(permission-denied)`, `(tempo-esgotado)`).

## Novidades da v1.14

- **Aviso de avanço não fica preso na tela (correção, só site — sem
  regras novas):** na TV real a fila andou sozinha (Vira-Vira → 1406 →
  Love By Grace), mas o aviso vermelho "Aguardando a fila liberar para
  avançar…" continuou durante a música tocando normalmente. Agora o
  aviso é limpo imediatamente quando o avanço/promoção dá certo, quando
  uma música nova entra tocando (inclusive se a fila andou por outro
  aparelho/administrador) e quando a fila esvazia normalmente.
- **Sem piscar em toda troca:** falha isolada de avanço não mostra
  aviso; ele só aparece após a 2ª tentativa recusada. O retry
  automático (6s) e o botão **Tentar avançar de novo** continuam.
- **Texto claro para leigo:** "A próxima música está demorando para
  entrar. Tentando de novo sozinho…" — sem culpar a internet sem prova.

## Novidades da v1.13

- **Trava velha nunca prende a fila (correção urgente):** na v1.12 o
  telão podia ficar em "Aguardando a fila liberar para avançar..." com
  músicas aprovadas esperando e nada tocando. Causa: na transação de
  promoção, o telão anônimo tentava **ler o pedido anterior** da trava
  `fila/atual`, mas as regras só deixam ler pedido aprovado/tocando (ou
  próprio/administrador) — anterior encerrado negava a leitura e a
  transação morria em toda tentativa. Além disso, `travaLiberada` só
  aceitava anterior `tocada`/`erro`.
- **Correção no site:** a promoção não lê mais o pedido anterior; quem
  decide se a trava liberou são as regras, que enxergam o anterior sem
  vazar dados. Música marcada `tocando` com a duração já passada é
  encerrada e a próxima promovida na mesma transação, com retry
  automático e sem login.
- **Correção nas regras:** `travaLiberada` aceita anterior em qualquer
  estado que não seja `tocando` (`tocada`/`erro`/`recusado`/`cancelado`/
  pendente velho), anterior inexistente, trava já apontando para o
  pedido promovido, ou anterior encerrado na mesma transação
  (`getAfter`). Só bloqueia anterior `tocando` dentro da duração:
  ninguém promove por cima nem pula antes da hora. Administrador
  continua pulando na hora.
- **PUBLICAR AS REGRAS DO FIRESTORE ANTES DO SITE v1.13.**

## Novidades da v1.12

- **Fila automática no telão (correção do telão preso numa música):**
  a fila anda SOZINHA, sem login de administrador na TV e sem ninguém
  apertar pular. Causa do bug: sem administrador logado no aparelho da
  TV, as regras recusavam marcar "tocada" e promover a próxima, e a
  mesma música repetia em silêncio.
- **Guarda de tempo nas regras:** qualquer aparelho logado (inclusive
  anônimo) só encerra a música atual **depois** que a duração dela já
  passou (+2s de margem; duração desconhecida usa o teto da casa).
  Antes da hora é recusado: cliente não pula a música dos outros.
  Administrador continua podendo pular na hora.
- **Trava da fila (`fila/atual`):** promover a próxima aprovada exige
  a trava apontando para ela e a anterior já encerrada; o telão usa
  transação, então duas TVs não promovem duas músicas ao mesmo tempo.
- **Vigia de fim de música:** além do evento de fim do player, o telão
  confere o relógio do vídeo a cada 2s e avança mesmo se o evento não
  disparar (TV Samsung); erro de vídeo pula. Se o banco recusar, aparece
  aviso na tela e ele tenta de novo sozinho a cada 6s — nada trava calado.
- **Login no telão vira opcional:** formulário na própria tela só para
  quem quiser pular antes da hora; iniciar o telão não depende dele.
- **PUBLICAR AS REGRAS DO FIRESTORE ANTES DO SITE v1.12** (sem elas, a
  fila automática é recusada pelo banco).
- Risco residual honesto: depois que a duração passa, qualquer logado
  pode encerrar a música atual (mesmo se a TV pausou) e promover
  qualquer aprovada quando a trava libera (não necessariamente a
  primeira da fila). Vídeo com erro sem administrador só sai quando a
  guarda de tempo libera; com administrador logado na TV, sai na hora.

## Novidades da v1.11

- **QR ocupando 95% da barra lateral:** o card branco fixo do QR no
  telão agora acompanha a largura do painel esquerdo e ocupa 95% dela
  em qualquer resolução, centralizado na faixa do painel, com o código
  preenchendo quase toda a largura interna do card. Continua fixo e
  sempre visível, mesmo com o painel oculto; um QR só, apontando para
  `#cliente`.
- Sem mudança nas regras do Firestore: publicar só o site.

## Novidades da v1.10

- **QR fixo no telão:** o QR do cliente saiu de dentro do painel e virou
  um card branco fixo no canto inferior esquerdo da tela — sempre
  visível, mesmo com o painel oculto pelo botão **Ocultar painel**, sem
  rolar junto com a lista de espera. Um QR só, legível à distância, com
  "Peça sua música" e o link embaixo. O painel esquerdo ficou só com
  tocando agora + lista de espera (até 8).
- Sem mudança nas regras do Firestore: publicar só o site.

## Novidades da v1.9

- **Código do pedido só com números:** o comprovante agora traz um
  código de **6 números** (000000–999999, com zeros à esquerda), mais
  fácil de ditar e digitar no caixa. O campo de busca do administrador
  abre o teclado numérico no celular. Pedido antigo pendente com código
  com letras continua podendo ser buscado e liberado normalmente.
- **Botão Telão no administrador:** a barra do administrador agora tem
  **Cliente / Administrador / Telão**; tocar em Telão abre a tela do
  telão. O cliente continua sem caminho visual além da engrenagem.
- **Publicar as regras do Firestore ANTES do site v1.9:** assim o banco
  já passa a exigir código só numérico na criação do pedido antes de a
  tela nova entrar no ar (pedido antigo com letras segue liberável).

## Novidades da v1.8

- **Fila da festa sem textos colidindo:** o selo **TOCANDO** virou uma
  etiqueta acima do título (antes ele espremia o nome da música no
  celular). Título em 1 linha com reticências e nome/mesa embaixo dele,
  sem sobreposição nas linhas numeradas também.
- **Busca sem legenda:** saiu o texto "Toque em Buscar…" debaixo do campo
  de busca. O aviso só aparece se a busca estiver desligada.
- **Engrenagem no cliente:** ícone de engrenagem no canto superior
  direito da tela do cliente, sem texto, que abre a tela do
  **Administrador** (#dono). A barra de navegação continua escondida no
  cliente.
- Sem mudança nas regras do Firestore: publicar só o site.

## Novidades da v1.7

- **Cliente sem navegação:** a tela do cliente não mostra botões de Telão
  nem de Administrador. Telão abre só pelo endereço **#telao** (ou
  `telao.html` na TV) e o administrador só pelo **#dono** — guarde os dois
  nos favoritos dos aparelhos da casa. Na tela do administrador aparece
  uma barra simples **Cliente / Administrador** para conferir a tela do
  cliente; o telão continua sem navegação.
- **"Dono" virou "Administrador"** em toda a tela (o endereço continua
  **#dono** para não quebrar atalhos).
- **Fila visível no cliente:** seção **Fila da festa** logo depois da
  busca, com a música tocando em destaque e todas as aprovadas na ordem
  (posição, título e nome/mesa), atualizando ao vivo. Lista compacta com
  rolagem própria para não empurrar o resto da tela.
- **Telão enxuto:** painel esquerdo mais estreito e compacto, lista de
  espera com até **8 músicas** (título em 1 linha), QR legível sem
  desperdício e vídeo em tela cheia como antes.
- Sem mudança nas regras do Firestore: publicar só o site.

---

## O que tem neste pacote

| Arquivo | Para quê |
|---|---|
| `index.html` | O sistema inteiro (site estático) |
| `firestore.rules` | Regras de segurança do banco — publicar no Firebase |
| `README-INSTALACAO.md` | Este passo a passo |
| `SEGURANCA-14-TESTES.md` | Os 14 testes de segurança mapeados nesta v1 |

## Testar agora, sem instalar nada (modo teste local)

1. Abra o `index.html` no navegador do celular ou do computador.
2. Vai aparecer o aviso **"Modo teste local — ainda não sincroniza
   aparelhos"**. É esperado.
3. Abra o endereço **#dono** (tela do **Administrador**), configure
   modo/preço/Pix e cadastre a playlist da casa. No **#cliente**, peça uma
   música. Aprove no **Administrador** e veja no **#telao** (toque em
   **Iniciar telão**).
4. Tudo fica salvo só naquele aparelho. Serve para conhecer e treinar,
   não para a festa.

---

## Instalação de verdade (passo a passo pelo celular)

Faça com calma, na ordem. Não divulgue o link antes do passo 7
(primeiro administrador).

### 1. Criar o projeto Firebase próprio

1. Abra `console.firebase.google.com` e entre com a conta Google que vai
   ser dona do euDj. **Projeto próprio, separado** dos outros sistemas.
2. **Adicionar projeto** → nome sugerido: `eudj-jukebox`.
3. Google Analytics: pode desligar (não precisa).

### 2. Criar o banco Firestore

1. No menu: **Build → Firestore Database → Criar banco de dados**.
2. Local: **`southamerica-east1` (São Paulo)**. Não dá para trocar depois.
3. Modo: **produção** (as regras deste pacote entram no passo 5).

### 3. Ligar os logins (Authentication)

1. **Build → Authentication → Começar**.
2. Em **Sign-in method**, ative **E-mail/senha** (login do dono).
3. Ative também **Anônimo** (cliente pede sem criar conta).

### 4. Registrar o app Web e colar o firebaseConfig

1. Na página inicial do projeto: ícone **`</>` (Web)** → apelido
   `eudj-web` → registrar.
2. O console mostra um bloco `firebaseConfig` com `apiKey`, `authDomain`,
   `projectId` etc.
3. Abra o `index.html`, ache no topo do script o bloco marcado
   **"COLE AQUI o firebaseConfig"** e cole os valores.
4. O `firebaseConfig` web **não é senha** — ele só identifica o projeto.
   **Nunca** cole no código (nem mande pelo chat) senha, token ou chave
   privada.

### 5. Publicar as regras do banco

1. **Firestore Database → Regras**.
2. Apague o conteúdo e cole o arquivo `firestore.rules` inteiro.
3. **Publicar**. Sem isso, ou nada funciona, ou fica aberto demais —
   não pule este passo.

### 6. Publicar o site no GitHub Pages

1. **Confira a conta e o repositório certos antes de publicar** — conta
   de um sistema nunca publica o de outro. Repositório sugerido:
   `pedesom` (público, para o Pages gratuito funcionar).
2. Suba o `index.html` (com o `firebaseConfig` já colado).
3. **Settings → Pages** → branch `main`, pasta raiz → salvar.
4. Abra o link publicado no celular e confirme que é a versão nova
   (se mostrar versão guardada, feche e abra de novo).

### 7. Criar o primeiro administrador (antes de divulgar o link)

1. Abra o link publicado, visão **Dono**.
2. Como ainda não há administrador, aparece **Criar primeiro
   administrador**. Informe seu e-mail e uma senha forte.
3. Depois de criado, esse botão some e ninguém mais consegue virar
   administrador sozinho (as regras bloqueiam no banco).
4. Confira as **Configurações**: nome do bar/festa, modo de cobrança,
   preço, aprovação obrigatória (ligada por padrão), duração máxima,
   termos bloqueados, Pix e playlist da casa.

### 8. Autorizar o domínio no Firebase

1. **Authentication → Settings → Authorized domains → Add domain**.
2. Adicione o domínio do GitHub Pages (ex.: `sua-conta.github.io`).
3. Sem isso, o login do dono pode ser recusado no link publicado.

### 9. Chave da busca no YouTube (opcional, recomendado)

Sem a chave, o cliente cola o link do YouTube ou escolhe na playlist da
casa — funciona. Com a chave, ele busca pelo nome.

1. Abra `console.cloud.google.com` no **mesmo projeto** do Firebase.
2. **APIs e serviços → Biblioteca** → ative **YouTube Data API v3**.
3. **APIs e serviços → Credenciais → Criar credenciais → Chave de API**.
4. **Restrinja a chave** (obrigatório):
   - Restrição de aplicativo: **Referenciadores HTTP** → adicione o
     domínio do site (ex.: `sua-conta.github.io/*`).
   - Restrição de API: só **YouTube Data API v3**.
5. Cole a chave no sistema: visão **Dono → Configurações → Chave da API
   do YouTube**. Nunca mande a chave pelo chat.
6. Cota: a busca consome cota da API (padrão diário limitado — na prática,
   cerca de 100 buscas por dia no plano gratuito). Por isso a busca só
   acontece quando o cliente toca em **Buscar**, nunca a cada tecla.
   Se a cota acabar, o sistema continua pelo link/playlist.

### 10. Pix da casa

1. Visão **Dono → Configurações → Pix da casa**: chave, nome de quem
   recebe e cidade. Salve **no sistema** — nunca mande a chave pelo chat.
2. Faça um pedido de teste e pague você mesmo um valor pequeno para
   conferir se o QR cai na conta certa **antes da festa**.

### 11. Teste completo (2 celulares + TV/notebook)

- [ ] Celular 1 (cliente): abrir pelo QR, pedir uma música.
- [ ] Celular 2 (caixa/dono): confirmar pagamento (se houver) e aprovar.
- [ ] TV/notebook/TV Box: abrir a visão **Telão**, tocar **Iniciar
      telão**, a música toca com som no equipamento da casa.
- [ ] Pular uma música pelo celular do dono.
- [ ] Pausar pedidos e tentar pedir de outro celular (tem que bloquear).
- [ ] Liberar e pedir de novo.

---

## Checklist antes da festa (Réveillon e Ressaca da Virada)

Contexto: Réveillon 31/12/2026 às 21h com DJ e Ressaca da Virada VIP
02/01/2027 às 20h com cantor e DJ. O jukebox é para **antes, intervalo e
depois** da atração.

- [ ] **Internet do local** testada no horário da festa (Wi-Fi ou dados
      móveis do aparelho do telão). Sem internet, não há YouTube nem
      sincronização.
- [ ] **TV/notebook/TV Box ligado no som**, com o navegador aberto na
      visão **Telão** e login do dono feito nesse aparelho (é ele que
      avança a fila sozinho).
- [ ] Abrir o telão e tocar **Iniciar telão** antes de abrir a casa
      (o navegador só libera o som depois desse toque).
- [ ] Playlist da casa cadastrada em **Administrador → Playlist da
      casa** (cole o link do YouTube e toque **Adicionar** para cada
      música): sem pedidos aprovados ela toca sozinha; pedido aprovado
      interrompe a casa e, quando a fila acaba, ela volta sozinha.
- [ ] QR do cliente impresso nas mesas e/ou no telão.
- [ ] Pedir de **outro celular**, aprovar no caixa, ouvir tocar.
- [ ] Testar **Pular** e **Pausar pedidos** (pausa durante DJ/cantor).
- [ ] Modo de cobrança definido e testado (grátis, ficha ou Pix).
- [ ] No Pix: selecionar as músicas (quantidade definida em
      Configurações), conferir o total somado num QR só, tocar em
      **Já paguei — confirmar pagamento**, mostrar o código/QR do
      comprovante no caixa e liberar pelo **Liberar músicas** do Dono.
- [ ] **Plano B se a internet cair:** playlist baixada/pen drive do DJ ou
      som ambiente da casa assumem; o jukebox volta quando a internet
      voltar. Não prometa pedido pelo celular sem internet.
- [ ] Celular do caixa carregado e com o login do dono aberto.

## ECAD, YouTube Premium e anúncios (responsabilidade da casa)

- Tocar música em ambiente público pode exigir licença do **ECAD** —
  isso é da casa, com ou sem jukebox. O sistema só organiza os pedidos;
  **não licencia música**.
- Os vídeos tocam incorporados do YouTube, na conta/navegador do telão.
  Sem **YouTube Premium** no telão, anúncio pode entrar no meio da fila.
  Premium e ECAD são decisão e custo da casa.
- Vídeo com incorporação bloqueada pelo dono do canal não toca: o telão
  pula sozinho e avisa. A busca já filtra incorporáveis; link colado
  pode cair nesse caso.

## Como funciona no dia a dia

- **Cliente:** QR → busca ou cola o link ou escolhe da playlist → botão
  **Pedir**. No modo **Pix**, cada **Pedir** adiciona a música a uma
  seleção cuja quantidade o **dono define em Configurações**
  (**Músicas por cliente (por Pix)**, 1–10, padrão 3; o **Tamanho
  máximo da música (minutos)** também é do dono): a barra fixa mostra
  "2 de 3 músicas • Total R$ X", dá para remover e o botão **Pagar com
  Pix** cria o pedido do grupo com **um Pix só pela soma** (ex.: 3 ×
  R$ 1,00 = R$ 3,00) e um código de 6 números. Com 1 música também
  finaliza. Música acima do limite e repetida na seleção são
  bloqueadas com aviso. Ao finalizar, o cliente escolhe a forma nos
  botões grandes **Pagar com Pix** ou **Pagar em dinheiro** (o dono
  liga/desliga cada forma em Configurações — **Aceitar Pix** /
  **Aceitar dinheiro no caixa**, pelo menos uma ligada; forma
  desligada some da tela). Em **dinheiro** não há QR de pagamento: o
  comprovante aparece direto com código + QR + total e "Pague em
  dinheiro no caixa e mostre este código"; o caixa lê/digita, confere
  o dinheiro e libera o grupo inteiro. A forma escolhida fica gravada
  no pedido e aparece no comprovante e no card do dono, para o caixa
  saber o que conferir. No Pix, depois de pagar, o cliente toca em **Já
  paguei — confirmar pagamento** e o sistema devolve o **comprovante**:
  código de 6 números em destaque + QR + total e músicas, com o aviso
  "Mostre este código no caixa para liberar suas músicas". Esse clique
  **não prova pagamento** — só avisa; quem libera é o caixa conferindo
  o Pix. **Cancelar** cancela o grupo inteiro ainda aguardando.
  Na ficha, cada música continua com seu código, como antes.
  Acompanha o estado e a posição em **Meus pedidos**.
- **Dono/caixa:** em **Liberar músicas**, lê o QR do comprovante do
  cliente pela câmera (quando o aparelho/navegador suporta) ou digita
  o código de 6 números e toca **Buscar**: aparecem músicas,
  cliente/mesa e total; um toque em **Conferi o Pix — liberar
  músicas** (ou **Recebi o dinheiro — liberar músicas**) confirma o
  pagamento e põe o grupo inteiro na fila de uma
  vez. Código errado, inexistente ou já liberado mostra aviso e nada
  muda; dois clientes com o mesmo código aparecem separados para
  escolher pelo nome/mesa/total (o QR já identifica o cliente certo).
  Em **Aguardando pagamento / liberação**, o grupo Pix continua num
  card só: **Pix recebido**/**Liberar músicas** confirma o grupo
  inteiro; **Recusar** recusa o grupo. Pula, pausa na atração, limpa o
  histórico. Só o caixa confirma pagamento — cliente nunca marca pago.
- **Telão:** tocando agora, lista de espera e QR do cliente. Avança
  sozinho e obedece o pular do dono. Sem pedidos aprovados, toca a
  playlist da casa em sequência (selo **Playlist da casa** no painel);
  pedido aprovado interrompe a casa na hora e, quando a fila de
  pedidos acaba, a playlist volta sozinha.
- Duplicada: o sistema bloqueia música já pendente/na fila que o cliente
  enxerga e avisa o dono na aprovação se outra igual estiver nos
  pedidos.
- Preço digitado com vírgula do seu jeito (ex.: `2,50`), sem máscara de
  centavos. No banco, o preço do pedido é conferido contra a
  configuração — preço adulterado no celular é recusado pelas regras.

## Limitações honestas desta v1

- Um bar/festa por instalação (preparado com `barId` para multi-bar
  depois). Vender para vários bares pede uma v2 multi-bar.
- Pagamento Pix é **confirmação manual** do caixa (sem Pix dinâmico
  automático). Confira o **total** e o código antes de tocar em
  **Pix recebido**. O total é a soma dos preços unitários gravados em
  cada pedido do grupo; se o preço mudar depois, o Pix já gerado não
  muda. Grupo é amarrado por cliente + código, sem campo novo no
  pedido. Na v1.6 as regras mudaram: `maxMusicas` opcional na
  configuração, estado `aguardando_liberacao` (cliente declara que
  pagou, sem marcar pago/aprovado) e liberação pelo dono direto para
  a fila. **Publique as regras novas ANTES do site v1.6**; sem elas, o
  "já paguei", a liberação e salvar a quantidade são recusados pelo
  banco. Leitura do QR pela câmera depende do aparelho/navegador
  (BarcodeDetector); sem suporte, o código digitado resolve.
- Sem App Check/rate limit ainda: escrita pública de pedido tem
  validação nas regras, mas spam em massa só se freia de verdade com
  App Check no console (passo futuro recomendado).
- Busca do YouTube depende da cota gratuita da API.
- O telão precisa estar logado como dono para avançar a fila sozinho;
  trate esse aparelho como confiável e saia do login ao guardar.
- Backup: exportação manual pelo console do Firebase. Backup automático
  (PITR) é recurso de plano pago — decidir depois, sem pressa.
- Alertas de cota/custo do Firebase: vale ligar no console para não ser
  pego de surpresa.

## Se algo der errado

| Sintoma | Confira primeiro |
|---|---|
| Aviso "modo teste local" no link publicado | `firebaseConfig` não foi colado ou o Pages subiu a versão antiga |
| Login do dono recusado | Domínio autorizado (passo 8) e e-mail/senha certos |
| Pedido recusado pelo banco | Regras publicadas (passo 5) e configuração salva pelo dono |
| Busca não funciona | Chave da API, restrição de domínio e cota do dia |
| Telão não avança sozinho | Telão logado como dono e botão **Iniciar telão** tocado |
| Música não toca e pula | Vídeo com incorporação bloqueada ou removido — normal, o telão pula |
