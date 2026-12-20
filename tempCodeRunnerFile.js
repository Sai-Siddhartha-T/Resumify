const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Create a new user
  const user = await prisma.user.create({
    data: {
      name: 'Siddharth',
      email: 'siddhutipparthy@gmail.com',
      password: 'siddhu8sai', // Always hash passwords in production!
    },
  });

  console.log('User created:', user);
}

main()
  .catch(e => {
    console.error(e);
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
