import { IncomingMessage, ServerResponse } from "http";
import { repositoryPodcast } from "../repositories/podcasts-repository";

export const serviceFilterEpisodes = async (req: IncomingMessage, res: ServerResponse) => {

    const queryString = req.url?.split('?')[1] || '';
    const params = new URLSearchParams(queryString);
    const p = params.get('p') || '';

    console.log(`queryString: ${queryString}`);
    console.log(`param p: ${p}`);

    if (!p) {
        res.writeHead(400, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({ error: 'Parameter "p" is required' }));
        return;
    }

    const data = await repositoryPodcast(p);

    return data;
}