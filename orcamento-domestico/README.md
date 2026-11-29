# Casa Clara

Protótipo inicial de orçamento doméstico, sem instalação. Abra `index.html` no navegador ou sirva a pasta com um servidor HTTP estático.

Os dados são armazenados somente no `localStorage` do navegador. Limpar os dados do navegador os apaga; eles não são sincronizados nem protegidos por login. Não use informações financeiras sensíveis.

Disponível: contas com saldo inicial, receitas, despesas, transferências, categorias livres, status pendente/efetivado, saldo atual e projeção até o fim do mês. Receitas e despesas mensais incluem lançamentos pendentes e efetivados pela data informada. Valores são armazenados em centavos.

Ainda não implementados: autenticação, privacidade real, compartilhamento, divisão de despesas e reembolsos, edição, limites por categoria e sincronização. Essas funções precisam de um serviço seguro com autenticação e controle de acesso; GitHub Pages por si só não fornece isso. Não utilizar o protótipo para controle financeiro real compartilhado.
