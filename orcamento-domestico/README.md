# Meu Dinheiro Organizado

Controle financeiro responsivo publicado pelo GitHub Pages. O acesso usa e-mail e senha por meio do Supabase Auth do projeto Fogueira. Os dados do Meu Dinheiro Organizado ficam em tabela própria com segurança por usuário (RLS); contas diferentes não compartilham dados.

São suportados contas, entradas, saídas, transferências, categorias livres, status pendente/efetivado e projeção até o fim do mês selecionado. A projeção parte dos saldos iniciais e inclui entradas e saídas efetivadas ou pendentes até essa data; como o saldo inicial não tem data, ele é considerado em todos os meses. Receitas e despesas mensais incluem lançamentos pendentes e efetivados. Valores são armazenados em centavos.

Compartilhamento de contas ou lançamentos, divisão de despesas, reembolsos e limites por categoria ainda não foram implementados. Não são oferecidos como disponíveis na interface. Dados criados no protótipo local não são importados automaticamente.

A sincronização usa uma versão por usuário: se outro dispositivo tiver alterado os dados, a gravação não substitui a versão mais recente. O usuário deve atualizar a página e refazer a alteração nesse caso.
