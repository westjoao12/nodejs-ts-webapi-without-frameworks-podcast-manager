import { PodcastModel } from "./podcast-model";

// DTO for transferring podcast data
// This model is used to structure the response from the service layer
export interface PodcastTransferModel {
    statusCode: number;
    body: PodcastModel[];
}