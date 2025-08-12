import * as http from 'http';
import {getListEpisodes} from './controllers/podscasts-controller';

const server = http.createServer(async(req: http.IncomingMessage, res: http.ServerResponse) => {

    if(req.method === 'GET'){
        await getListEpisodes(req, res);
    }
}
);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});