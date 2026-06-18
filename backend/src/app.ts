import cors from 'cors';
import express, { Express, Request, Response } from 'express';
import { UserController } from './controller/user-controller';
import { User } from './model/user';
import { UserDetails } from './model/user-details';


export class App {
    public readonly express: Express;

    private readonly userController: UserController;

    constructor() {
        this.userController = new UserController();

        this.express = express();
        this.express.use(cors());
        this.addRoutes();
    }

    private addRoutes(): void {
        this.express.get('/users', (_request: Request, response: Response) => {
            try {
                const users: User[] = this.userController.getUsers();
                response.status(200).send(users);
            } catch (e) {
                response.status(500).send();
            }
        });

        this.express.get('/user/:user_id', (request: Request, response: Response) => {
            try {
                const user: UserDetails | undefined = this.userController.getUserById(request.params.user_id);
                if (!user) {
                    response.status(404).send();
                    return;
                }
                response.status(200).send(user);
            } catch (e) {
                response.status(500).send();
            }
        });
    }
}
