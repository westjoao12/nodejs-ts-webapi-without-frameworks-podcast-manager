export const serviceListEpisodes = async () => {
    const episodes = [
        {
            podcastName: 'Tech Talks',
            episode: 'Understanding Node.js',
            videoId: '12345',
            categories: ['Technology', 'Programming'],
        },
        {
            podcastName: 'Health Matters',
            episode: 'Nutrition Basics',
            videoId: '67890',
            categories: ['Health', 'Nutrition'],
        }
    ];

    return episodes;
}