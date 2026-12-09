# UNEB PREPARA

Plataforma local de estudos para o Vestibular UNEB 2027.

## Estado do projeto

Primeira versão funcional publicada no repositório. Esta entrega inclui interface responsiva, catálogo de matérias e tópicos do edital, aulas didáticas iniciais, avaliações interativas, histórico local e backup/importação. O catálogo completo não deve ser confundido com aulas completas para todos os tópicos: os assuntos ainda não desenvolvidos aparecem identificados como roteiro do edital/em preparação.

## Como executar

Esta versão é estática e não exige banco de dados, Composer ou Node.js.

### Opção 1 — Python

1. Instale Python 3.
2. Abra o terminal na pasta do projeto.
3. Execute:

```bash
python -m http.server 8000
```

4. Acesse http://localhost:8000.

### Opção 2 — PHP / XAMPP

Copie a pasta para `C:\\xampp\\htdocs\\Studing` e acesse:

```
http://localhost/Studing/
```

Também é possível executar com o servidor embutido do PHP:

```bash
php -S localhost:8000
```

Depois abra http://localhost:8000.

## Funcionalidades da primeira versão

- Painel de estudos e visão geral de progresso.
- Catálogo de matérias e tópicos vinculados ao programa do vestibular.
- Busca e filtros por área, matéria e andamento.
- Aulas didáticas para tópicos iniciais, com exemplos resolvidos.
- Questões de prática, correção e explicações.
- Avaliação final por assunto nos tópicos que já possuem questões cadastradas.
- Registro de progresso, notas, favoritos e configurações no navegador (localStorage).
- Biblioteca de links externos para estudo complementar.
- Design responsivo para computador e celular.\n- Instalação como PWA e cache dos arquivos principais para acesso offline depois da primeira visita (em servidor local).\n- Teste de integridade do catálogo e das aulas com Node.js.

## Armazenamento e privacidade

O progresso fica salvo no armazenamento local do navegador deste dispositivo. Não há login, servidor de aplicação, banco remoto ou envio automático de dados. Limpar os dados do navegador apaga esse progresso; exporte ou faça backup antes disso.

O site pode ser aberto sem conexão depois que seus arquivos estiverem disponíveis localmente. Vídeos, páginas e materiais externos exigem internet.

## Fontes e escopo

O catálogo foi estruturado a partir do Anexo II (Conteúdo Programático) e Anexo III (obras literárias) do Edital nº 082/2026 — Vestibular UNEB 2027. Consulte sempre a publicação oficial e eventuais retificações:

- https://editais.uneb.br/edital_082_2026
- https://www.vestibular.uneb.br/

Os links de vídeos e materiais externos são sugestões de estudo, não endosso institucional. A plataforma é independente e não é mantida pela UNEB.

## Verificação rápida\n\nCom Node.js instalado, execute:\n\n\`\`\`bash\nnode tests/sanity.js\n\`\`\`\n\nO teste verifica identificadores únicos, referências entre aulas e tópicos, exemplos, questões, gabaritos, obras literárias e sintaxe do JavaScript principal.\n\n## Próximas evoluções

- Ampliar as aulas completas em todos os tópicos.
- Aumentar o banco de questões autorais e comentadas.
- Incluir provas anteriores quando houver fonte pública e licença de uso adequada.
- Criar importação/exportação de progresso.
- Realizar revisão pedagógica e factual das aulas.

## Licença

O código pode ser adaptado conforme a licença definida no repositório. Os textos didáticos autorais são destinados ao estudo pessoal. Conteúdos externos permanecem sujeitos às respectivas licenças e direitos autorais.
