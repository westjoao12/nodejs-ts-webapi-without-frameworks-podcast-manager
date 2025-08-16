import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { StatusCode } from "../utils/status-code";

export const serviceListEpisodes = async () : Promise<PodcastTransferModel> => {
    //Definição do contrato
    let responseFormat: PodcastTransferModel = {
            statusCode: 0,
            body: [],
        };

    // Buscar os episódios do repositório
    const data = await repositoryPodcast();

    // Passar os dados para o formato de resposta
    responseFormat = {
        statusCode: data.length > 0 ? StatusCode.OK : StatusCode.NO_CONTENT,
        body: data,
    }
        
    return responseFormat;
}