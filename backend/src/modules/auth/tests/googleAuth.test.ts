import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { OAuth2Client } from 'google-auth-library';
import { app } from '../../../app';
import { User } from '../../../models/User';
import { Patient } from '../../../models/Patient';

let mongoServer: MongoMemoryServer;
const ORIG_ENV = process.env;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
  process.env = { ...ORIG_ENV, JWT_SECRET: 'test-jwt-secret-123456' };
});

afterAll(async () => {
  process.env = ORIG_ENV;
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await User.deleteMany({});
  await Patient.deleteMany({});
  jest.restoreAllMocks();
});

describe('POST /api/v1/auth/google', () => {
  it('returns 503 when GOOGLE_CLIENT_ID is not configured', async () => {
    delete process.env.GOOGLE_CLIENT_ID;
    const res = await request(app)
      .post('/api/v1/auth/google')
      .send({ idToken: 'fake-token' });

    expect(res.status).toBe(503);
    expect(res.body.success).toBe(false);
  });

  it('returns 400 when idToken is missing', async () => {
    process.env.GOOGLE_CLIENT_ID = 'test-google-client-id';
    const res = await request(app)
      .post('/api/v1/auth/google')
      .send({});

    expect(res.status).toBe(400);
  });

  it('creates a new patient user and returns JWT + refresh cookie for valid Google token', async () => {
    process.env.GOOGLE_CLIENT_ID = 'test-google-client-id';
    jest.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockImplementation(async () => ({
      getPayload: () => ({
        sub: 'google-sub-123',
        email: 'google.patient@shivamitcs.org',
        email_verified: true,
        given_name: 'Google',
        family_name: 'Patient',
        picture: 'https://example.com/avatar.png',
      }),
    }) as never);

    const res = await request(app)
      .post('/api/v1/auth/google')
      .send({ idToken: 'valid-google-id-token' });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe('google.patient@shivamitcs.org');
    expect(res.body.data.user.role).toBe('patient');
    expect(res.body.data.accessToken).toBeTruthy();
    expect(res.headers['set-cookie']?.[0]).toContain('refreshToken=');

    const createdUser = await User.findOne({ email: 'google.patient@shivamitcs.org' });
    expect(createdUser?.googleId).toBe('google-sub-123');
    const createdPatient = await Patient.findOne({ userId: createdUser?._id });
    expect(createdPatient).toBeTruthy();
  });

  it('returns 401 when Google token verification fails', async () => {
    process.env.GOOGLE_CLIENT_ID = 'test-google-client-id';
    jest.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockRejectedValue(new Error('Invalid token') as never);

    const res = await request(app)
      .post('/api/v1/auth/google')
      .send({ idToken: 'bad-token' });

    expect(res.status).toBe(401);
  });
});
