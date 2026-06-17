const cds = require('@sap/cds');
console.log('DEBUG: Módulo cds carregado.');

const oracledb = require('oracledb');
console.log('DEBUG: Módulo oracledb carregado.');

// Configura o driver para nos devolver os dados como objetos (JSON) chave-valor
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
console.log('DEBUG: Formato de saída do oracledb configurado.');

class SitLavService extends cds.ApplicationService {
    async init() {
        console.log('DEBUG: Handler do serviço SitLav está sendo inicializado.');
        
        // Quando você clicar no link do endpoint no navegador, esse bloco vai rodar
        this.on('READ', 'ProducaoSet', async (req) => {
        console.log('DEBUG: Requisição READ para ProducaoSet recebida.');
        let connection;

        try {
            // 1. Abre a conexão usando os dados do seu .env
            console.log('DEBUG: Tentando conectar ao Oracle...');
            connection = await oracledb.getConnection({
                user          : process.env.PIMS_DB_USER,
                password      : process.env.PIMS_DB_PASSWORD,
                connectString : process.env.PIMS_DB_CONNECT_STRING
            });

            console.log(' Conectado ao Oracle PIMS com sucesso!');

            let sqlReal = `
                SELECT
                    UADM.DE_UNI_ADM           AS SIT_REGIONAL,
                    OCUP.DE_OCUPACAO          AS SIT_CULTURA,
                    PSAFRA.DE_PER_SAFRA       AS SIT_SAFRA,
                    APEST.QT_KG_ESTIM         AS SIT_PRODUTIVIDADE_OBTIDA
                FROM UPNIVEL3 UP3
                    INNER JOIN UPNIVEL2 UP2         ON UP2.ID_UPNIVEL2 = UP3.ID_UPNIVEL2
                    INNER JOIN UPNIVEL1 UP1         ON UP1.ID_UPNIVEL1 = UP2.ID_UPNIVEL1
                    INNER JOIN UNIDADEADM UADM      ON UADM.ID_UNIDADEADM = UP1.ID_UNIDADEADM
                    INNER JOIN PERIODOSAFRA PSAFRA  ON PSAFRA.ID_PERIODOSAFRA = UP3.ID_PERIODOSAFRA
                    INNER JOIN OCUPACAO OCUP        ON OCUP.ID_OCUPACAO = PSAFRA.ID_OCUPACAO
                    LEFT JOIN APESTIMCOLHEITA APEST ON UP3.ID_UPNIVEL3 = APEST.ID_UPNIVEL3
                WHERE APEST.QT_KG_ESTIM IS NOT NULL
                  AND ROWNUM <= 5
            `;

            // 3. Executa a query no banco
            console.log('DEBUG: Executando a query SQL...');
            const resultado = await connection.execute(sqlReal);
            
            console.log(' Dados brutos vindos do Oracle:', resultado.rows);

            // 4. Mapeia as colunas do Oracle para o formato camelCase que criei no schema do CAP
            const dadosFormatados = resultado.rows.map((linha, index) => ({
                ID: String(index + 1), // Gera um ID temporário exigido pelo CAP
                regional: linha.SIT_REGIONAL,
                cultura: linha.SIT_CULTURA,
                safra: linha.SIT_SAFRA,
                produtividadeObtida: linha.SIT_PRODUTIVIDADE_OBTIDA
            }));

            console.log('DEBUG: Mapeamento concluído. Retornando dados.');
            return dadosFormatados;

        } catch (erro) {
            console.error(' Erro no teste de banco:', erro);
            req.reject(500, `Erro de conexão ou query: ${erro.message}`);
        } finally {
            // 5. Garante o fechamento da conexão para não travar o banco do PIMS
            if (connection) {
                try {
                    await connection.close();
                    console.log(' Conexão com o Oracle desalocada.');
                } catch (err) {
                    console.error("Erro ao fechar a conexão: ", err);
                }
            }
        }
    });

        console.log('DEBUG: Handler do serviço SitLav inicializado com sucesso.');
        return super.init();
    }
}

module.exports = SitLavService;