namespace slc.sitlav;

// A anotação abaixo avisa ao CAP para não tentar gerar essa tabela no banco local
@cds.persistence.skip: true 
entity ProducaoPims {
    key ID                : String(36); // O Oracle não tem UUID nativo clássico, tratamos como String
    safra                 : String(20);
    regional              : String(100);
    cultura               : String(50);
    produtividadeObtida   : Decimal(10,2);
}