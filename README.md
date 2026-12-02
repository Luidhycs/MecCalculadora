# Strokemaster | Calculadora de Serviços

Calculadora de orçamentos desenvolvida para a Mecânica da Praia — Strokemaster, no GTA RP. O projeto facilita os atendimentos, automatiza os cálculos e reúne serviços, produtos e modificações de veículos em uma única interface.

## Funcionalidades

- Tabelas de preços para clientes normais e parceiros.
- Seleção de serviços e produtos com quantidades editáveis.
- Catálogo de tunagens de performance dividido em motor, transmissão, suspensão, freios, turbo e blindagem.
- Inclusão de modificações com valores personalizados.
- Aplicação de descontos por porcentagem.
- Resumo detalhado do orçamento, atualizado automaticamente e disponível para copiar.
- Interface responsiva para computadores, tablets e celulares.

## Como utilizar

1. Selecione o tipo de cliente: normal ou parceiro.
2. Adicione os serviços e produtos desejados, informando as quantidades.
3. Na categoria **Tunagens e modificações**, selecione as peças de performance ou informe os valores de outras modificações manualmente.
4. Aplique um desconto personalizado, se necessário.
5. Confira o valor final e utilize **Copiar resumo** para compartilhar o orçamento.

As quantidades e seleções são preservadas ao trocar de categoria ou tipo de cliente. Para iniciar um novo orçamento, utilize **Limpar calculadora**.

## Regras de cálculo

A calculadora utiliza tabelas específicas de preços para cada tipo de cliente. A parceria não representa um desconto percentual sobre todo o orçamento.

Nas tunagens, os valores de todas as peças de performance e modificações manuais são somados antes da aplicação da taxa fixa de R$ 400,00 e do acréscimo de 25%.

```text
Total das tunagens = (Soma das modificações + 400) × 1,25
```

A taxa e o acréscimo são aplicados uma única vez ao conjunto de modificações, tanto para clientes normais quanto para parceiros. Sem modificações selecionadas, não há cobrança de tunagem.

**Exemplo:** peças e modificações no valor de R$ 100.000,00 resultam em uma cobrança de R$ 125.500,00.

O subtotal do orçamento reúne os serviços, os produtos e o total das tunagens. Quando informado, o desconto personalizado é aplicado sobre esse subtotal para calcular o valor final.

## Tecnologias

O projeto utiliza HTML5, CSS3 e JavaScript puro, sem frameworks, dependências externas ou banco de dados.

## Estrutura do projeto

```text
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── img/
        ├── logo-strokemaster.png
        └── garage.webp
```

- `index.html`: estrutura da interface.
- `style.css`: identidade visual, layout e responsividade.
- `script.js`: tabelas de preços, funcionalidades e regras de cálculo.
- `assets/img/`: recursos visuais do projeto.

## Execução e publicação

Para executar localmente, basta abrir o arquivo `index.html` no navegador. Não é necessário instalar dependências.

Para publicar no GitHub Pages:

1. Envie os arquivos do projeto para a raiz de um repositório no GitHub.
2. Acesse **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/ (root)`.
5. Clique em **Save** e acesse o endereço disponibilizado pelo GitHub.

---

Projeto desenvolvido para auxiliar os atendimentos da Strokemaster no GTA RP.
