
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // 1. Create a default user
    const user = await prisma.user.upsert({
        where: { emailAddress: 'admin@example.com' },
        update: {},
        create: {
            userName: 'Admin User',
            emailAddress: 'admin@example.com',
            password: 'password123', // In real app, hash this!
            mobileNo: '1234567890',
        },
    });

    console.log({ user });

    // 2. Create default categories
    const categories = [
        { name: 'Food', isExpense: true, isIncome: false },
        { name: 'Transport', isExpense: true, isIncome: false },
        { name: 'Salary', isExpense: false, isIncome: true },
        { name: 'Utilities', isExpense: true, isIncome: false },
        { name: 'Rent', isExpense: true, isIncome: false },
        { name: 'Freelance', isExpense: false, isIncome: true },
    ];

    for (const cat of categories) {
        const category = await prisma.category.create({
            data: {
                categoryName: cat.name,
                isExpense: cat.isExpense,
                isIncome: cat.isIncome,
                userId: user.userId,
            },
        });
        console.log(`Created category id: ${category.categoryId}`);
    }

    // 3. Create a default person
    const person = await prisma.people.create({
        data: {
            peopleName: 'Self',
            email: 'self@example.com',
            mobileNo: '0000000000',
            password: 'password',
            userId: user.userId
        }
    })
    console.log(`Created person id: ${person.peopleId}`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
