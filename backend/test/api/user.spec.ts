import { Express } from 'express';
import request from 'supertest';
import { App } from '../../src/app';
import { UserDetails } from '../../src/model/user-details';

let app: Express;

beforeAll(() => {
    app = new App().express;
});

describe('/user/:user_id', () => {
    const knownUser: UserDetails = {
        id: '48fb5822-7b3f-4afd-afae-840300fbb7e9',
        first_name: 'Obed',
        last_name: 'Millam',
        email: 'omillam0@seesaa.net',
        favourites: [
            'Relish',
            'Parsley - Dried',
            'Rum - Dark, Bacardi, Black',
            'Foam Dinner Plate',
            'Beef - Tongue, Fresh',
        ],
    };

    it('should return the full details for an existing user', async () => {
        const response = await request(app).get(`/user/${knownUser.id}`);

        expect(response.status).toEqual(200);

        const body = response.body as UserDetails;
        expect(body.id).toEqual(knownUser.id);
        expect(body.first_name).toEqual(knownUser.first_name);
        expect(body.last_name).toEqual(knownUser.last_name);
        expect(body.email).toEqual(knownUser.email);
        expect(body.favourites).toEqual(knownUser.favourites);
    });

    it('should return 404 when the user does not exist', async () => {
        const response = await request(app).get('/user/non-existent-id');

        expect(response.status).toEqual(404);
    });
});
