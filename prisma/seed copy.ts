import { PrismaClient } from "@prisma/client";
import { Hash } from "crypto";
const prisma = new PrismaClient();

async function main() {

    const waskerAccount = await prisma.user.upsert({
        where: { id: 1 },
        update: {},
        create: {
            nama: 'wasker-account',
            email: 'wasker@wldnz,xyz',
            password: 'ika-hiu-makan-tomat',
            credits: 0.0,
            points: 0.0,
            role: 'user'
        }
    });

    const freeFire = await prisma.games.upsert({
        where: { id: 1 },
        update: {},
        create: {
            name: 'Free Fire',
            publisher: 'Garena',
            tips: 'WaskerStore menawarkan top up Free Fire yang mudah, aman, dan instan.',
            path: 'free-fire',
            url: 'https://www.garena.co.id/',
            image_url: 'https://cdn1.codashop.com/S/content/mobile/images/product-tiles/free-fire-tile-codacash-new.jpg',
            isNew: false,
            category: {
                create: [
                    {
                        name: 'Diamonds',
                        image_url: 'https://cdn1.codashop.com/images/337_448ecd16-c203-497d-af3b-eecc4fbad855_product/1759843970649_04013157-7557-4929-baa7-312b6ea9d463.png',
                        // games_id relation to this, but idk how
                        items: {
                            create: [
                                {
                                    name: '10 Diamonds',
                                    description: '',
                                    price: 2000.0,
                                    discount: 10,
                                    image_url: 'https://cdn1.codashop.com/images/337_448ecd16-c203-497d-af3b-eecc4fbad855_product/1759843970649_04013157-7557-4929-baa7-312b6ea9d463.png',
                                },
                                {
                                    name: '20 Diamonds',
                                    description: '',
                                    price: 4000.0,
                                    discount: 10,
                                    image_url: 'https://cdn1.codashop.com/images/337_448ecd16-c203-497d-af3b-eecc4fbad855_product/1759843970649_04013157-7557-4929-baa7-312b6ea9d463.png',
                                },
                                {
                                    name: '50 Diamonds',
                                    description: '',
                                    price: 5000.0,
                                    discount: 0,
                                    image_url: 'https://cdn1.codashop.com/images/337_448ecd16-c203-497d-af3b-eecc4fbad855_product/1759843970649_04013157-7557-4929-baa7-312b6ea9d463.png',
                                },
                                {
                                    name: '70 Diamonds',
                                    description: '',
                                    price: 10000.0,
                                    discount: 10,
                                    image_url: 'https://cdn1.codashop.com/images/337_448ecd16-c203-497d-af3b-eecc4fbad855_product/1759843970649_04013157-7557-4929-baa7-312b6ea9d463.png',
                                },
                                {
                                    name: '100 Diamonds',
                                    description: '',
                                    price: 15000.0,
                                    discount: 10,
                                    image_url: 'https://cdn1.codashop.com/images/337_448ecd16-c203-497d-af3b-eecc4fbad855_product/1759843970649_04013157-7557-4929-baa7-312b6ea9d463.png',
                                },
                                {
                                    name: '140 Diamonds',
                                    description: '',
                                    price: 20000.0,
                                    discount: 10,
                                    image_url: 'https://cdn1.codashop.com/images/337_448ecd16-c203-497d-af3b-eecc4fbad855_product/1759843970649_04013157-7557-4929-baa7-312b6ea9d463.png',
                                },
                                {
                                    name: '350 Diamonds',
                                    description: '',
                                    price: 50000.0,
                                    discount: 10,
                                    image_url: 'https://cdn1.codashop.com/images/337_448ecd16-c203-497d-af3b-eecc4fbad855_product/1759843970649_04013157-7557-4929-baa7-312b6ea9d463.png',
                                },
                                {
                                    name: '450 Diamonds',
                                    description: '',
                                    price: 60000.0,
                                    discount: 10,
                                    image_url: 'https://cdn1.codashop.com/images/337_448ecd16-c203-497d-af3b-eecc4fbad855_product/1759843970649_04013157-7557-4929-baa7-312b6ea9d463.png',
                                },
                                {
                                    name: '720 Diamonds',
                                    description: '',
                                    price: 90000.0,
                                    discount: 10,
                                    image_url: 'https://cdn1.codashop.com/images/337_448ecd16-c203-497d-af3b-eecc4fbad855_product/1759843970649_04013157-7557-4929-baa7-312b6ea9d463.png',
                                },

                            ]
                        }
                    },
                    {
                        name : 'Membership',
                        image_url : 'https://ik.imagekit.io/ljwckh9hmdf/lapakgaming/images/rebranding/Icon_per_Denom/free_fire_weekly.png',
                        items : {
                            create : [
                                {
                                    name : 'Weekly Pass',
                                    description : '',
                                    price : 30000.0,
                                    discount : 30,
                                    image_url : 'https://ik.imagekit.io/ljwckh9hmdf/lapakgaming/images/rebranding/Icon_per_Denom/free_fire_weekly.png',
                                },
                                {
                                    name : 'Monthly Pass',
                                    description : '',
                                    price : 90000.0,
                                    discount : 25,
                                    image_url : 'https://ik.imagekit.io/ljwckh9hmdf/lapakgaming/images/rebranding/Icon_per_Denom/free_fire_monthly.png',
                                }
                            ]
                        }
                    }
                ]
            }
        }
    });
}
console.log('proses')
main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect()
        process.exit(1)
    });