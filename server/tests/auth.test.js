import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it } from 'node:test';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import request from 'supertest';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'eventra-test-secret-key-not-for-production-2026';
process.env.JWT_EXPIRES_IN = '1h';
process.env.BCRYPT_SALT_ROUNDS = '8';

const { default: app } = await import('../src/app.js');
const { USER_ROLES } = await import('../src/constants/index.js');
const { authorize } = await import('../src/middlewares/auth.middleware.js');
const { User } = await import('../src/models/user.model.js');
const { signAccessToken } = await import('../src/utils/jwt.js');

const STRONG_PASSWORD = 'Password123';

const createMockUserStore = () => {
  const records = new Map();

  const wrapUserDoc = (data) => {
    const doc = new User({
      _id: data._id ?? new mongoose.Types.ObjectId(),
      name: data.name,
      email: data.email,
      password: data.password,
      phone: data.phone ?? '',
      role: data.role ?? USER_ROLES.ATTENDEE,
      profileImage: data.profileImage ?? '',
      isVerified: data.isVerified ?? false,
      createdAt: data.createdAt ?? new Date(),
    });
    return doc;
  };

  const makeQuery = (result) => ({
    select(projection) {
      if (projection === '+password' || !result) {
        return Promise.resolve(result);
      }
      return Promise.resolve(result);
    },
    then(onFulfilled, onRejected) {
      return Promise.resolve(result).then(onFulfilled, onRejected);
    },
    catch(onRejected) {
      return Promise.resolve(result).catch(onRejected);
    },
  });

  const originals = {
    findOne: User.findOne,
    findById: User.findById,
    create: User.create,
    findByIdAndUpdate: User.findByIdAndUpdate,
  };

  User.findOne = (filter) => {
    const email = filter?.email?.toLowerCase?.();
    const found = [...records.values()].find((item) => item.email === email) ?? null;
    return makeQuery(found ? wrapUserDoc(found) : null);
  };

  User.findById = (id) => {
    const found = records.get(String(id)) ?? null;
    return makeQuery(found ? wrapUserDoc(found) : null);
  };

  User.create = async (payload) => {
    const email = payload.email.toLowerCase();
    const existing = [...records.values()].find((item) => item.email === email);
    if (existing) {
      const dupError = new Error('Duplicate key error');
      dupError.code = 11000;
      dupError.keyPattern = { email: 1 };
      throw dupError;
    }

    const hashedPassword = await bcrypt.hash(payload.password, 8);
    const id = new mongoose.Types.ObjectId();
    const stored = {
      _id: id,
      name: payload.name,
      email,
      password: hashedPassword,
      phone: payload.phone ?? '',
      role: payload.role ?? USER_ROLES.ATTENDEE,
      profileImage: payload.profileImage ?? '',
      isVerified: payload.isVerified ?? false,
      createdAt: new Date(),
    };

    records.set(String(id), stored);
    return wrapUserDoc(stored);
  };

  User.findByIdAndUpdate = async (id, updateObj) => {
    const existing = records.get(String(id));
    if (!existing) {
      return null;
    }
    const updated = {
      ...existing,
      ...(updateObj.$set ?? {}),
    };
    records.set(String(id), updated);
    return wrapUserDoc(updated);
  };

  return {
    records,
    restore() {
      User.findOne = originals.findOne;
      User.findById = originals.findById;
      User.create = originals.create;
      User.findByIdAndUpdate = originals.findByIdAndUpdate;
    },
  };
};

describe('User Mongoose Model', () => {
  it('defines expected defaults, roles, and password select:false', () => {
    const user = new User({
      name: 'Ada Lovelace',
      email: 'ADA@EVENTRA.IO',
      password: STRONG_PASSWORD,
    });

    assert.equal(user.validateSync(), undefined);
    assert.equal(user.email, 'ada@eventra.io');
    assert.equal(user.role, 'attendee');
    assert.equal(user.isVerified, false);
    assert.equal(user.phone, '');
    assert.equal(user.profileImage, '');
    assert.ok(user.createdAt instanceof Date);
    assert.equal(User.schema.path('password').options.select, false);
  });

  it('supports all four Eventra roles and rejects invalid ones', () => {
    for (const role of ['attendee', 'organizer', 'scanner', 'admin']) {
      const valid = new User({
        name: 'Test User',
        email: `${role}@eventra.io`,
        password: STRONG_PASSWORD,
        role,
      });
      assert.equal(valid.validateSync(), undefined);
    }

    const invalid = new User({
      name: 'Test User',
      email: 'bad@eventra.io',
      password: STRONG_PASSWORD,
      role: 'superadmin',
    });
    assert.ok(invalid.validateSync()?.errors?.role);
  });

  it('rejects invalid email, phone, and non-http profileImage URLs', () => {
    const user = new User({
      name: 'Bad User',
      email: 'not-an-email',
      password: 'short',
      phone: 'abc-not-a-phone',
      profileImage: 'javascript:alert(1)',
    });

    const validationError = user.validateSync();
    assert.ok(validationError?.errors?.email);
    assert.ok(validationError?.errors?.password);
    assert.ok(validationError?.errors?.phone);
    assert.ok(validationError?.errors?.profileImage);
  });

  it('never exposes password in toJSON, toObject, or toSafeObject', () => {
    const user = new User({
      name: 'Safe User',
      email: 'safe@eventra.io',
      password: '$2a$08$hashedpasswordvalue123456789012345678901234567890',
    });

    assert.equal('password' in user.toJSON(), false);
    assert.equal('password' in user.toObject(), false);
    assert.equal('password' in user.toSafeObject(), false);
    assert.equal('__v' in user.toJSON(), false);
  });
});

