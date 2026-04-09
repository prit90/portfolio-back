import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = 'mongodb+srv://pansuriyaprit709_db_user:bbSS1122@cluster0.wcit3jj.mongodb.net/portfolio';

async function seed() {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to new cluster');

    const db = mongoose.connection.db!;

    // Clear existing data
    await db.collection('users').deleteMany({});
    await db.collection('projects').deleteMany({});
    await db.collection('skills').deleteMany({});
    await db.collection('messages').deleteMany({});

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await db.collection('users').insertOne({
        name: 'Mayur Chavda',
        email: 'mayur@portfolio.com',
        password: hashedPassword,
        role: 'admin',
        createdAt: new Date(),
        updatedAt: new Date(),
    });
    console.log('Admin user created — email: mayur@portfolio.com, password: admin123');

    // Create projects
    await db.collection('projects').insertMany([
        {
            title: 'Portfolio Website',
            description: 'A dynamic portfolio website built with React, Node.js, and MongoDB.',
            technologies: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
            githubLink: 'https://github.com/Mayur142-CODE',
            liveLink: '',
            image: '',
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            title: 'Laravel Admin Panel',
            description: 'Role-based admin panel with PDF reports and AJAX workflows.',
            technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
            githubLink: 'https://github.com/Mayur142-CODE',
            liveLink: '',
            image: '',
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            title: 'E-Commerce App',
            description: 'Full-stack e-commerce application with cart and order management.',
            technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
            githubLink: 'https://github.com/Mayur142-CODE',
            liveLink: '',
            image: '',
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    ]);
    console.log('Projects created');

    // Create skills
    await db.collection('skills').insertMany([
        { name: 'Laravel', level: 85, createdAt: new Date(), updatedAt: new Date() },
        { name: 'PHP', level: 85, createdAt: new Date(), updatedAt: new Date() },
        { name: 'MySQL', level: 80, createdAt: new Date(), updatedAt: new Date() },
        { name: 'JavaScript', level: 75, createdAt: new Date(), updatedAt: new Date() },
        { name: 'Bootstrap', level: 80, createdAt: new Date(), updatedAt: new Date() },
        { name: 'Livewire', level: 70, createdAt: new Date(), updatedAt: new Date() },
        { name: 'HTML', level: 90, createdAt: new Date(), updatedAt: new Date() },
        { name: 'CSS', level: 85, createdAt: new Date(), updatedAt: new Date() },
        { name: 'React', level: 65, createdAt: new Date(), updatedAt: new Date() },
        { name: 'Node.js', level: 60, createdAt: new Date(), updatedAt: new Date() },
        { name: 'TypeScript', level: 60, createdAt: new Date(), updatedAt: new Date() },
        { name: 'MongoDB', level: 60, createdAt: new Date(), updatedAt: new Date() },
        { name: 'Git', level: 75, createdAt: new Date(), updatedAt: new Date() },
        { name: 'GitHub', level: 75, createdAt: new Date(), updatedAt: new Date() },
    ]);
    console.log('Skills created');

    console.log('Seed complete!');
    await mongoose.disconnect();
}

seed().catch(console.error);
