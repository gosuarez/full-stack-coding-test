import { Express } from 'express';
import request from 'supertest';
import { App } from '../../src/app';
import { User } from '../../src/model/user';
import { UserDetails } from '../../src/model/user-details';

let app: Express;

beforeAll(() => {
    app = new App().express;
});

describe('/users', () => {
    it('should return an array of Users', async () => {
        const response = await request(app).get('/users');

        expect(response.status).toEqual(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect((response.body[0] as User).id).toBeDefined();
    });
});

describe('/user/:userId', () => {
    it('should return UserDetails for an existing user', async () => {
        const usersResponse = await request(app).get('/users');
        const user = usersResponse.body[0] as User;

        const response = await request(app).get(`/user/${user.id}`);

        expect(response.status).toEqual(200);

        const userDetails = response.body as UserDetails;
        expect(userDetails.id).toEqual(user.id);
        expect(userDetails.first_name).toEqual(user.first_name);
        expect(userDetails.last_name).toEqual(user.last_name);
        expect(userDetails.email).toBeDefined();
        expect(Array.isArray(userDetails.favourites)).toBe(true);
    });

    it('should return 404 when the user does not exist', async () => {
        const response = await request(app).get('/user/not-a-real-user-id');

        expect(response.status).toEqual(404);
    });
});