describe('Authentication & Authorization API', () => {
  let store;

  beforeEach(() => {
    store = createMockUserStore();
  });

  afterEach(() => {
    store.restore();
  });

  describe('POST /api/v1/auth/register', () => {
    it('registers an attendee by default, hashes password with bcrypt, and omits hash', async () => {
      const res = await request(app).post('/api/v1/auth/register').send({
        name: 'Riya Sharma',
        email: 'Riya@Example.com',
        password: STRONG_PASSWORD,
        phone: '+91 9876543210',
      });

      assert.equal(res.status, 201);
      assert.equal(res.body.success, true);
      assert.equal(res.body.data.user.email, 'riya@example.com');
      assert.equal(res.body.data.user.role, 'attendee');
      assert.equal(res.body.data.user.isVerified, false);
      assert.equal('password' in res.body.data.user, false);
      assert.ok(res.body.data.token);

      const stored = store.records.get(res.body.data.user.id);
      assert.ok(stored);
      assert.notEqual(stored.password, STRONG_PASSWORD);
      assert.match(stored.password, /^\$2[aby]\$/);
      assert.equal(await bcrypt.compare(STRONG_PASSWORD, stored.password), true);
    });

    it('allows self-registration with organizer role', async () => {
      const res = await request(app).post('/api/v1/auth/register').send({
        name: 'Campus Events Club',
        email: 'club@campus.edu',
        password: STRONG_PASSWORD,
        role: 'organizer',
      });

      assert.equal(res.status, 201);
      assert.equal(res.body.data.user.role, 'organizer');
      assert.equal('password' in res.body.data.user, false);
    });

    it('prevents self-registration as admin', async () => {
      const res = await request(app).post('/api/v1/auth/register').send({
        name: 'Sneaky User',
        email: 'admin-attempt@example.com',
        password: STRONG_PASSWORD,
        role: 'admin',
      });

      assert.equal(res.status, 403);
      assert.equal(res.body.success, false);
      assert.equal(store.records.size, 0);
    });

    it('prevents self-registration as scanner', async () => {
      const res = await request(app).post('/api/v1/auth/register').send({
        name: 'Sneaky Scanner',
        email: 'scanner-attempt@example.com',
        password: STRONG_PASSWORD,
        role: 'scanner',
      });

      assert.equal(res.status, 403);
      assert.equal(res.body.success, false);
      assert.equal(store.records.size, 0);
    });

    it('rejects duplicate email registration with 409', async () => {
      await request(app).post('/api/v1/auth/register').send({
        name: 'First User',
        email: 'dup@example.com',
        password: STRONG_PASSWORD,
      });

      const res = await request(app).post('/api/v1/auth/register').send({
        name: 'Second User',
        email: 'dup@example.com',
        password: STRONG_PASSWORD,
      });

      assert.equal(res.status, 409);
      assert.equal(res.body.success, false);
    });

    it('rejects weak passwords, invalid emails, and disallowed extra fields', async () => {
      const weakRes = await request(app).post('/api/v1/auth/register').send({
        name: 'Weak Pass',
        email: 'weak@example.com',
        password: 'password',
      });
      assert.equal(weakRes.status, 400);

      const massAssignRes = await request(app).post('/api/v1/auth/register').send({
        name: 'Mass Assign',
        email: 'mass@example.com',
        password: STRONG_PASSWORD,
        isVerified: true,
      });
      assert.equal(massAssignRes.status, 400);
    });
  });

  describe('POST /api/v1/auth/login', () => {
    it('logs in with valid credentials and returns JWT without password', async () => {
      await request(app).post('/api/v1/auth/register').send({
        name: 'Arjun Mehta',
        email: 'arjun@example.com',
        password: STRONG_PASSWORD,
      });

      const res = await request(app).post('/api/v1/auth/login').send({
        email: 'arjun@example.com',
        password: STRONG_PASSWORD,
      });

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.data.user.email, 'arjun@example.com');
      assert.equal('password' in res.body.data.user, false);
      assert.ok(res.body.data.token);
    });

    it('returns generic 401 for wrong password or unknown email', async () => {
      await request(app).post('/api/v1/auth/register').send({
        name: 'Arjun Mehta',
        email: 'arjun@example.com',
        password: STRONG_PASSWORD,
      });

      const wrongPass = await request(app).post('/api/v1/auth/login').send({
        email: 'arjun@example.com',
        password: 'WrongPassword1',
      });
      const unknownEmail = await request(app).post('/api/v1/auth/login').send({
        email: 'missing@example.com',
        password: STRONG_PASSWORD,
      });

      assert.equal(wrongPass.status, 401);
      assert.equal(unknownEmail.status, 401);
      assert.equal(wrongPass.body.message, unknownEmail.body.message);
    });
  });

  describe('GET /api/v1/auth/me (authenticate middleware)', () => {
    it('returns current user for valid Bearer token without password', async () => {
      const reg = await request(app).post('/api/v1/auth/register').send({
        name: 'Meera Nair',
        email: 'meera@example.com',
        password: STRONG_PASSWORD,
      });

      const res = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${reg.body.data.token}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.data.user.email, 'meera@example.com');
      assert.equal('password' in res.body.data.user, false);
    });

    it('rejects missing, malformed, wrong-secret, and expired tokens with 401', async () => {
      const missing = await request(app).get('/api/v1/auth/me');
      assert.equal(missing.status, 401);

      const malformed = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', 'Bearer not-a-real-jwt');
      assert.equal(malformed.status, 401);

      const wrongSecretToken = jwt.sign(
        { sub: new mongoose.Types.ObjectId().toString(), role: 'attendee' },
        'different-secret-key',
        { expiresIn: '1h', issuer: 'eventra-api' }
      );
      const wrongSecret = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${wrongSecretToken}`);
      assert.equal(wrongSecret.status, 401);

      const expiredToken = jwt.sign(
        { sub: new mongoose.Types.ObjectId().toString(), role: 'attendee' },
        process.env.JWT_SECRET,
        { expiresIn: '-1s', issuer: 'eventra-api' }
      );
      const expired = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${expiredToken}`);
      assert.equal(expired.status, 401);
    });

    it('rejects valid token if user account was removed', async () => {
      const fakeUser = { _id: new mongoose.Types.ObjectId(), role: 'attendee' };
      const token = signAccessToken(fakeUser);

      const res = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${token}`);

      assert.equal(res.status, 401);
    });
  });

  describe('PATCH /api/v1/auth/me (update profile)', () => {
    it('updates name, phone, and profileImage and never exposes password', async () => {
      const reg = await request(app).post('/api/v1/auth/register').send({
        name: 'Initial Name',
        email: 'update@example.com',
        password: STRONG_PASSWORD,
      });

      const res = await request(app)
        .patch('/api/v1/auth/me')
        .set('Authorization', `Bearer ${reg.body.data.token}`)
        .send({
          name: 'Updated Name',
          phone: '+91 9998887776',
          profileImage: 'https://cdn.eventra.io/avatars/u1.png',
        });

      assert.equal(res.status, 200);
      assert.equal(res.body.data.user.name, 'Updated Name');
      assert.equal(res.body.data.user.phone, '+91 9998887776');
      assert.equal(res.body.data.user.profileImage, 'https://cdn.eventra.io/avatars/u1.png');
      assert.equal('password' in res.body.data.user, false);
    });

    it('blocks role, email, password, and isVerified edits on profile update', async () => {
      const reg = await request(app).post('/api/v1/auth/register').send({
        name: 'Normal User',
        email: 'guard@example.com',
        password: STRONG_PASSWORD,
      });

      for (const payload of [
        { role: 'admin' },
        { isVerified: true },
        { email: 'hacked@example.com' },
        { password: 'NewPassword123' },
        {},
      ]) {
        const res = await request(app)
          .patch('/api/v1/auth/me')
          .set('Authorization', `Bearer ${reg.body.data.token}`)
          .send(payload);

        assert.equal(res.status, 400);
      }
    });

    it('requires authentication for profile update', async () => {
      const res = await request(app).patch('/api/v1/auth/me').send({ name: 'Anon' });
      assert.equal(res.status, 401);
    });
  });

  describe('authorize middleware (RBAC)', () => {
    const runAuthorize = (allowedRoles, user) =>
      new Promise((resolve) => {
        const middleware = authorize(...allowedRoles);
        const req = user ? { user } : {};
        middleware(req, {}, (err) => resolve(err ?? null));
      });

    it('allows permitted roles and blocks unauthorized roles with 403', async () => {
      const adminErr = await runAuthorize(['admin', 'scanner'], { role: 'admin' });
      assert.equal(adminErr, null);

      const scannerErr = await runAuthorize(['admin', 'scanner'], { role: 'scanner' });
      assert.equal(scannerErr, null);

      const attendeeErr = await runAuthorize(['admin', 'scanner'], { role: 'attendee' });
      assert.equal(attendeeErr?.statusCode, 403);

      const organizerErr = await runAuthorize(['admin'], { role: 'organizer' });
      assert.equal(organizerErr?.statusCode, 403);
    });

    it('returns 401 when req.user is missing', async () => {
      const err = await runAuthorize(['admin'], null);
      assert.equal(err?.statusCode, 401);
    });
  });
});
