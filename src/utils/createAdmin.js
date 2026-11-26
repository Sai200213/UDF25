// Quick Admin Setup Script
// Run this file ONCE to create your first admin user
// Usage: node src/utils/createAdmin.js
//
// SECURITY: Email and password MUST be provided as command-line arguments.
// Never hardcode credentials in source files.

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config.ts';

const [,, email, password] = process.argv;

if (!email || !password) {
    console.error('❌ Usage: node src/utils/createAdmin.js <email> <password>');
    console.error('   Example: node src/utils/createAdmin.js admin@yourcompany.com YourSecurePassword123');
    process.exit(1);
}

if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9\W_]/.test(password)) {
    console.error('❌ Password must be at least 8 characters and include uppercase, lowercase, and a number or symbol.');
    process.exit(1);
}

async function createAdminUser() {
    try {
        // Create authentication user
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;
        console.log('✅ Firebase Auth user created:', user.uid);

        const username = email.split('@')[0];
        const staffPayload = {
            username,
            usernameLower: username.toLowerCase(),
            email: email.toLowerCase().trim(),
            name: 'Admin User',
            roleId: 'role-super-admin',
            isDisabled: false,
            createdAt: new Date().toISOString()
        };

        await setDoc(doc(db, 'staff_accounts', user.uid), staffPayload);

        console.log('✅ Admin user added to Firestore staff_accounts collection');
        console.log('\n🎉 Setup complete! You can now login with:');
        console.log(`   Email: ${email}`);
        console.log('   Password: (the password you provided)');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating admin:', error.message);
        process.exit(1);
    }
}

createAdminUser();
