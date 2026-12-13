# Importação da loja original

- [x] Restaurar visual, catálogo e todas as telas do repositório, removendo a simplificação.
- [x] Recriar as tabelas e controles de acesso no Lovable Cloud.
- [x] Conferir o ZIP: fotos dos produtos são referências inacessíveis, não arquivos reais.
- [x] Verificar busca, produto, carrinho e bloqueio do painel sem login no computador e celular.
- [x] Corrigir todos os alertas herdados do código (verificação de código e de tipos sem erros, 373 testes passando) e conferir loja, produto, carrinho e pagamento no celular e no computador.
- [x] Trazer fotos do frigobar de Remix of Promo Fridge Checkout: sete fotos do carrossel, cor branca, 16 fotos de avaliações e 15 avatares; conferidas no celular e computador.
- [ ] Transferir fotos e vídeos — aguardando arquivos reais ou acesso às mídias do projeto original.
- [ ] Importar registros e usuários antigos — aguardando exportações CSV ou JSON.
- [ ] Verificar acesso administrativo da conta informada — aguardando cadastro e confirmação do e-mail.
- [ ] Verificar pagamentos, e-mails, rastreio, notificações e agendamentos — aguardando credenciais e configuração externa.
- [ ] Publicar e atualizar os destinos dos serviços — aguardando validação completa.
- [x] Patinete: 5 avaliações (2 originais + 3 com textos reais do anúncio e nomes de exemplo), 3 fotos reais de clientes em cada.
- [x] Patinete: carrossel com capa + 3 fotos grandes enviadas pelo usuário.
- [x] Patinete: cores Rosa, azul e Branca com fotos recoloridas a partir da capa preta (pedido do usuário).
- [ ] Patinete: 3 fotos enviadas em miniatura (70px: app, frente, 350W) — aguardando versões grandes do usuário.
- [x] Esteira: carrossel com as 7 fotos enviadas pelo usuário.
- [x] Esteira: 4 fotos reais de clientes do Mercado Livre, uma por avaliação (o anúncio só tem 4).
- [ ] Esteira: faltam 11 fotos para chegar a 3 por avaliação — aguardando outra fonte do usuário.
- [x] Bicicleta: 24 fotos reais de clientes do Mercado Livre nas 7 avaliações, mantendo textos e quantidades.
- [x] Bicicleta: carrossel com as 9 fotos enviadas pelo usuário (também na opção Preta); nomes completos nas 7 avaliações.
- [x] Caixa JBL (ref-20454): nome trocado para "... Jbl - Preto" (também no upsell2), carrossel com as 6 fotos enviadas e 22 fotos reais de clientes do Mercado Livre nas 5 avaliações, mantendo textos e quantidades.
- [x] Loja: removidas as caixas JBL PartyBox Club 120 (ref-20452) e Partybox Encore (ref-20451) a pedido do usuário; ficam só Stage 320 Preto e Charge 6 Azul. Club 120 saiu das sugestões do fechamento.
- [ ] Pasta `extension/` (clonador do TikTok) do GitHub ainda não está no projeto: `clone-extraction.test.ts` e `clone-desc.test.ts` leem `/tmp/esteiratkbr-source/extension/extract.js` e falham quando o /tmp é limpo. Importar a pasta exige corrigir 21 alertas de lint nos scripts dela.
- [x] JBL Charge 6 (ref-20453): nome novo, carrossel com 5 fotos enviadas, 23 fotos reais de clientes e 5 fotos de perfil enviadas pelo usuário (`src/assets/products/perfis/perfil-homem-01..05`).
- [x] Fotos de perfil femininas (10 enviadas, `perfil-mulher-01..10`): patinete (Mariana Souza, Patrícia Lima), esteira (Leticia, Mariana Queiroz, Gabi, Roberta), bicicleta (Laura, Luiza, Vanessa, Tiffany).
- [x] Fotos de perfil masculinas (`perfil-homem-06..11`): patinete (Carlos, Rafael, Diego), esteira (Jonas), bicicleta (Emanuel), Stage 320 (Rafael Costa). Três das 10 enviadas eram repetidas das da Charge 6 e ficaram de fora; sobrou 1 foto sem uso (rapaz deitado, `/tmp/av3/c6.png`, upload `WhatsApp_Image_2026-12-10_at_15.14.57_1.jpeg`).
- [x] JBL Stage 320: João, Pedro, Lucas e Gabriel com fotos de perfil novas (`perfil-homem-12..15`; 1 das 4 enviadas era repetida e entrou a foto que tinha sobrado). Todas as avaliações com nome de pessoa têm foto de perfil; o cooktop (apelidos) segue sem.
- [x] JBL Stage 320: nomes repetidos com a Charge 6 trocados por nomes de exemplo (Bruno Teixeira, Thiago Barbosa, Felipe Araújo, André Moreira); não há mais nomes repetidos entre produtos.
- [x] Projetor Cardio Beam: fotos e vídeos baixados de novo do site grixay (carrossel com as 6 fotos, cores, fotos da descrição, 2 vídeos) e 5 avaliações de exemplo só com comentário (a página original não tem avaliações; pedido do usuário).
- [ ] Projetor: cor "Branco e roxo" existe no site e aparece no carrossel, mas não é opção de compra — aguardando o usuário decidir. Duas fotos do carrossel têm texto em inglês.
- [x] Ofertas do pedido: foto nova da garantia estendida (enviada pelo usuário) e frigobar no lugar do ar-condicionado 9000 BTUs.

