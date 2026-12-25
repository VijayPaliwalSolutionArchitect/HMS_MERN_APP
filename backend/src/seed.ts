import 'dotenv/config';
import { connectDB, disconnectDB } from './db/mongoose';
import { User, UserRole } from './models/User';
import { Patient } from './models/Patient';
import { Doctor } from './models/Doctor';
import { Nurse } from './models/Nurse';
import { Receptionist } from './models/Receptionist';
import { Department } from './models/Department';
import { logger } from './middleware/requestLogger';

export interface SeedAccount {
  role: UserRole;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const DEMO_ACCOUNTS: SeedAccount[] = [
  {
    role: 'admin',
    firstName: 'Vijay',
    lastName: 'Paliwal',
    email: 'admin@shivamitcs.org',
    password: 'Admin@1234',
  },
  {
    role: 'patient',
    firstName: 'Aarav',
    lastName: 'Sharma',
    email: 'patient@shivamitcs.org',
    password: 'Patient@1234',
  },
  {
    role: 'doctor',
    firstName: 'Ajay',
    lastName: 'Paliwal',
    email: 'doctor@shivamitcs.org',
    password: 'Doctor@1234',
  },
  {
    role: 'nurse',
    firstName: 'Meera',
    lastName: 'Nair',
    email: 'nurse@shivamitcs.org',
    password: 'Nurse@1234',
  },
  {
    role: 'receptionist',
    firstName: 'Riya',
    lastName: 'Verma',
    email: 'reception@shivamitcs.org',
    password: 'Reception@1234',
  },
];

/**
 * Idempotently seeds demo accounts for all HMS roles so reviewers and
 * developers can immediately test Admin, Patient, Doctor, Nurse, and Receptionist portals.
 */
export async function seedDemoUsers(options: { silent?: boolean } = {}): Promise<void> {
  if (process.env.NODE_ENV === 'production' && process.env.ALLOW_PROD_SEED !== 'true') {
    throw new Error('Refusing to seed demo users in production without ALLOW_PROD_SEED=true');
  }

  let dept = await Department.findOne({ name: 'General Medicine' });
  if (!dept) {
    dept = await Department.create({
      name: 'General Medicine',
      description: 'Primary & internal clinical care',
      bedCount: 24,
      location: 'Block A, Floor 2',
    });
  }

  for (const acc of DEMO_ACCOUNTS) {
    let user = await User.findOne({ email: acc.email });
    if (!user) {
      user = await User.create({
        firstName: acc.firstName,
        lastName: acc.lastName,
        email: acc.email,
        password: acc.password,
        role: acc.role,
        authProvider: 'local',
        isActive: true,
      });
    }

    if (acc.role === 'patient') {
      const existing = await Patient.findOne({ userId: user._id });
      if (!existing) {
        await Patient.create({ userId: user._id, bloodGroup: 'O+', allergies: [] });
      }
    } else if (acc.role === 'doctor') {
      const existing = await Doctor.findOne({ userId: user._id });
      if (!existing) {
        await Doctor.create({
          userId: user._id,
          specialization: 'Internal Medicine',
          qualification: ['MBBS', 'MD'],
          department: dept._id,
          consultationFee: 150,
          availability: [
            { day: 'monday', startTime: '09:00', endTime: '17:00' },
            { day: 'wednesday', startTime: '09:00', endTime: '17:00' },
            { day: 'friday', startTime: '09:00', endTime: '17:00' },
          ],
        });
      }
    } else if (acc.role === 'nurse') {
      const existing = await Nurse.findOne({ userId: user._id });
      if (!existing) {
        await Nurse.create({
          userId: user._id,
          ward: 'Ward A',
          department: dept._id,
          shift: 'morning',
          qualification: ['B.Sc Nursing'],
        });
      }
    } else if (acc.role === 'receptionist') {
      const existing = await Receptionist.findOne({ userId: user._id });
      if (!existing) {
        await Receptionist.create({ userId: user._id, department: dept._id });
      }
    }
  }

  if (!options.silent) {
    logger.info('Demo accounts seeded successfully (admin, patient, doctor, nurse, receptionist)');
  }
}

if (require.main === module) {
  (async () => {
    try {
      process.env.MONGODB_URI = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/hms';
      await connectDB();
      await seedDemoUsers();
      await disconnectDB();
      process.exit(0);
    } catch (err) {
      console.error('Seed failed:', err);
      process.exit(1);
    }
  })();
}
