// Initialize demo accounts for easy login
export function initializeDemoAccounts() {
    const existingUsers = localStorage.getItem('demo_users');

    // Only initialize if no users exist
    if (!existingUsers || existingUsers === '{}') {
        const demoUsers = {
            patient: {
                'demo': { password: 'demo123' },
                'patient1': { password: 'pass123' }
            },
            admin: {
                'demo': { password: 'demo123' },
                'student1': { password: 'pass123' }
            },
            doctor: {
                'demo': { password: 'demo123' },
                'doctor1': { password: 'pass123' }
            },
            hospital: {
                'demo': { password: 'demo123' },
                'admin1': { password: 'pass123' }
            }
        };

        localStorage.setItem('demo_users', JSON.stringify(demoUsers));
        console.log('✅ Demo accounts initialized!');
        console.log('Use username: demo, password: demo123 for any role');
    }
}