- [x] Checkout da esteira: adicionar os quatro produtos do print e ajustar as ofertas em tamanho compacto, mantendo garantia e spinning.

- [x] Esteira: imagem enviada na quarta avaliação, mantendo a terceira foto original (pedido corrigido).
- [x] Aplicar o visual compacto dos adicionais da esteira aos demais produtos, sem alterar ofertas ou preços.

- [x] Corrigir fotos das avaliações 3 e 4 da esteira.
- [x] Alterar esteira para R$ 89,90 e conferir preço do pedido.
- [x] Corrigir alinhamento e linha preta da faixa de preço; proteção na cor solicitada.

# Auditoria do painel admin
- [x] Liberar a conta do dono como administradora e remover a regra herdada que dava admin ao e-mail do dono antigo.
- [x] Aviso claro no painel para contas sem permissão.
- [x] Criar configurações iniciais que faltavam (plataforma de rastreio, rascunho e versão publicada do editor).
- [x] Trocar o endereço da loja antiga pelo desta loja em avisos de pagamento, links de e-mail e salto para a loja oficial.
- [x] Editor da loja: prévia ao vivo voltou a funcionar; salvar rascunho funciona; sem corte no celular.
- [x] Visão geral: seletor de período sem corte; API: cartões sem texto vazando.
- [ ] E-mails: o remetente ainda é o domínio da loja antiga (notify.suportiktkk.shop) — aguardando o domínio próprio do usuário.
- [ ] Importar do TikTok: arquivo da extensão não veio na cópia (download 404) — aguardando o arquivo; chave de importação também não está configurada.
- [ ] Editor da loja: "Publicar alterações" guarda a versão, mas a loja no ar não lê esse conteúdo — aguardando decisão do usuário.
- [ ] Nenhuma plataforma de Pix, rastreio ou pixel tem chaves configuradas — aguardando credenciais do usuário.

# Vantra
- [x] Rastreador com a chave desta loja em todas as páginas da loja, funil e checkout.
- [x] Links internos mantêm os parâmetros do anúncio até o checkout e as ofertas.
- [x] Vendas entram na fila da Vantra (pendente, paga, cancelada, reembolsada) a partir do pedido salvo; endereço de envio guardado como segredo; reenvio automático a cada 5 minutos.
- [x] Qualquer produto principal é "front"; compra extra depois de um principal pago é "additional".
- [ ] PIX de teste de ponta a ponta — aguardando uma plataforma de Pix configurada no painel e a publicação.

# Rastreio
- [x] Trackr BR ativo como plataforma de rastreio; endereço guardado como segredo; pedido pago guarda a plataforma ativa.
- [ ] Conferir um pedido pago chegando no Trackr BR — aguardando plataforma de Pix configurada e publicação.

# Segunda auditoria do painel admin
- [x] Pessoas online agora: as visitas ativas voltaram a ser gravadas (a lista ficava sempre vazia) e a etapa "Na tela do Pix" passou a contar.
- [x] Caminho até a compra: sem tráfego de pré-sell, conta todos os visitantes em vez de mostrar zeros; "Fizeram o pedido" e "Pagaram" vêm dos pedidos salvos.
- [x] Últimos Pix gerados: situação "Aguardando pagamento" em vez de "pending".
- [x] API de pagamentos abre no gateway ativo; aviso de pagamento e endereço da extensão mostram sempre o endereço publicado.
