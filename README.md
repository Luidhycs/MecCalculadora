# Strokemaster | Calculadora de Serviços

Calculadora de orçamentos desenvolvida para a Mecânica da Praia — Strokemaster, no GTA RP. O projeto facilita os atendimentos, automatiza os cálculos e reúne serviços, produtos e modificações de veículos em uma única interface.

## Funcionalidades

- Tabelas de preços específicas para clientes normais e parceiros.
- Seleção de serviços e produtos com quantidades editáveis.
- Catálogo de tunagens de performance dividido em motor, transmissão, suspensão, freios, turbo e blindagem.
- Modo de tunagem por seleção de peças de performance ou valor manual.
- Aplicação de descontos personalizados por porcentagem.
- Resumo detalhado do orçamento, atualizado automaticamente e disponível para copiar.
- Interface responsiva para computadores, tablets e celulares.
- Arquitetura modular para facilitar a manutenção e atualização dos preços.

## Como utilizar

1. Selecione o tipo de cliente: normal ou parceiro.
2. Adicione os serviços e produtos desejados, informando as quantidades.
3. Na categoria **Tunagens e modificações**, selecione as peças de performance ou informe o valor da modificação no modo manual.
4. Aplique um desconto personalizado, se necessário.
5. Confira o valor final e utilize **Copiar resumo** para compartilhar o orçamento.

Para iniciar um novo orçamento, utilize **Limpar calculadora**.

## Regras de cálculo

A calculadora utiliza tabelas específicas de preços para cada tipo de cliente. A parceria não representa um desconto percentual sobre todo o orçamento.

### Tunagens e modificações

O valor base da tunagem corresponde à soma das peças de performance selecionadas ou ao valor informado no modo manual.

Sobre essa base, é aplicada uma taxa fixa de R$ 400,00, seguida de um acréscimo de 25%.

**Total da tunagem = (Valor base + Taxa fixa) × (1 + Percentual)**

A taxa e o acréscimo são aplicados uma única vez, tanto para clientes normais quanto para parceiros. Quando não há valor base, nenhuma taxa de tunagem é cobrada.

**Exemplo:**

| Descrição | Valor |
|---|---:|
| Valor base | R$ 100.000,00 |
| Taxa fixa | R$ 400,00 |
| Acréscimo de 25% | R$ 25.100,00 |
| Total da tunagem | R$ 125.500,00 |

### Total do orçamento

O subtotal reúne os serviços, os produtos e o total das tunagens. Quando informado, o desconto personalizado é aplicado sobre esse subtotal para calcular o valor final do orçamento.

## Tecnologias

O projeto utiliza HTML5, CSS3 e JavaScript puro, sem frameworks, dependências externas ou banco de dados.

A aplicação é inteiramente estática e possui uma estrutura modular, separando os dados, os cálculos, o estado da aplicação e a renderização da interface.

## Estrutura do projeto

| Arquivo ou diretório | Responsabilidade |
|---|---|
| `index.html` | Estrutura da interface. |
| `css/styles.css` | Identidade visual, layout e responsividade. |
| `js/format.js` | Formatação monetária e escape de HTML. |
| `js/data.js` | Tabelas de preços, catálogo de performance e configurações. |
| `js/icons.js` | Ícones em SVG. |
| `js/state.js` | Gerenciamento do estado da aplicação. |
| `js/calc.js` | Regras de cálculo dos itens, tunagens e orçamento. |
| `js/render.js` | Renderização dos cartões, categorias e resumo. |
| `js/quote.js` | Geração e cópia do resumo do orçamento. |
| `js/app.js` | Inicialização da aplicação e gerenciamento de eventos. |
| `assets/` | Logo, favicon e ícone para dispositivos móveis. |

## Atualização de preços

Os preços e as configurações comerciais estão centralizados no arquivo `js/data.js`, permitindo realizar alterações sem modificar as regras de cálculo ou a estrutura da interface.

| Configuração | Descrição |
|---|---|
| `PRICES` | Tabelas de preços de serviços e produtos por tipo de cliente. |
| `PERF_CATALOG` | Catálogo e valores das peças de performance. |
| `tuningPercent` | Percentual de acréscimo sobre as tunagens. |
| `tuningFixedFee` | Taxa fixa aplicada às tunagens. |

## Execução local

Para executar o projeto localmente, basta abrir o arquivo `index.html` no navegador.

Não é necessário instalar dependências ou configurar um banco de dados.

## Publicação no GitHub Pages

1. Envie os arquivos do projeto para a raiz de um repositório no GitHub, mantendo a estrutura de diretórios.
2. Acesse **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/ (root)`.
5. Clique em **Save** e acesse o endereço disponibilizado pelo GitHub.

---

Projeto desenvolvido para auxiliar os atendimentos da Strokemaster no GTA RP.
