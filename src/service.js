
const redisClient = require('./redis-client')
const { Link } = require('./models');


const generateId = () => Math.random().toString(16).slice(2);



const updateStatistic = async (shortLink) => {
    const result = await Link.findOneAndUpdate({ shortLink }, { $inc: { count: 1 } }, { projection: { longLink: 1, count: 1 } });
    console.log('update statistic ', result);
}

const appStart = async () => {
    await redisClient.connect();

    const client = redisClient.getClient();

    const allLinks = await Link.find({}).lean();
    allLinks.forEach(async l => {
        const cacheKey = `clck:${l.shortLink}`;

        await client.set(cacheKey, l.longLink, { EX: 1 * 10 });
    })
}

const getAllLinks = async () => {
    const links = await Link.find().lean();
    const linksItems = links.map(l => ({
        key: l.shortLink,
        value: l.longLink,
        count: l.count
    }))
    return linksItems;
}

const getLink = async (shortLink) => {
    const client = redisClient.getClient();
    const cacheKey = `clck:${shortLink}`;
    const longLink = await client.get(cacheKey);
    if (longLink) return longLink;

    const link = await Link.findOne({ shortLink });
    if (link) {
        await client.set(cacheKey, link.longLink, { EX: 1 * 10 });
        
        return link.longLink;
    }
}

const addLink = async (link) => {
    const shortLink = generateId();
    const longLink = link;

    const client = redisClient.getClient();
    const cacheKey = `clck:${shortLink}`;
    await client.set(cacheKey, longLink, { EX: 1 * 10 });

    const newLink = new Link({
        shortLink,
        longLink,
        count: 0,
    })

    return newLink.save();
}

module.exports = {
    addLink,
    getLink,
    getAllLinks,
    appStart,
    updateStatistic,
}