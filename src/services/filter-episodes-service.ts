import { IncomingMessage, ServerResponse } from "http";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { StatusCode } from "../utils/status-code";
import { ContentType } from "../utils/content-type";
import { PodcastTransferModel } from "../models/podcast-transfer-model";

export const serviceFilterEpisodes = async (req: IncomingMessage, res: ServerResponse) : Promise<PodcastTransferModel> => {

    let responseFormat: PodcastTransferModel = {
        statusCode: 0,
        body: [],
    };

    const queryString = req.url?.split('?')[1] || '';
    const params = new URLSearchParams(queryString);
    const p = params.get('p') || '';

    console.log(`queryString: ${queryString}`);
    console.log(`param p: ${p}`);

    if (!p) {
        responseFormat.statusCode = StatusCode.BAD_REQUEST;
        responseFormat.body = [];
        // res.writeHead(StatusCode.BAD_REQUEST, {'Content-Type': ContentType.JSON});
        // res.end(JSON.stringify({ error: 'Parameter "p" is required' }));
        // return;
    }

    const data = await repositoryPodcast(p);

    responseFormat = {
        statusCode: data.length > 0 ? StatusCode.OK : StatusCode.NO_CONTENT,
        body: data,
    }

    return responseFormat;
}