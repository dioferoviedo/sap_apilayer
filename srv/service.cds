// expor essa entidade para o mundo externo como uma API OData v4

using { slc.sitlav as my } from '../db/schema';

service SitLavService {
    // Expõe a entidade ProducaoPims como um endpoint OData acessível
    entity ProducaoSet as projection on my.ProducaoPims;
}