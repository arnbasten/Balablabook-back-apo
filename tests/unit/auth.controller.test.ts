jest.mock('argon2', () => ({
    hash: jest.fn(),
  }));

import { register } from '../../src/controllers/auth.controller';
import * as userModel from '../../src/models/user.model';
import * as argon2 from 'argon2';

describe('AuthController.register', () => {
  let mockReq: any;
  let mockRes: any;

  beforeEach(() => {
    mockReq = {
      body: {
        email: 'test@test.io',
        password: 'pass1234',
        firstname: 'John',
        lastname: 'Doe',
        pseudo: 'jdoe',
      },
    };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    jest.spyOn(userModel, 'getUserByEmail').mockResolvedValue(null);
    jest.spyOn(userModel, 'createUser').mockResolvedValue({
      id: 1,
      email: 'test@test.io',
      firstname: 'John',
      lastname: 'Doe',
      pseudo: 'jdoe',
    } as any);
     });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('retourne 400 si champs manquants', async () => {
    mockReq.body = {}; // vide
    await register(mockReq, mockRes);
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({ message: 'All fields are required.' });
  });

  it('retourne 409 si email déjà utilisé', async () => {
    (userModel.getUserByEmail as jest.Mock).mockResolvedValue({ id: 1, email: 'test@test.io' });
    await register(mockReq, mockRes);
    expect(mockRes.status).toHaveBeenCalledWith(409);
    expect(mockRes.json).toHaveBeenCalledWith({ message: 'User already exists.' });
  });

  it('crée un utilisateur et retourne 201 si succès', async () => {
    await register(mockReq, mockRes);
    expect(argon2.hash).toHaveBeenCalledWith('pass1234');
    expect(userModel.createUser).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'test@test.io',
        password: 'hashedPassword',
        firstname: 'John',
        lastname: 'Doe',
        pseudo: 'jdoe',
      })
    );
    expect(mockRes.status).toHaveBeenCalledWith(201);
    expect(mockRes.json).toHaveBeenCalledWith({
      email: 'test@test.io',
      firstname: 'John',
      lastname: 'Doe',
      pseudo: 'jdoe',
    });
  });
});