# API Layer SitLav (SAP CAP + Oracle)

Bem-vindo ao projeto da API Layer do SitLav!

Este projeto é uma Prova de Conceito (POC) corporativa desenvolvida para a SLC Agrícola utilizando o SAP Cloud Application Programming Model (CAP) em Node.js. 
O objetivo principal é expor dados analíticos de produtividade agrícola vindos do banco de dados industrial Oracle (PIMS) em formato OData v4 para consumo em um aplicativo frontend.

A arquitetura foi desenhada para ser **100% Stateless e Read-Only**, conectando-se diretamente ao banco Oracle on-premises através do driver nativo `oracledb`. O ambiente de destino final da aplicação será o SAP BTP Cloud Foundry Environment, operando sem banco de dados local.

It contains these folders and files, following our recommended project layout:

File or Folder | Purpose
---------|----------
`app/` | content for UI frontends goes here
`db/` | your domain models and data go here
`srv/` | your service models and code go here
`readme.md` | this getting started guide

## Next Steps

- Open a new terminal and run `cds watch`
- (in VS Code simply choose _**Terminal** > Run Task > cds watch_)
- Start with your domain model, in a CDS file in `db/`

## Learn More

Learn more at <https://cap.cloud.sap>.
